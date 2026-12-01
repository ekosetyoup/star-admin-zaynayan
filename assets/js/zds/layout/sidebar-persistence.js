/* ============================================================
   ZDS LAYOUT — SIDEBAR PERSISTENCE
   File: js/zds/layout/sidebar-persistence.js
   Fungsi: Simpan/pulihkan status sidebar menggunakan localStorage.
   ============================================================ */

(function () {
  "use strict";

  function initSidebarPersistence() {
    // Class ada di <body>, bukan di #sidebar
    var body = document.body;
    var toggleBtn =
      document.querySelector(
        '.navbar-brand-wrapper [data-bs-toggle="minimize"]',
      ) || document.querySelector('[data-bs-toggle="minimize"]');

    if (!toggleBtn) {
      console.warn("[SidebarPersist] Tombol toggle tidak ditemukan");
      return;
    }

    // 1. RESTORE: terapkan class ke <body> saat halaman dimuat
    var saved = localStorage.getItem("sidebar-collapsed");
    console.log("[SidebarPersist] Nilai tersimpan:", saved);
    if (
      saved === "true" &&
      !document.documentElement.classList.contains("is-mobile-view")
    ) {
      body.classList.add("sidebar-icon-only");
      console.log(
        "[SidebarPersist] Class sidebar-icon-only DITERAPKAN ke <body>",
      );
    }

    // 2. SAVE: simpan state setiap kali class di <body> berubah
    if (window.MutationObserver) {
      var observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (m) {
          if (m.attributeName === "class") {
            var isCollapsed = body.classList.contains("sidebar-icon-only");
            var current = localStorage.getItem("sidebar-collapsed");
            var newVal = isCollapsed ? "true" : "false";
            if (current !== newVal) {
              localStorage.setItem("sidebar-collapsed", newVal);
              console.log("[SidebarPersist] Disimpan:", newVal);
            }
          }
        });
      });
      observer.observe(body, { attributes: true, attributeFilter: ["class"] });
      console.log("[SidebarPersist] MutationObserver terpasang di <body>");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSidebarPersistence);
  } else {
    initSidebarPersistence();
  }
})();
