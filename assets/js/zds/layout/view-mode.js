/* ============================================================
   ZDS LAYOUT — VIEW MODE
   File: js/zds/layout/view-mode.js
   Fungsi: Deteksi desktop/mobile dari parameter Blogger ?m=1
   ============================================================ */

(function () {
  // Deteksi parameter ?m=1 (mobile) dari Blogger
  var hasMobileParam = window.location.search.indexOf("m=1") > -1;
  var htmlEl = document.documentElement;

  if (hasMobileParam) {
    htmlEl.classList.add("is-mobile-view");
    console.log("[ViewMode] MOBILE (?m=1 terdeteksi)");
  } else {
    htmlEl.classList.add("is-desktop-view");
    console.log("[ViewMode] DESKTOP (tanpa parameter)");
  }
})();
