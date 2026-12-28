# Website Informasi Kelas 7C MASEMBA

## Struktur
- `index.html` — beranda publik
- `pages/tentang.html` — profil kelas
- `pages/layanan.html` — akses layanan
- `pages/media.html` — media sosial
- `pages/kontak.html` — kontak
- `admin/login.html` — login admin
- `admin/dashboard.html` — dashboard admin
- `css/style.css` — seluruh desain dan animasi
- `js/app.js` — fungsi website publik
- `js/admin.js` — fungsi admin
- `data/site.json` — data awal website
- `data/admin-config.json` — konfigurasi demo login

## Menjalankan
Ekstrak ZIP lalu jalankan dengan Live Server / server web lokal. Karena browser membatasi `fetch()` dari `file://`, jangan membuka `index.html` langsung jika data JSON perlu dibaca. Gunakan server lokal atau hosting statis.

## Login demo
Email: `admincentral@cssupport.my.id`
Password: `masemba7c`

## Catatan penting keamanan
Dashboard ini adalah prototipe HTML/JS tanpa backend. Login dan perubahan data tersimpan di `localStorage` browser, sehingga bukan autentikasi aman dan perubahan tidak otomatis tersinkron ke semua pengunjung. Untuk admin sungguhan yang dapat mengubah website secara online, diperlukan backend/database dan autentikasi server-side.
