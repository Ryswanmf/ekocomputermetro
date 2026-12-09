(function () {
  "use strict";

  /* ===== Data cabang (sumber tunggal) ===== */
  var BRANCHES = [
    {
      id: "kauman", name: "Eko Komputer Kauman",
      addr: "Jl. AR. Prawiranegara No.134, Kauman, Kec. Metro Pusat",
      open: [8, 15], close: [17, 0],
      wa: [["+62 853-4700-3700", "6285347003700"], ["0821-8582-8234", "6282185828234"]]
    },
    {
      id: "kampus", name: "Eko Komputer Kampus",
      addr: "Jl. Ki Hajar Dewantara No.58A, Iringmulyo, Kec. Metro Timur",
      open: [8, 30], close: [17, 0],
      wa: [["+62 857-6666-6623", "6285766666623"]]
    }
  ];

  var CAT_INFO = (window.EKO_CATALOG && window.EKO_CATALOG.catInfo) || {};
  var PRODUCTS = (window.EKO_CATALOG && window.EKO_CATALOG.products) || [];

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  function branchById(id) { return BRANCHES.filter(function (b) { return b.id === id; })[0] || BRANCHES[0]; }
  function waLink(branch, text, idx) {
    var entry = branch.wa[idx || 0] || branch.wa[0];
    return "https://wa.me/" + entry[1] + "?text=" + encodeURIComponent(text);
  }
  function productPageUrl() { return window.location.href.split("#")[0] + "#produk"; }

  /* ===== Tanggal & jam cabang (zona waktu Asia/Jakarta) ===== */
  function wibIsoDate() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return o.year + "-" + o.month + "-" + o.day;
  }
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var hrs = function (t) { return pad(t[0]) + "." + pad(t[1]); };
  /* ===== Render cabang ===== */
  function renderBranches() {
    var fabEl = $("#fabBranches");
    if (fabEl) {
      fabEl.innerHTML = BRANCHES.map(function (b) {
        return '<a class="fab-branch" target="_blank" rel="noopener" href="' +
          waLink(b, "Halo " + b.name + ", saya ingin bertanya.") + '">' +
          '<strong>' + esc(b.name) + '</strong>' +
          '<small>' + esc(b.wa[0][0]) + ' · Sen–Sab ' + hrs(b.open) + '–' + hrs(b.close) + '</small></a>';
      }).join("");
    }
    $("#branches").innerHTML = BRANCHES.map(function (b) {
      var query = encodeURIComponent(b.name + ", " + b.addr + ", Kota Metro, Lampung");
      var maps = "https://www.google.com/maps/search/?api=1&query=" + query;
      var embed = "https://maps.google.com/maps?q=" + query + "&z=16&output=embed";
      var phones = b.wa.map(function (w) { return esc(w[0]); }).join(" / ");
      var waBtns = b.wa.map(function (w, idx) {
        var label = b.wa.length > 1 ? "WhatsApp " + (idx + 1) : "WhatsApp";
        return '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waLink(b, "Halo " + b.name + ", saya ingin bertanya.", idx) + '">' + label + '</a>';
      }).join("");
      return '<article class="card branch">' +
        '<h3>' + esc(b.name) + '</h3>' +
        '<dl><div><dt>Alamat</dt><dd>' + esc(b.addr) + '</dd></div>' +
        '<div><dt>Jam operasional</dt><dd>Senin–Sabtu, ' + hrs(b.open) + '–' + hrs(b.close) + ' WIB</dd></div>' +
        '<div><dt>WhatsApp</dt><dd>' + phones + '</dd></div></dl>' +
        '<div class="actions">' + waBtns +
        '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + maps + '">Buka Google Maps</a></div>' +
        '<div class="branch-map"><iframe title="Peta lokasi ' + esc(b.name) + '" src="' + embed + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
        '</article>';
    }).join("");
  }

  /* ===== Dropdown & tab kategori ===== */
  function getCategories() {
    return PRODUCTS.map(function (p) { return p.cat; })
      .filter(function (c, i, a) { return a.indexOf(c) === i; });
  }

  function fillSelects() {
    var cats = ["Semua kategori"].concat(getCategories());
    $("#fCat").innerHTML = cats.map(function (c, i) { return '<option value="' + (i ? esc(c) : "") + '">' + esc(c) + '</option>'; }).join("");
    var tabs = $("#catTabs");
    if (tabs) {
      tabs.innerHTML = cats.map(function (c, i) {
        var val = i ? esc(c) : "";
        var label = i ? esc(c) : "Semua";
        return '<button type="button" class="cat-tab" role="tab" aria-selected="' + (i === 0 ? "true" : "false") + '" data-cat="' + val + '">' + label + '</button>';
      }).join("");
    }
    var opts = BRANCHES.map(function (b) { return '<option value="' + b.id + '">' + esc(b.name) + '</option>'; }).join("");
    $("#fBranch").innerHTML = opts;
    $("#svcBranch").innerHTML = opts;
    if ($("#pmBranch")) $("#pmBranch").innerHTML = opts;
  }

  /* ===== Katalog ===== */
  function formatRupiah(n) {
    return "Rp " + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function badgeFor(p, cond) {
    if (cond === "second") {
      var hasPromoSec = p.promoPriceSecond > 0 && p.promoPriceSecond < p.priceSecond;
      return {
        cls: "second", text: "Second",
        price: hasPromoSec ? p.promoPriceSecond : (p.priceSecond || p.price),
        oldPrice: hasPromoSec ? p.priceSecond : 0,
        desc: "Unit second bergaransi. Tanyakan unit yang tersedia.", suffix: " (second)"
      };
    }
    var hasPromo = p.promoPrice > 0 && p.promoPrice < p.price;
    var activePrice = hasPromo ? p.promoPrice : p.price;
    var oldPrice = hasPromo ? p.price : 0;
    if (cond === "baru") {
      return {
        cls: "baru", text: "Baru", price: activePrice, oldPrice: oldPrice,
        desc: p.conds.length > 1 ? "Unit baru bergaransi. Tanyakan tipe dan spesifikasi terbaru." : p.desc, suffix: ""
      };
    }
    if (p.conds.length > 1) {
      return { cls: "mix", text: "Baru & Second", price: activePrice, oldPrice: oldPrice, desc: p.desc, suffix: "" };
    }
    return { cls: "baru", text: "Baru", price: activePrice, oldPrice: oldPrice, desc: p.desc, suffix: "" };
  }

  function discountPct(oldPrice, price) {
    return oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
  }

  function renderCard(p, cond, b, page) {
    var idx = PRODUCTS.indexOf(p), meta = badgeFor(p, cond);
    var specLine = p.specs && p.specs.length ? p.specs.slice(0, 2).join(" · ") : "";
    var msg = "Halo " + b.name + ", saya tertarik dengan " + p.name + meta.suffix + " (" + formatRupiah(meta.price) + ", " + page + "). Apakah masih tersedia?";
    var pct = discountPct(meta.oldPrice, meta.price);
    var priceHtml = meta.oldPrice > meta.price
      ? '<div class="prod-price-wrap"><del class="prod-price-old" title="Harga normal">' + esc(formatRupiah(meta.oldPrice)) + '</del>' +
        '<p class="prod-price is-promo">' + esc(formatRupiah(meta.price)) + '</p></div>'
      : '<p class="prod-price">' + esc(formatRupiah(meta.price)) + '</p>';
    return '<article class="card product" data-detail="' + idx + '">' +
      '<div class="prod-thumb"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" width="480" height="320" loading="lazy">' +
      (pct ? '<span class="prod-promo-pill">Promo -' + pct + '%</span>' : '') + '</div>' +
      '<div class="prod-body">' +
      '<div class="prod-meta"><span class="brand">' + esc(p.brand) + '</span>' +
      '<span class="badge ' + meta.cls + '">' + esc(meta.text) + '</span></div>' +
      '<h4><button type="button" class="prod-title-btn" data-detail="' + idx + '">' + esc(p.name) + '</button></h4>' +
      '<div class="prod-price-row">' + priceHtml +
      '<p class="prod-stock">Stok: ' + esc(p.stock) + ' unit</p></div>' +
      (specLine ? '<p class="prod-spec">' + esc(specLine) + '</p>' : '') +
      '<p class="prod-desc">' + esc(meta.desc) + '</p>' +
      '<div class="prod-actions">' +
      '<button type="button" class="btn btn-outline btn-sm" data-detail="' + idx + '" aria-label="Lihat detail ' + esc(p.name) + '">Detail</button>' +
      '<a class="btn btn-wa btn-sm" target="_blank" rel="noopener" href="' + waLink(b, msg) + '" aria-label="Tanya ' + esc(p.name) + ' via WhatsApp">Tanya WA</a>' +
      '</div></div></article>';
  }

  function syncCatTabs(cat) {
    var tabs = $("#catTabs");
    if (!tabs) return;
    Array.prototype.forEach.call(tabs.querySelectorAll("[data-cat]"), function (btn) {
      btn.setAttribute("aria-selected", btn.getAttribute("data-cat") === cat ? "true" : "false");
    });
  }

  var CAT_LIMIT = 8;
  var expandedCats = {};

  function renderProducts() {
    var q = $("#q").value.trim().toLowerCase(), cat = $("#fCat").value, cond = $("#fCond").value;
    var b = branchById($("#fBranch").value);
    var page = productPageUrl();
    syncCatTabs(cat);
    var resetBtn = $("#resetBarBtn");
    if (resetBtn) resetBtn.hidden = !(q || cat || cond);

    var list = PRODUCTS.filter(function (p) {
      return (!cat || p.cat === cat) && (!cond || p.conds.indexOf(cond) > -1) &&
        (!q || (p.name + " " + p.brand + " " + p.cat).toLowerCase().indexOf(q) > -1);
    });
    $("#count").textContent = list.length + " produk ditemukan";
    if (!list.length) {
      $("#grid").innerHTML = '<div class="empty"><p>Tidak ada produk yang cocok. Coba hapus filter.</p>' +
        '<button type="button" class="btn btn-outline btn-sm" id="resetFilters">Reset filter</button></div>';
      return;
    }

    var groups = getCategories().map(function (c) {
      return { cat: c, items: list.filter(function (p) { return p.cat === c; }) };
    }).filter(function (g) { return g.items.length > 0; });

    $("#grid").innerHTML = groups.map(function (g) {
      var slug = g.cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      var isExp = Boolean(expandedCats[g.cat]);
      var hasMore = g.items.length > CAT_LIMIT;
      var visible = hasMore && !isExp ? g.items.slice(0, CAT_LIMIT) : g.items;
      var moreBtn = hasMore
        ? '<div class="cat-more-wrap"><button type="button" class="btn btn-outline btn-sm" data-more="' + esc(g.cat) + '">' +
          (isExp ? "Tampilkan lebih sedikit" : "Lihat lainnya (" + (g.items.length - CAT_LIMIT) + " lagi)") +
          "</button></div>"
        : "";
      return '<section class="cat-section" aria-labelledby="cat-' + slug + '">' +
        '<div class="cat-head"><h3 id="cat-' + slug + '">' + esc(g.cat) + '</h3>' +
        '<span class="cat-count">' + g.items.length + ' pilihan</span>' +
        '<p>' + esc(CAT_INFO[g.cat] || "") + '</p></div>' +
        '<div class="grid">' + visible.map(function (p) { return renderCard(p, cond, b, page); }).join("") + '</div>' +
        moreBtn + '</section>';
    }).join("");
  }

  /* ===== Form -> WhatsApp ===== */
  function showFallbackLink(el, url) {
    el.textContent = "Jika WhatsApp tidak terbuka otomatis, ";
    var link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "klik di sini untuk mengirim";
    el.appendChild(link);
    el.appendChild(document.createTextNode("."));
    el.hidden = false;
  }

  function bindForm(id, errId, fallbackId, build, branchFn) {
    var form = $(id);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.target, err = $(errId), fb = $(fallbackId);
      var missing = Array.prototype.filter.call(f.querySelectorAll("[required]"), function (el) { return !el.value.trim(); });
      if (missing.length) {
        err.textContent = "Lengkapi semua kolom yang wajib diisi.";
        fb.hidden = true;
        missing[0].focus();
        return;
      }
      err.textContent = "";
      var fd = {}; new FormData(f).forEach(function (v, k) { fd[k] = String(v).trim(); });
      var url = waLink(branchFn(fd), build(fd));
      showFallbackLink(fb, url);
      window.open(url, "_blank", "noopener");
    });
  }

  function setupServiceDate() {
    var input = $("#svcDate"), hint = $("#svcDateHint");
    input.min = wibIsoDate();
    input.addEventListener("change", function () {
      if (!input.value) { hint.hidden = true; hint.className = "hint"; return; }
      var day = new Date(input.value + "T00:00:00Z").getUTCDay();
      if (day === 0) {
        hint.textContent = "Catatan: kedua cabang tutup pada hari Minggu. Pilih Senin–Sabtu bila memungkinkan.";
        hint.className = "hint warn";
        hint.hidden = false;
      } else {
        hint.hidden = true;
        hint.className = "hint";
      }
    });
  }

  function setupBrands() {
    var track = $("#brandsTrack"), list = $("#brandsList");
    if (!track || !list) return;
    var clone = list.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    Array.prototype.forEach.call(clone.querySelectorAll("button"), function (b) { b.tabIndex = -1; });
    track.appendChild(clone);
    track.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-brand]") : null;
      if (!btn) return;
      $("#q").value = btn.getAttribute("data-brand");
      $("#fCat").value = "";
      $("#fCond").value = "";
      renderProducts();
      var sec = $("#produk");
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth" });
    });
  }

  function resetCatalogFilters() {
    $("#q").value = ""; $("#fCat").value = ""; $("#fCond").value = "";
    expandedCats = {};
    renderProducts();
  }

  function setupFab() {
    var fab = $("#fab"), menu = $("#fabMenu"), wrap = $("#fabWrap");
    if (!fab || !menu) return;
    function setOpen(open) {
      menu.hidden = !open;
      fab.setAttribute("aria-expanded", String(open));
    }
    fab.addEventListener("click", function () { setOpen(menu.hidden); });
    menu.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { setOpen(false); fab.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (!menu.hidden && wrap && !wrap.contains(e.target)) setOpen(false);
    });
  }

  function setupScrollSpy() {
    if (!("IntersectionObserver" in window) || !document.querySelectorAll) return;
    var links = Array.prototype.slice.call(document.querySelectorAll("#nav a[href^='#']"));
    if (!links.length) return;
    function mark(id) {
      links.forEach(function (a) {
        var match = a.getAttribute("href") === "#" + id;
        a.classList.toggle("active", match);
        if (match) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) mark(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    links.forEach(function (a) {
      var sec = $(a.getAttribute("href"));
      if (sec) obs.observe(sec);
    });
  }

  var activeProduct = null;
  function updateModalWa() {
    if (!activeProduct) return;
    var cond = activeProduct.conds.length > 1 ? $("#pmCond").value : "baru";
    var meta = badgeFor(activeProduct, cond);
    var b = branchById($("#pmBranch").value);
    var msg = "Halo " + b.name + ", saya tertarik dengan " + activeProduct.name + meta.suffix +
      " (" + formatRupiah(meta.price) + ", " + productPageUrl() + "). Apakah masih tersedia?";
    $("#pmWa").href = waLink(b, msg);
  }
  function renderPriceBox(label, price, promoPrice) {
    var pct = discountPct(price, promoPrice);
    var hasPromo = pct > 0;
    return '<div class="price-box' + (hasPromo ? ' is-promo' : '') + '">' +
      '<span>' + esc(label) + (hasPromo ? ' <em class="promo-chip">Promo -' + pct + '%</em>' : '') + '</span>' +
      (hasPromo ? '<del class="price-old">' + esc(formatRupiah(price)) + '</del>' : '') +
      '<strong>' + esc(formatRupiah(hasPromo ? promoPrice : price)) + '</strong></div>';
  }
  function openProductModal(idx) {
    var p = PRODUCTS[idx], modal = $("#prodModal");
    if (!p || !modal) return;
    activeProduct = p;
    var cond = $("#fCond").value, meta = badgeFor(p, cond);
    var imgs = p.images && p.images.length ? p.images : [p.img];
    $("#pmImg").src = imgs[0]; $("#pmImg").alt = p.name;
    var thumbs = $("#pmThumbs");
    if (thumbs) {
      thumbs.innerHTML = imgs.map(function (src, i) {
        return '<button type="button" class="modal-thumb-btn" data-thumb="' + i + '" aria-pressed="' + (i === 0 ? "true" : "false") +
          '" aria-label="Foto ' + (i + 1) + ' ' + esc(p.name) + '"><img src="' + esc(src) + '" alt="" width="480" height="320" loading="lazy"></button>';
      }).join("");
    }
    $("#pmCat").textContent = p.cat; $("#pmBrand").textContent = p.brand; $("#pmTitle").textContent = p.name;
    $("#pmBadge").className = "badge " + meta.cls; $("#pmBadge").textContent = meta.text;
    $("#pmDesc").textContent = meta.desc;
    var stockBox = '<div class="price-box"><span>Stok Contoh</span><strong>' + esc(p.stock) + ' unit</strong></div>';
    $("#pmPrices").innerHTML = (p.priceSecond > 0
      ? renderPriceBox("Unit Baru", p.price, p.promoPrice) +
        renderPriceBox("Second Bergaransi", p.priceSecond, p.promoPriceSecond)
      : renderPriceBox("Estimasi Harga", p.price, p.promoPrice)) + stockBox;
    if ($("#pmSpecs")) {
      $("#pmSpecs").innerHTML = (p.specs || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join("");
    }
    $("#pmCondWrap").hidden = p.conds.length < 2;
    $("#pmCond").value = cond === "second" && p.conds.length > 1 ? "second" : "baru";
    $("#pmBranch").value = $("#fBranch").value;
    updateModalWa();
    if (modal.showModal) modal.showModal(); else modal.setAttribute("open", "");
  }
  function setupModal() {
    var modal = $("#prodModal"), closeBtn = $("#pmClose");
    if (!modal) return;
    function closeModal() { if (modal.close) modal.close(); else modal.removeAttribute("open"); }
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    ["#pmCond", "#pmBranch"].forEach(function (s) { if ($(s)) $(s).addEventListener("change", updateModalWa); });
    var thumbs = $("#pmThumbs");
    if (thumbs) {
      thumbs.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-thumb]") : null;
        if (!btn || !activeProduct) return;
        var idx = parseInt(btn.getAttribute("data-thumb"), 10);
        var imgs = activeProduct.images || [activeProduct.img];
        if (imgs[idx]) $("#pmImg").src = imgs[idx];
        Array.prototype.forEach.call(thumbs.querySelectorAll("[data-thumb]"), function (b, i) {
          b.setAttribute("aria-pressed", String(i === idx));
        });
      });
    }
  }
  function init() {
    fillSelects(); renderBranches(); renderProducts(); setupServiceDate(); setupBrands(); setupFab(); setupScrollSpy(); setupModal();
    ["#q", "#fCat", "#fCond", "#fBranch"].forEach(function (s) {
      $(s).addEventListener(s === "#q" ? "input" : "change", renderProducts);
    });
    var catTabs = $("#catTabs");
    if (catTabs) {
      catTabs.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest("[data-cat]") : null;
        if (!btn) return;
        $("#fCat").value = btn.getAttribute("data-cat");
        renderProducts();
      });
    }
    var resetBarBtn = $("#resetBarBtn");
    if (resetBarBtn) resetBarBtn.addEventListener("click", resetCatalogFilters);
    $("#grid").addEventListener("click", function (e) {
      if (e.target && e.target.id === "resetFilters") {
        resetCatalogFilters();
        $("#q").focus();
        return;
      }
      var more = e.target.closest ? e.target.closest("[data-more]") : null;
      if (more) {
        var catName = more.getAttribute("data-more");
        expandedCats[catName] = !expandedCats[catName];
        renderProducts();
        return;
      }
      if (e.target.closest && e.target.closest("a")) return;
      var detail = e.target.closest ? e.target.closest("[data-detail]") : null;
      if (detail) openProductModal(parseInt(detail.getAttribute("data-detail"), 10));
    });
    bindForm("#svcForm", "#svcErr", "#svcFallback", function (d) {
      return "Halo " + branchById(d.cabang).name + ", saya ingin booking servis.\n" +
        "Nama: " + d.nama + "\nPerangkat: " + d.perangkat + (d.merek ? " (" + d.merek + ")" : "") +
        "\nKeluhan: " + d.keluhan + (d.tanggal ? "\nRencana datang: " + d.tanggal : "");
    }, function (d) { return branchById(d.cabang); });

    var aboutWa = $("#aboutWaBtn");
    if (aboutWa) aboutWa.href = waLink(BRANCHES[0], "Halo Eko Komputer, saya ingin bertanya mengenai pengadaan sekolah/instansi.");
    var btn = $("#menuBtn"), nav = $("#nav"), header = $(".header");
    function setMenu(open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "✕" : "☰";
      btn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    }
    btn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && header && !header.contains(e.target)) setMenu(false);
    });
  }
  init();
})();
