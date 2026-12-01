/* ============================================================
   ZDS CORE — GLOBAL CLIENT & AUTH MANAGER
   File: js/zds/core/supabase-client.js
   Fungsi: Inisialisasi satu Supabase client global dan facade ZDSAuth.
   ============================================================ */

(function (window) {
  "use strict";

  // Cegah inisialisasi ganda
  if (window.zdsSupabase && window.ZDSAuth) {
    return;
  }

  // Konfigurasi proyek Supabase
  var SUPABASE_URL = "https://pkxkwcttznowjknwknox.supabase.co";

  // Publishable key — aman digunakan pada frontend
  var SUPABASE_KEY = "sb_publishable_buUNj1hCKTxiHXtwJCnVvg_ariPk_Vo";

  // Pastikan SDK berhasil dimuat
  if (!window.supabase || !window.supabase.createClient) {
    console.error("[ZDS Auth] Supabase SDK gagal dimuat.");
    return;
  }

  // Buat satu client global
  var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  });

  // Simpan client secara global
  window.zdsSupabase = client;

  // Pengelola autentikasi global
  window.ZDSAuth = {
    // Ambil sesi login saat ini
    getSession: function () {
      return client.auth.getSession();
    },

    // Ambil informasi pengguna yang sedang login
    getUser: function () {
      return client.auth.getUser();
    },

    // Login menggunakan email dan password
    signIn: function (email, password) {
      return client.auth.signInWithPassword({
        email: email,
        password: password,
      });
    },

    // Logout dari Supabase
    signOut: function () {
      return client.auth.signOut();
    },

    // Dengarkan perubahan status autentikasi
    onAuthStateChange: function (callback) {
      return client.auth.onAuthStateChange(callback);
    },
  };

  console.log("[ZDS Auth] Supabase client berhasil diinisialisasi.");
})(window);
