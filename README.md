# Berita Kini — Portal Berita Terkini

Aplikasi web portal berita statis dan responsif yang dibangun sebagai bagian dari *Frontend Technical Task* untuk **SEAL Internship Batch 1 2027**. Desain antarmuka diimplementasikan berdasarkan *mockup* dan *design system* Figma dengan integrasi data berita secara *real-time*.

🔗 **Live Demo:** https://amostialiansyah.github.io/portal-berita-kini/

---

## Fitur Utama

- **Multi-Sumber & Kategori Berita:** Mengambil data berita terkini dari **CNN Indonesia**, **Antara News**, dan **CNBC Indonesia** melalui REST API dengan mekanisme *primary/backup endpoint*, mencakup kategori *Beranda (Terbaru), Nasional, Internasional, Ekonomi, Olahraga, Teknologi, Hiburan,* dan *Gaya Hidup*.
- **Pencarian & Paginasi Dinamis:** Fitur pencarian artikel secara *real-time* berdasarkan kata kunci dan navigasi halaman (*pagination*) di bagian *Rekomendasi Untuk Anda*.
- **Halaman Detail Berita & Artikel Terkait:** Menampilkan isi ringkasan berita, tautan ke sumber asli, *sidebar* Berita Terpopuler, serta daftar Berita Terkait.
- **Sistem Komentar (Local Storage):** Pengguna dapat menulis dan menyimpan komentar pada setiap artikel secara persisten menggunakan `localStorage` browser.
- **Responsive UI & Navbar Interaktif:** Layout adaptif untuk tampilan desktop maupun mobile menggunakan Bootstrap 5, dilengkapi efek transisi warna *navbar* dan logo saat halaman di-*scroll*.

---

## Teknologi yang Digunakan

- **HTML5 & CSS3** (Custom CSS Variables selaras dengan *Design System* Figma & Google Fonts *Inter*)
- **Bootstrap 5.3** & **Bootstrap Icons**
- **JavaScript (ES6) & jQuery 3.7** (AJAX API fetching, DOM manipulation, & routing parameter URL)
- **Web Storage API (`localStorage`)** untuk penyimpanan komentar lokal

---

## Struktur Proyek

```text
├── assets/
│   ├── css/
│   │   └── style.css          # Kustomisasi tema, tipografi, dan komponen UI
│   ├── img/
│   │   ├── banner-ilustrasi.png
│   │   ├── logo-biru.png
│   │   └── logo-putih.png
│   └── js/
│       ├── api.js             # Konfigurasi endpoint API berita & fallback sumber
│       ├── main.js            # Logika halaman utama (Hero, Populer, Pencarian, Paginasi)
│       └── detail.js          # Logika halaman detail berita & sistem komentar
├── index.html                 # Halaman utama portal berita
├── detail.html                # Halaman detail artikel & komentar
└── README.md