# PABW — Zulfa Faiz Mahmasoni — 25523237

Repo ini memuat pekerjaan mata kuliah Pengembangan Aplikasi Berbasis Web, satu folder untuk setiap pertemuan.

## Pertemuan 3 — Halaman profil saya

Topik halaman saya: Macam-Macam Sepeda.

* Judul halaman: Macam-Macam Sepeda
* Deskripsi: Menampilkan beberapa jenis sepeda beserta foto, ciri-ciri, dan kegunaannya
* Tautan navigasi: Jenis Sepeda, Form Sepeda, Tentang
* Dua bagian utama: Jenis-Jenis Sepeda, Form Informasi Sepeda
* Kolom tabel: foto, jenis sepeda, ciri-ciri, kegunaan
* Kolom form: nama sepeda, jenis sepeda, kegunaan
* Gambar: mtb.png, roadbike.png, bmx.png, fixie.png

### Catatan penggunaan AI

AI digunakan sebagai alat bantu disaat ada kode HTML merah/error saja dan struktur halaman pada tugas ini.

## Pertemuan 4 — Styling CSS pada Halaman Profil

Topik halaman saya: Macam-Macam Sepeda dengan penerapan CSS eksternal.

* Judul halaman: Macam-Macam Sepeda
* Deskripsi: Menampilkan beberapa jenis sepeda beserta foto, ciri-ciri, dan kegunaannya dengan tampilan CSS eksternal
* Tautan navigasi: Jenis Sepeda, Form Sepeda, Tentang
* Dua bagian utama: Jenis-Jenis Sepeda, Form Informasi Sepeda
* Kolom tabel: foto, jenis sepeda, ciri-ciri, kegunaan
* Kolom form: nama sepeda, jenis sepeda, kegunaan
* Berkas pendukung: style.css, mtb.png, roadbike.png, bmx.png, fixie.png

### Catatan penggunaan AI

AI digunakan sebagai alat bantu dalam membuat dan memperbaiki struktur CSS serta ketika terdapat kode yang mengalami error.

## Pertemuan 5 — Layout Modern: Flexbox dan Grid

Topik halaman saya: Macam-Macam Sepeda dengan penerapan Flexbox dan Grid.

* Judul halaman: Macam-Macam Sepeda
* Deskripsi: Mengatur susunan halaman agar lebih rapi dan responsif menggunakan Flexbox dan Grid
* Tautan navigasi: Jenis Sepeda, Form Sepeda, Tentang
* Dua bagian utama: Jenis-Jenis Sepeda, Form Informasi Sepeda
* Layout halaman: Grid tiga baris untuk navbar, isi halaman, dan footer
* Layout isi: Grid dua kolom untuk menu samping dan konten utama
* Galeri kartu: Grid dengan `auto-fit` dan `minmax()`
* Kaki kartu: Flexbox untuk menyusun label dan tautan secara horizontal
* Menu samping: Flexbox dengan arah kolom
* Responsif: Layout berubah menjadi satu kolom pada layar sempit
* Berkas pendukung: tokens.css, base.css, layout.css, komponen.css, tema.css, mtb.png, roadbike.png, bmx.png, fixie.png

### Catatan penggunaan AI

AI digunakan sebagai alat bantu dalam membuat dan memperbaiki struktur CSS serta ketika terdapat kode yang mengalami error.

## Pertemuan 6 — Layout Responsif Mobile-First

Topik halaman saya: Macam-Macam Sepeda dengan penerapan layout responsif menggunakan pendekatan Mobile-First.

* Judul halaman: Macam-Macam Sepeda
* Deskripsi: Mengatur tampilan halaman agar dapat menyesuaikan ukuran layar mulai dari ponsel, tablet, hingga desktop
* Tautan navigasi: Daftar Sepeda, Kegunaan, Tambah Sepeda
* Bagian utama: Jenis Sepeda, Daftar Sepeda, Kegunaan Sepeda, Form Tambah Jenis Sepeda
* Layout dasar: Satu kolom untuk layar sempit menggunakan pendekatan Mobile-First
* Navbar: Menyesuaikan susunan judul, menu navigasi, dan tombol tema pada layar sempit
* Hero: Berubah menjadi satu kolom pada layar kecil dan kembali menjadi dua kolom pada layar desktop
* Galeri: Satu kolom pada layar kecil, dua kolom mulai `48rem`, dan tiga kolom mulai `60rem`
* Menu samping: Berubah menjadi menu horizontal pada layar kecil dan kembali menjadi kolom pada layar desktop
* Gambar: Menggunakan `max-width: 100%` agar tidak keluar dari batas layar
* Tabel: Menggunakan pembungkus dengan `overflow-x: auto` agar dapat digulir secara horizontal tanpa menyebabkan halaman ikut bergeser
* Responsif: Diuji pada lebar layar 360 px, 768 px, dan 1.280 px
* Berkas pendukung: tokens.css, base.css, layout.css, komponen.css, tema.css, responsif.css, mtb.png, roadbike.png, bmx.png, fixie.png
* Bukti pengujian: screenshot lebar 360 px, 768 px, dan 1.280 px

### Catatan penggunaan AI

AI digunakan sebagai alat bantu dalam membuat dan memperbaiki struktur CSS responsif serta ketika terdapat kode yang mengalami error.

## Pertemuan 8 — JavaScript Modern ES6+, Struktur Data, dan Array Methods

Topik halaman saya: Macam-Macam Sepeda, dengan isi halaman yang dibuat dari data JavaScript.

* Judul halaman: Macam-Macam Sepeda
* Deskripsi: Isi halaman (identitas, daftar sepeda, tabel kegunaan) tidak lagi ditulis tangan di HTML, melainkan dibuat dari data di `js/app.js`
* Cara menjalankan: dibuka lewat server lokal (Live Server atau `python3 -m http.server 8000`), bukan klik dua kali, karena memakai `<script type="module">`
* Penghubung skrip: satu baris `<script type="module" src="js/app.js"></script>` sebelum `</body>` pada `profil.html`
* Data: objek `profil` (nama, NIM, peran, topik, keahlian, jumlah proyek) dan array of object `daftarProyek` (empat jenis sepeda)
* Deklarasi: `const` untuk data yang tidak ditunjuk ulang dan `let` untuk penghitung `jumlahDicatat` yang berubah
* Template literal: menyusun kalimat perkenalan, kartu sepeda, dan baris tabel
* Operator aman: `profil.alamat?.kota ?? "belum diisi"` agar tidak galat saat data belum ada
* Fungsi murni: `buatPerkenalan`, `formatKeahlian`, `buatKartuSepeda`, dan `buatBarisTabel`
* Array methods: `map` (kartu, baris tabel, daftar judul), `filter` (sepeda yang sudah selesai), dan `find` (satu sepeda berdasarkan id)
* Salinan data: `{ ...profil }` dan `[...daftarProyek].sort()` agar data asli tidak berubah
* Penanganan galat: fungsi `ambilElemen` mencetak `console.error` bila selektor tidak menemukan elemen
* Berkas pendukung: profil.html, js/app.js, tokens.css, base.css, layout.css, komponen.css, tema.css, responsif.css, mtb.png, roadbike.png, bmx.png, fixie.png
* Bukti pengujian: tiga tangkapan layar Console (saat galat, setelah diperbaiki, dan data tampil sebagai tabel) di folder `screenshots/`

### Catatan penggunaan AI

AI digunakan sebagai alat bantu untuk menemukan penyebab Console kosong (baris `<script>` belum ada di `profil.html`), serta membantu merapikan README ini. 
