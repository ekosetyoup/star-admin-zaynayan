/* ============================================================
   ZDS AUTH — GLOBAL LOGOUT HANDLER
   File: js/zds/auth/logout.js
   Fungsi: Logout Supabase dan redirect ke halaman login.
   ============================================================ */

(function (window, document) {
  "use strict";

  document.addEventListener("click", async function (event) {
    var button = event.target.closest("#zds-logout-button");

    if (!button) return;

    event.preventDefault();

    if (!window.ZDSAuth) {
      alert("Sistem autentikasi belum tersedia.");
      return;
    }

    // Cegah klik berulang
    if (button.dataset.processing === "true") return;

    button.dataset.processing = "true";

    var originalText = button.innerHTML;
    button.innerHTML = "Memproses keluar...";

    try {
      var result = await window.ZDSAuth.signOut();

      if (result.error) {
        throw result.error;
      }

      // Arahkan kembali ke halaman Login
      window.location.replace("/p/login.html");
    } catch (error) {
      console.error("[ZDS Logout] Gagal keluar:", error);

      alert("Gagal keluar dari portal. Silakan coba kembali.");

      button.dataset.processing = "false";
      button.innerHTML = originalText;
    }
  });
})(window, document);
