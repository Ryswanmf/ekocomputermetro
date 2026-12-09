(function () {
  "use strict";

  /* ===== Katalog contoh per kategori (harga, stok, dan spek contoh/seed) ===== */
  var CAT_INFO = {
    "Laptop": "Unit baru & second bergaransi berbagai merek.",
    "PC Rakitan": "Perakitan PC kantor maupun gaming sesuai kebutuhan.",
    "Printer": "Printer rumahan, kantor, hingga cetak dokumen.",
    "Monitor & Proyektor": "Display komputer dan proyektor presentasi.",
    "Jaringan & CCTV": "Perangkat jaringan, mesin absensi, dan sistem keamanan."
  };

  /* Data contoh (seed/dummy): perbarui harga, stok, dan spesifikasi sesuai unit terbaru di cabang */
  var LAPTOP_SEED = [
    ["Asus", 5499000, 3250000, 6, ["Intel Core i3 / i5 / Ryzen 5", "RAM 8 GB / SSD 512 GB", "Layar 14\" Full HD", "Garansi resmi & toko (second)"]],
    ["Acer", 5199000, 2950000, 5, ["Intel Core i3 / Ryzen 3–5", "RAM 8 GB / SSD 256–512 GB", "Layar 14\" / 15.6\" FHD", "Garansi resmi & toko (second)"]],
    ["Axioo", 3999000, 2350000, 7, ["Intel Celeron / Core i3 / Ryzen", "RAM 8 GB / SSD 256–512 GB", "Layar 14\" IPS", "Garansi resmi & toko (second)"]],
    ["Lenovo", 5699000, 3350000, 5, ["Intel Core i3–i5 / ThinkPad Series", "RAM 8–16 GB / SSD NVMe", "Layar 14\" Anti-Glare", "Garansi resmi & toko (second)"]],
    ["HP", 5599000, 3200000, 4, ["Intel Core i3–i5 / Ryzen 5", "RAM 8 GB / SSD 512 GB", "Layar 14\" Micro-Edge", "Garansi resmi & toko (second)"]],
    ["MSI", 9499000, 6200000, 3, ["Intel Core i5–i7 / RTX Series", "RAM 16 GB / SSD 512 GB", "Layar 15.6\" 144Hz", "Pendingin dual fan"]],
    ["Advan", 3799000, 2200000, 6, ["Intel N100 / Core i3 / Ryzen", "RAM 8 GB / SSD 256–512 GB", "Layar 14\" Ringan", "Garansi resmi & toko (second)"]]
  ];

  var PRODUCTS = [];
  function addItems(cat, conds, list) {
    list.forEach(function (p) {
      PRODUCTS.push({
        name: p[0], cat: cat, brand: p[1], conds: conds, img: p[2],
        price: p[3], priceSecond: conds.length > 1 ? p[4] : 0,
        stock: conds.length > 1 ? p[5] : p[4],
        specs: conds.length > 1 ? p[6] : p[5],
        desc: conds.length > 1 ? p[7] : p[6]
      });
    });
  }

  LAPTOP_SEED.forEach(function (b, i) {
    PRODUCTS.push({
      name: "Laptop " + b[0], cat: "Laptop", brand: b[0], conds: ["baru", "second"],
      img: i % 2 === 0 ? "img/prod-laptop-1.webp" : "img/prod-laptop-2.webp",
      price: b[1], priceSecond: b[2], stock: b[3], specs: b[4],
      desc: "Unit baru & second bergaransi. Tanyakan tipe tersedia."
    });
  });
  addItems("Laptop", ["baru", "second"], [
    ["Laptop Kerja & Kuliah", "Asus / Lenovo", "img/prod-laptop-1.webp", 5299000, 3100000, 6, ["Intel Core i3 / i5 / Ryzen 5", "RAM 8 GB / SSD 512 GB", "Baterai awet & bobot ringan", "Free tas & instalasi siap pakai"], "Unit baru & second bergaransi untuk tugas dan kerja."],
    ["Laptop Gaming & Desain", "MSI / Acer / HP", "img/prod-laptop-2.webp", 10499000, 6800000, 3, ["Intel Core i5–i7 / Ryzen 7", "GPU NVIDIA GeForce GTX / RTX", "RAM 16 GB / SSD 512 GB NVMe", "Layar 144Hz warna akurat"], "Unit baru & second bergaransi dengan performa grafis tinggi."],
    ["Laptop Pelajar Ekonomis", "Axioo / Advan", "img/prod-laptop-1.webp", 3699000, 2150000, 8, ["Intel Celeron / N100 / Athlon", "RAM 4–8 GB / SSD 256 GB", "Webcam & Wi-Fi siap belajar", "Harga ramah anggaran pelajar"], "Pilihan baru & second bergaransi ramah anggaran."]
  ]);
  addItems("PC Rakitan", ["baru"], [
    ["PC Kantor Rakitan", "Rakitan", "img/prod-pc-kantor.webp", 4250000, 5, ["Intel Core i3 / i5 Gen terbaru", "RAM 8 GB DDR4 / SSD 256 GB", "Casing mATX + PSU efisien", "Siap instalasi aplikasi kerja"], "Perakitan sesuai kebutuhan kerja."],
    ["PC Gaming Rakitan", "Rakitan", "img/prod-pc-gaming.webp", 7950000, 4, ["Intel Core i5 / Ryzen 5", "VGA Dedicated / RAM 16 GB", "SSD NVMe 512 GB + PSU 80+", "Casing tempered glass airflow"], "Perakitan sesuai budget dan game."],
    ["PC Kasir & UMKM", "Rakitan", "img/prod-pc-kantor.webp", 3450000, 6, ["Prosesor hemat daya & stabil", "RAM 8 GB / SSD 256 GB", "Port USB lengkap untuk barcode/printer", "Cocok operasional toko harian"], "Stabil dan hemat daya untuk operasional toko."],
    ["PC Admin & Sekolah", "Rakitan", "img/prod-pc-kantor.webp", 4490000, 8, ["Intel Core i3 / i5 + SSD cepat", "RAM 8 GB DDR4", "Mendukung pengadaan SIPLah", "Garansi komponen resmi"], "Cocok untuk tata usaha dan pengadaan instansi."],
    ["PC Desain & Editing", "Rakitan", "img/prod-pc-gaming.webp", 8950000, 3, ["Intel Core i5–i7 / Ryzen 7", "RAM 16–32 GB + SSD NVMe 512 GB", "GPU Dedicated untuk render video", "Pendingin optimal kerja berat"], "Spek grafis dan render sesuai kebutuhan."],
    ["PC Lab Komputer", "Rakitan", "img/prod-pc-kantor.webp", 4350000, 10, ["Spesifikasi seragam untuk lab", "RAM 8 GB / SSD 256 GB", "LAN Gigabit siap jaringan kelas", "Tersedia dukungan pengadaan instansi"], "Paket rakitan seragam untuk ruang praktik."],
    ["Mini PC Hemat Ruang", "Berbagai merek", "img/prod-pc-kantor.webp", 3850000, 4, ["Bodi ringkas muat di balik monitor", "Intel N100 / Core i3", "RAM 8 GB / SSD 256 GB", "Wi-Fi, Bluetooth & HDMI ganda"], "Ringkas untuk meja kerja atau ruang rapat."],
    ["PC Workstation", "Rakitan", "img/prod-pc-gaming.webp", 12500000, 2, ["Core i7 / Ryzen 7 multi-core", "RAM 32 GB / SSD NVMe 1 TB", "GPU performa tinggi CAD/3D", "PSU Gold & manajemen kabel rapi"], "Performa tinggi untuk komputasi berat."],
    ["Paket PC + Monitor", "Rakitan", "img/prod-pc-kantor.webp", 5450000, 5, ["Unit PC Intel Core i3 + RAM 8 GB", "SSD 256 GB cepat", "Monitor LED 19–22 inci", "Termasuk keyboard & mouse"], "Set lengkap siap pakai beserta periferal."]
  ]);
  [
    ["Epson", 2350000, 6, ["Sistem EcoTank hemat tinta", "Print, Scan & Copy (varian tertentu)", "Konektivitas USB / Wi-Fi", "Garansi resmi Epson Indonesia"]],
    ["Canon", 1850000, 5, ["Printer inkjet / PIXMA G-Series", "Cetak warna tajam & dokumen", "Konektivitas USB / Wi-Fi", "Garansi resmi Canon"]],
    ["HP", 1750000, 5, ["Smart Tank / DeskJet / LaserJet", "Cetak cepat untuk rumah & kantor", "Mendukung cetak via HP Smart", "Garansi resmi HP"]],
    ["Brother", 2450000, 4, ["Ink Tank / Laser tangguh kantor", "Volume cetak tinggi & ADF (varian)", "Konektivitas USB / LAN / Wi-Fi", "Garansi resmi Brother"]]
  ].forEach(function (b) {
    PRODUCTS.push({
      name: "Printer " + b[0], cat: "Printer", brand: b[0], conds: ["baru"],
      img: "img/prod-printer.webp", price: b[1], priceSecond: 0, stock: b[2], specs: b[3],
      desc: "Tanyakan tipe dan ketersediaan terbaru."
    });
  });
  addItems("Printer", ["baru"], [
    ["Printer Tank Hemat Tinta", "Epson / Canon", "img/prod-printer.webp", 2290000, 7, ["Tabung tinta isi ulang kapasitas besar", "Biaya cetak per halaman rendah", "Mendukung ukuran A4 & F4", "Cocok cetak tugas & kantor"]],
    ["Printer All-in-One Scan & Copy", "HP / Brother", "img/prod-printer.webp", 2650000, 5, ["3-in-1: Print, Scan, Copy", "Resolusi cetak & scan tajam", "Tray kertas rapi untuk dokumen", "Konektivitas USB / Wi-Fi"]],
    ["Printer Wi-Fi Nirkabel", "Epson / Canon / HP", "img/prod-printer.webp", 2850000, 4, ["Cetak langsung dari HP & laptop", "Mendukung Wi-Fi Direct", "Print & Scan multi-perangkat", "Praktis tanpa kabel berlebih"]],
    ["Printer Laser Kantor", "HP / Brother", "img/prod-printer.webp", 2950000, 3, ["Cetak teks hitam cepat & tajam", "Toner tahan lama volume tinggi", "Cocok cetak surat & laporan", "Konektivitas USB / LAN"]],
    ["Printer Kasir Thermal", "Berbagai merek", "img/prod-printer.webp", 550000, 9, ["Lebar kertas 58 mm / 80 mm", "Tanpa tinta (cetak thermal)", "Koneksi USB / Bluetooth", "Kompatibel aplikasi kasir Android/PC"]]
  ]);
  addItems("Monitor & Proyektor", ["baru"], [
    ["Monitor LED 19–22 Inch", "Berbagai merek", "img/prod-monitor.webp", 1150000, 7, ["Ukuran 19\" hingga 22\" HD/FHD", "Port HDMI & VGA", "Hemat daya untuk kasir & kantor", "Mendukung VESA mount"]],
    ["Monitor IPS 24 Inch", "Berbagai merek", "img/prod-monitor.webp", 1650000, 6, ["Panel IPS Full HD 1920×1080", "Refresh rate 75–100Hz", "Bingkai tipis & nyaman di mata", "Port HDMI & DisplayPort/VGA"]],
    ["Monitor Gaming High Refresh", "Berbagai merek", "img/prod-monitor.webp", 2350000, 4, ["Refresh rate 144Hz–180Hz", "Response time cepat 1ms", "Adaptive Sync / FreeSync", "Panel IPS/VA Full HD"]],
    ["Monitor Desain & Editing", "Berbagai merek", "img/prod-monitor.webp", 2950000, 3, ["Panel IPS cakupan warna sRGB luas", "Resolusi FHD / QHD tajam", "Stand ergonomis & bezel tipis", "Cocok editing foto dan video"]],
    ["Monitor Dual Setup Kantor", "Berbagai merek", "img/prod-monitor.webp", 2250000, 4, ["Dua layar 22\" / 24\" seragam", "Kabel HDMI/DP siap pasang", "Meningkatkan ruang kerja multitasking", "Tersedia opsi bracket meja"]],
    ["Proyektor LCD Kelas & Rapat", "Berbagai merek", "img/prod-proyektor.webp", 4650000, 5, ["Kecerahan 3.300–4.000 Lumens", "Input HDMI & VGA", "Jelas di ruang terang kelas/kantor", "Garansi resmi & unit baru"]],
    ["Proyektor Portabel", "Berbagai merek", "img/prod-proyektor.webp", 3250000, 4, ["Desain ringkas mudah dibawa", "Input HDMI / USB / Wireless", "Speaker bawaan terintegrasi", "Praktis untuk presentasi lapangan"]],
    ["Proyektor Aula / Ruang Besar", "Berbagai merek", "img/prod-proyektor.webp", 7450000, 2, ["Kecerahan tinggi >4.500 Lumens", "Proyeksi layar lebar jarak jauh", "Resolusi tajam XGA / WUXGA", "Cocok aula sekolah & instansi"]],
    ["Layar & Bracket Proyektor", "Berbagai merek", "img/prod-proyektor.webp", 650000, 8, ["Layar tripod 70\" / 84\" / motorized", "Bracket gantung plafon kokoh", "Kabel HDMI panjang 5–15 m", "Siap bantu pasang area Metro"]]
  ]);
  addItems("Jaringan & CCTV", ["baru"], [
    ["Router Wi-Fi Kantor & Rumah", "Berbagai merek", "img/prod-jaringan.webp", 350000, 9, ["Dual-band 2.4 GHz & 5 GHz", "Antena jangkauan luas stabil", "Port WAN + LAN multi-perangkat", "Mudah diatur lewat aplikasi/browser"]],
    ["Switch LAN & Hub", "Berbagai merek", "img/prod-jaringan.webp", 275000, 10, ["Pilihan 5 / 8 / 16 / 24 port", "Kecepatan 100 Mbps / Gigabit", "Plug & play tanpa konfigurasi rumit", "Stabil untuk kantor & lab komputer"]],
    ["Access Point Indoor / Outdoor", "Berbagai merek", "img/prod-jaringan.webp", 650000, 5, ["Mendukung PoE (Power over Ethernet)", "Tahan cuaca (varian outdoor)", "Menampung banyak pengguna sekaligus", "Cocok sekolah, kantor & kafe"]],
    ["Kabel LAN & Perlengkapan", "Berbagai merek", "img/prod-jaringan.webp", 150000, 15, ["Kabel UTP Cat5e / Cat6 per meter/roll", "Konektor RJ45 & barrel LAN", "Tang crimping & LAN tester", "Bisa pesan kabel terpasang konektor"]],
    ["Mesin Absensi Sidik Jari", "Berbagai merek", "img/prod-absensi.webp", 950000, 4, ["Sensor sidik jari cepat & akurat", "Kapasitas ribuan data user & log", "Export laporan via USB / LAN", "Cocok kantor, toko & sekolah"]],
    ["Mesin Absensi Wajah & Kartu", "Berbagai merek", "img/prod-absensi.webp", 1850000, 3, ["Deteksi wajah, kartu RFID & PIN", "Absensi cepat tanpa sentuh", "Sinkronisasi data jaringan/USB", "Layar warna & panduan suara"]],
    ["Kamera CCTV Indoor Dome", "Berbagai merek", "img/prod-cctv.webp", 325000, 12, ["Resolusi Full HD 2MP–5MP", "Inframerah malam hari otomatis", "Lensa sudut lebar untuk ruangan", "Tersedia varian analog HD & IP"]],
    ["Kamera CCTV Outdoor Bullet", "Berbagai merek", "img/prod-cctv.webp", 375000, 10, ["Bodi tahan hujan & debu (IP66)", "Night vision jarak jauh jelas", "Resolusi Full HD 2MP–5MP", "Cocok halaman, parkir & gudang"]],
    ["Paket CCTV + DVR / NVR", "Berbagai merek", "img/prod-cctv.webp", 2450000, 4, ["Paket 4 / 8 channel kamera + perekam", "Harddisk khusus CCTV (opsional)", "Pantau langsung dari HP (online)", "Termasuk kabel & power supply"]]
  ]);

  var GALLERIES = {
    "img/prod-laptop-1.webp": ["img/prod-laptop-1.webp", "img/prod-laptop-2.webp", "img/prod-laptop-3.webp", "img/prod-laptop-4.webp"],
    "img/prod-laptop-2.webp": ["img/prod-laptop-2.webp", "img/prod-laptop-1.webp", "img/prod-laptop-3.webp", "img/prod-laptop-4.webp"],
    "img/prod-pc-kantor.webp": ["img/prod-pc-kantor.webp", "img/prod-pc-detail.webp", "img/prod-pc-tower.webp", "img/prod-monitor.webp"],
    "img/prod-pc-gaming.webp": ["img/prod-pc-gaming.webp", "img/prod-pc-tower.webp", "img/prod-pc-detail.webp", "img/prod-monitor.webp"],
    "img/prod-printer.webp": ["img/prod-printer.webp", "img/prod-printer-tray.webp", "img/prod-printer-adf.webp", "img/prod-printer-screen.webp"],
    "img/prod-monitor.webp": ["img/prod-monitor.webp", "img/prod-showroom-monitor.webp", "img/prod-pc-kantor.webp", "img/prod-pc-gaming.webp"],
    "img/prod-proyektor.webp": ["img/prod-proyektor.webp", "img/prod-proyektor-lens.webp", "img/prod-proyektor-top.webp", "img/prod-monitor.webp"],
    "img/prod-jaringan.webp": ["img/prod-jaringan.webp", "img/prod-jaringan-2.webp", "img/prod-cctv.webp", "img/prod-absensi.webp"],
    "img/prod-absensi.webp": ["img/prod-absensi.webp", "img/prod-jaringan.webp", "img/prod-cctv-dome.webp", "img/prod-jaringan-2.webp"],
    "img/prod-cctv.webp": ["img/prod-cctv.webp", "img/prod-cctv-dome.webp", "img/prod-cctv-bullet.webp", "img/prod-jaringan.webp"]
  };
  /* Data promo contoh (seed/dummy): hapus atau ubah nominal sesuai promo aktif di cabang */
  var PROMO_SEED = {
    "Laptop Asus": { baru: 4999000, second: 2990000 },
    "Laptop Lenovo": { baru: 5299000 },
    "Laptop Kerja & Kuliah": { baru: 4899000 },
    "PC Kantor Rakitan": { baru: 3950000 },
    "PC Gaming Rakitan": { baru: 7450000 },
    "Printer Epson": { baru: 2199000 },
    "Monitor IPS 24 Inch": { baru: 1499000 },
    "Paket CCTV + DVR / NVR": { baru: 2199000 }
  };

  PRODUCTS.forEach(function (p) {
    var promo = PROMO_SEED[p.name] || {};
    p.promoPrice = promo.baru && promo.baru < p.price ? promo.baru : 0;
    p.promoPriceSecond = p.priceSecond > 0 && promo.second && promo.second < p.priceSecond ? promo.second : 0;
    p.images = GALLERIES[p.img] || [p.img, p.img, p.img, p.img];
  });

  window.EKO_CATALOG = { catInfo: CAT_INFO, products: PRODUCTS };
})();
