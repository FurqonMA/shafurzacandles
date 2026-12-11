/* ====== PENGATURAN: ganti link di bawah dengan link toko dan akun asli ====== */
var CONFIG = {
  shopee:     "https://shopee.co.id/VGA-Colorful-GeForce-RTX-5070-Ti-Battle-AX-SFF-16GB-V-GDDR7-256bit-i.1894786457.47668919697?extraParams=%7B%22display_model_id%22%3A431586730020%2C%22model_selection_logic%22%3A3%7D&image_ids=id-11134207-81zte-mu1w4ubbtq0w68",            // link toko Shopee
  tiktokshop: "https://youtu.be/5SZYz7lZRRI?si=MfiGWWKC_yNzWhy7",       // link toko TikTok Shop
  instagram:  "https://www.instagram.com/shafurzacandles/",       // link Instagram
  tiktok:     "https://www.tiktok.com/@shafurza.candles?_r=1&_t=ZS-9C80SlI87rW",          // link akun TikTok
  whatsapp:   ""                                  // nomor WA format 62812xxxxxxx (kosong = pilih kontak sendiri)
};
/* ========================================================================== */
(function () {
  function waHref(text) {
    var base = CONFIG.whatsapp ? "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "") : "https://wa.me/";
    return base + "?text=" + encodeURIComponent(text);
  }
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var k = a.getAttribute("data-link");
    a.href = k === "wa" ? waHref("Halo Shafurza Candle, saya ingin bertanya.") : CONFIG[k];
  });

  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("navLinks");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  var fName = document.getElementById("fName");
  var fTopic = document.getElementById("fTopic");
  var fMsg = document.getElementById("fMsg");
  var send = document.getElementById("waSend");
  function buildMsg() {
    var n = fName.value.trim();
    var t = "Halo Shafurza Candle" + (n ? ", saya " + n : "") + ".\nKeperluan: " + fTopic.value + ".";
    if (fMsg.value.trim()) t += "\n" + fMsg.value.trim();
    return t;
  }
  function refresh() { send.href = waHref(buildMsg()); }
  [fName, fTopic, fMsg].forEach(function (el) { el.addEventListener("input", refresh); el.addEventListener("change", refresh); });
  refresh();
  document.getElementById("waForm").addEventListener("submit", function (e) { e.preventDefault(); });

  document.querySelectorAll("[data-topic]").forEach(function (a) {
    a.addEventListener("click", function () { fTopic.value = a.getAttribute("data-topic"); refresh(); });
  });

  document.querySelectorAll("[data-variant]").forEach(function (a) {
    a.addEventListener("click", function () {
      fTopic.value = "Tanya produk";
      fMsg.value = "Saya tertarik dengan varian " + a.getAttribute("data-variant") + ". Apakah masih tersedia?";
      refresh();
    });
  });

  var toTop = document.getElementById("toTop");
  function onScroll() { toTop.classList.toggle("show", window.scrollY > 600); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
