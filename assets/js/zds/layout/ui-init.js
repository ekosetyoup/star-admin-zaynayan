/* ============================================================
   ZDS LAYOUT — UI INIT
   File: js/zds/layout/ui-init.js
   Fungsi: Loading overlay, datepicker, fallback collapse, dan sidebar drawer.
   ============================================================ */

(function () {
  // Hapus loading overlay setelah halaman siap
  window.addEventListener("load", function () {
    document.body.classList.remove("loading");
  });

  // Inisialisasi datepicker navbar
  if (window.jQuery && jQuery.fn.datepicker) {
    jQuery(function ($) {
      $("#navbar-datepicker").datepicker({
        format: "dd MM yyyy",
        autoclose: true,
        todayHighlight: true,
      });
    });
  }

  // Fallback: toggle collapse menu jika hoverable-collapse.js tidak jalan
  document.addEventListener("DOMContentLoaded", function () {
    var collapseLinks = document.querySelectorAll(
      '.sidebar .nav-link[data-bs-toggle="collapse"]',
    );
    collapseLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        // Hanya jalankan jika Bootstrap tidak tersedia
        if (typeof bootstrap === "undefined") {
          e.preventDefault();
          var target = document.querySelector(link.getAttribute("href"));
          if (target) {
            var isOpen = target.classList.contains("show");
            // Tutup semua submenu
            document
              .querySelectorAll(".sidebar .collapse.show")
              .forEach(function (el) {
                el.classList.remove("show");
              });
            if (!isOpen) {
              target.classList.add("show");
              link.setAttribute("aria-expanded", "true");
            } else {
              link.setAttribute("aria-expanded", "false");
            }
          }
        }
      });
    });
  });

  // Sidebar mobile = sidebar yang sama, tampil sebagai laci (drawer) dari kanan
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("mobileSidebarToggle");
    var bar = document.getElementById("sidebar");
    if (!btn || !bar) return;
    var back = document.createElement("div");
    back.className = "zds-backdrop";
    document.body.appendChild(back);
    function set(open) {
      bar.classList.toggle("active", open);
      back.classList.toggle("show", open);
      document.body.classList.toggle("zds-drawer-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.setAttribute("aria-controls", "sidebar");
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      set(!bar.classList.contains("active"));
    });
    back.addEventListener("click", function () {
      set(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") set(false);
    });
  });
})();
