# AGENT.md: Panduan untuk AI Coding Agent

Dokumen ini berisi instruksi bagi AI agent (Claude Code, Cursor, Copilot, dan sejenisnya) yang bekerja di repositori website Eko Komputer. Baca bersama `PRD.md` (apa yang dibangun) dan `DESIGN.md` (bagaimana tampilannya).

## 1. Ringkasan Proyek

Website statis (HTML, CSS, JS saja) Eko Komputer, pusat penjualan laptop, perlengkapan IT, dan servis di Kota Metro, Lampung. Fitur inti: katalog produk, tombol WhatsApp per cabang, booking servis via WhatsApp, info cabang, dan permintaan penawaran pengadaan.

Pengguna utama membuka lewat ponsel dengan koneksi 4G. Prioritaskan kecepatan, kejelasan, dan kemudahan menghubungi toko.

## 2. Urutan Sumber Kebenaran

1. Permintaan eksplisit dari pengguna/pemilik di sesi saat ini.
2. `PRD.md` untuk perilaku dan ruang lingkup.
3. `DESIGN.md` untuk visual dan komponen.
4. Dokumen ini untuk cara kerja dan konvensi.

Jika ada konflik atau ambiguitas penting, tanyakan sebelum membangun. Jangan menebak fitur di luar ruang lingkup PRD.

## 3. Tumpukan Teknologi

**HTML, CSS, dan JavaScript murni (vanilla). Tanpa framework, tanpa build step, tanpa npm.**

| Lapisan | Pilihan |
|---|---|
| Markup | HTML5 semantik |
| Styling | CSS biasa dengan custom properties (token dari `DESIGN.md`) |
| Logika | JavaScript ES5/ES6 tanpa library |
| Data | Disimpan di `script.js` (`BRANCHES`, `PRODUCTS`); pindah ke JSON bila membesar |
| Formulir | Dikirim ke WhatsApp lewat `https://wa.me/<nomor>?text=...` |
| Hosting | Hosting statis apa pun (GitHub Pages, Netlify, cPanel) |

Aturan: jangan menambah dependensi atau CDN tanpa persetujuan pemilik. Fitur yang butuh server (panel admin, database, penyimpanan booking) berada di luar versi ini.

## 4. Struktur Direktori

```
/eko-komputer-web
  index.html     # Satu halaman: produk, servis, pengadaan, cabang
  style.css      # Token + komponen
  script.js      # Data cabang, katalog, status buka/tutup, form WhatsApp
  /img           # Gambar (WebP) bila ada
```

## 5. Menjalankan dan Memeriksa

Tidak ada build. Buka `index.html` di browser, atau jalankan server statis lokal:

```bash
python3 -m http.server 8000   # lalu buka http://localhost:8000
```

Sebelum menyatakan selesai: cek tanpa error di konsol browser, uji lebar 360 px dan 1280 px, dan jalankan Lighthouse.

## 6. Aturan Kode

- JavaScript dibungkus IIFE atau modul; hindari variabel global dan `eval`.
- Satu fungsi satu tugas; hindari berkas lebih dari ~400 baris (pecah menjadi beberapa `.js`).
- Nama berkas `kebab-case`; kelas CSS `kebab-case`.
- Sisipkan data ke DOM dengan `textContent` atau lewat fungsi `esc()`.
- Nama variabel dan kode dalam bahasa Inggris; teks yang tampil ke pengguna dalam Bahasa Indonesia.
- Validasi input form di klien; tidak ada server, jadi jangan menyimpan data pelanggan.
- Jangan menaruh rahasia (kunci API, kredensial) di kode; gunakan `.env` dan perbarui `.env.example`.
- Tidak ada komentar yang hanya mengulang kode; komentar untuk menjelaskan alasan.
- Commit kecil dan fokus, pesan commit format Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`).

## 7. Aturan Desain dan UI

- Gunakan token warna, tipografi, spasi, dan radius dari `DESIGN.md`; jangan menanam hex acak.
- Mobile-first: uji di lebar 360 px dahulu.
- Area sentuh minimal 44 px; fokus terlihat; teks alt pada semua gambar bermakna.
- Tombol WhatsApp memakai warna `--color-whatsapp` dan hanya untuk aksi WhatsApp.
- Gambar format WebP, `loading="lazy"`, dan atribut `width`/`height` untuk mencegah layout shift.
- Tampilkan status kosong, memuat (skeleton), dan error untuk setiap daftar atau form.

## 8. Aturan Domain (Penting)

### Data Cabang

Sumber tunggal di array `BRANCHES` pada `script.js`. Jangan menyalin ke banyak tempat.

| Cabang | Alamat | Jam | WhatsApp |
|---|---|---|---|
| Kauman | Jl. AR. Prawiranegara No.134, Kauman, Kec. Metro Pusat | Sen-Sab 08.15-17.00 WIB | +62 853-4700-3700 / 0821-8582-8234 |
| Kampus | Jl. Ki Hajar Dewantara No.58A, Iringmulyo, Kec. Metro Timur | Sen-Sab 08.30-17.00 WIB | +62 857-6666-6623 |

- Kedua cabang tutup hari Minggu.
- Status "Buka/Tutup" dihitung dari zona waktu `Asia/Jakarta`, bukan zona waktu perangkat pengguna.
- Nomor telepon disimpan dalam format internasional tanpa spasi (`6285347003700`) untuk tautan `https://wa.me/<nomor>?text=<pesan>`; tampilkan dalam format yang mudah dibaca.

