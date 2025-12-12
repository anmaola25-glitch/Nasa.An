# NASA • Natural Nusantara — Toko Online (Static)

Template website statis untuk toko online produk NASA (Natural Nusantara). Siap untuk di-deploy di GitHub Pages.

Fitur tambahan:
- Halaman Login (demo): login.html (credential demo: username: admin, password: password123)
- Halaman Admin: admin.html — memantau transaksi yang tersimpan di localStorage
- Transaksi dibuat ketika user mengirim form Contact (disimpan di localStorage key: `nasa_transactions`)
- Semua file dipisah: css/, js/, assets/

Catatan keamanan:
- Autentikasi saat ini hanya demo (client-side, tidak aman). Untuk produksi:
  - Implementasikan backend (API) untuk menyimpan transaksi ke database.
  - Implementasikan autentikasi yang aman (JWT/session server-side) dan enkripsi.
  - Jangan menyimpan kredensial di kode sumber.

Cara deploy:
1. Pastikan semua file di repo: index.html, login.html, admin.html, css/style.css, js/*.js, assets/*
2. Push ke GitHub dan aktifkan GitHub Pages (branch main, root).
3. Akses situs: https://<username>.github.io/<repo>/
4. Untuk login admin (demo): buka /login.html dan masuk dengan username: `admin` password: `password123`

Jika Anda mau, saya bisa bantu:
- Integrasi backend sederhana (Firebase / Netlify Functions / Supabase) untuk menyimpan transaksi dan autentikasi.
- Mengubah UI Admin ke tabel paginasi atau export CSV.