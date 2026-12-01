/* ============================================================
   ZDS AUTH — GLOBAL AUTHENTICATION GUARD
   File: js/zds/auth/guard.js
   Fungsi: Validasi sesi, verifikasi user, redirect, dan buka portal.
   ============================================================ */

(function (window, document) {
  "use strict";

  var LOGIN_PATH = "/p/login.html";

  // Normalisasi URL halaman
  var currentPath =
    window.location.pathname.replace(/\/+$/, "").toLowerCase() || "/";

  // Halaman Login dikecualikan dari Global Guard
  // Pemeriksaan sesi pada halaman Login ditangani
  // oleh kode Login yang sudah kita buat.
  if (currentPath === LOGIN_PATH) {
    document.documentElement.classList.remove("zds-auth-pending");
    return;
  }

  var redirected = false;

  // Arahkan pengguna yang tidak memiliki sesi ke Login
  function redirectToLogin() {
    if (redirected) return;

    redirected = true;
    window.location.replace(LOGIN_PATH);
  }

  // Tampilkan halaman setelah autentikasi berhasil
  function unlockPortal() {
    document.documentElement.classList.remove("zds-auth-pending");
    document.documentElement.classList.add("zds-auth-ready");
  }

  // Pastikan Supabase Auth tersedia
  if (
    !window.ZDSAuth ||
    typeof window.ZDSAuth.getSession !== "function" ||
    typeof window.ZDSAuth.getUser !== "function" ||
    typeof window.ZDSAuth.onAuthStateChange !== "function"
  ) {
    console.error("[ZDS Guard] Supabase Auth tidak tersedia.");
    redirectToLogin();
    return;
  }

  // Pantau perubahan status autentikasi
  window.ZDSAuth.onAuthStateChange(function (event, session) {
    // Jika pengguna logout, kembali ke halaman Login
    if (event === "SIGNED_OUT") {
      redirectToLogin();
    }
  });

  // Periksa sesi yang tersimpan
  window.ZDSAuth.getSession()
    .then(function (result) {
      if (result.error) {
        throw result.error;
      }

      var session = result.data && result.data.session;

      // Tidak ada sesi aktif
      if (!session) {
        redirectToLogin();
        return null;
      }

      // Verifikasi pengguna melalui Supabase Auth
      return window.ZDSAuth.getUser();
    })
    .then(function (result) {
      // Proses dihentikan karena tidak ada sesi
      if (!result) return;

      if (result.error || !result.data || !result.data.user) {
        redirectToLogin();
        return;
      }

      // Pengguna terverifikasi, buka portal
      unlockPortal();

      console.log("[ZDS Guard] Autentikasi berhasil.");
    })
    .catch(function (error) {
      console.error("[ZDS Guard] Pemeriksaan gagal:", error);

      // Gagal memverifikasi berarti akses ditolak
      redirectToLogin();
    });
})(window, document);