### Pesan WhatsApp Otomatis

Pesan harus berisi konteks, URL-encoded. Contoh:

```
Halo Eko Komputer Kauman, saya tertarik dengan <nama produk> (<tautan halaman>). Apakah masih tersedia?
```

### Produk

- Kondisi hanya `baru` atau `second`. Produk second wajib menampilkan keterangan garansi.
- Merek laptop yang didukung: Asus, Acer, Axioo, Lenovo, HP, MSI, Advan.
- Merek printer: Epson, Canon, HP, Brother.
- Harga disimpan sebagai bilangan bulat rupiah; format tampilan `Rp 5.499.000`.
- Selalu tampilkan catatan "Harga dapat berubah. Hubungi cabang untuk konfirmasi."

### Pembayaran dan Pengadaan

- Metode yang boleh disebut: debit, QRIS/NFC, kredit Kredivo.
- Pengadaan sekolah/instansi melalui CV. Eko Computer di SIPLah Blibli.
- Jangan membuat klaim yang tidak tertera di PRD (diskon, cicilan 0%, promo, "termurah") tanpa persetujuan pemilik.

## 9. Keamanan dan Privasi

- Data pelanggan (nama, nomor WA, keluhan) bersifat pribadi: jangan dicatat ke log, jangan dikirim ke layanan pihak ketiga tanpa kebutuhan jelas.
- Form hanya membuka WhatsApp; tidak ada data yang dikirim ke server.
- Sanitasi konten yang ditampilkan; hindari `dangerouslySetInnerHTML` kecuali sudah disanitasi.
- Jangan pernah melakukan commit kunci atau data pelanggan asli.

## 10. SEO

- Metadata unik per halaman (title, description, Open Graph).
- Data terstruktur: `LocalBusiness` (dua cabang, jam buka, telepon) dan `Product` (nama, gambar, harga, kondisi).
- Buat `sitemap.xml` dan `robots.txt` manual; satu halaman memakai anchor (`#produk`, `#servis`).

## 11. Pengujian dan Definisi Selesai

Pekerjaan dianggap selesai bila:

- [ ] Fitur sesuai kriteria di `PRD.md` dan tampilan sesuai `DESIGN.md`.
- [ ] Tidak ada error di konsol browser; Lighthouse mobile Performance 85+.
- [ ] Logika penting diuji manual: status buka/tutup, tautan WhatsApp, validasi form.
- [ ] Diperiksa di lebar 360 px dan 1280 px.
- [ ] Tidak ada rahasia atau data pribadi di kode.
- [ ] README diperbarui jika struktur berubah.

## 12. Cara Bekerja

1. Baca `PRD.md`, `DESIGN.md`, dan kode terkait sebelum mengubah apa pun.
2. Untuk tugas besar, tulis rencana singkat lebih dulu dan minta konfirmasi bila ada asumsi besar.
3. Kerjakan bertahap, satu perubahan fokus per commit.
4. Lakukan pemeriksaan (bagian 5) sebelum melaporkan selesai.
5. Di akhir, laporkan: apa yang diubah, berkas yang tersentuh, hasil pengujian, dan hal yang masih terbuka.

## 13. Hal yang Tidak Boleh Dilakukan

- Menambah fitur di luar ruang lingkup PRD tanpa persetujuan.
- Menambah framework, library, atau build tool.
- Mengarang data produk, harga, stok, testimoni, atau klaim bisnis. Gunakan data contoh yang jelas ditandai (`seed/dummy`).
- Mengubah nomor WhatsApp, alamat, atau jam operasional selain lewat array `BRANCHES` di `script.js` dan atas permintaan pemilik.
