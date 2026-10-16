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

## Pertemuan 9 — DOM, Event, dan Validasi Form

Topik halaman saya: Macam-Macam Sepeda, dengan halaman yang disusun dan diubah lewat DOM serta bereaksi terhadap aksi pengguna.

* Judul halaman: Macam-Macam Sepeda
* Deskripsi: Kartu sepeda, tabel kegunaan, dan ringkasan jumlah sepeda digambar dari data oleh JavaScript, lalu dapat disaring dan ditambah lewat formulir
* Cara menjalankan: lewat server lokal (Live Server atau `python3 -m http.server 8000`), bukan klik dua kali
* Pembagian berkas: `js/app.js` berisi data dan fungsi murni (tidak menyentuh halaman), sedangkan `js/dom.js` adalah satu-satunya berkas yang menyentuh halaman; `profil.html` memuat keduanya sebagai `<script type="module">`
* Data: `daftarProyek` mendapat kolom baru `kategori` (`offroad`, `aspal`, `freestyle`), dan `buatProyekBaru` mengubah isian formulir menjadi satu objek sepeda
* Pemilih elemen yang aman: `ambilElemen` melempar galat berpesan jelas bila id atau class tidak ditemukan di `profil.html`
* Menyusun elemen: `buatElemen`, `buatKartu`, dan `buatBarisTabel` memakai `createElement` dan `textContent`, bukan `innerHTML`
* Render dari data: satu fungsi `render` yang mengosongkan wadah lebih dulu, memeriksa keadaan kosong, lalu menggambar kartu sekali lewat `DocumentFragment`
* Filter kategori: satu pendengar klik di induk tombol (event delegation) dengan `closest("button")`, serta `aria-pressed` dan kelas `aktif` pada tombol terpilih
* Keadaan kosong: pesan "Tidak ada proyek pada kategori itu." tampil bila hasil saringan kosong
* Formulir: `submit` memakai `preventDefault`; validasi per kolom lewat `validasiNama`, `validasiJenis`, dan `validasiKegunaan`, dengan pesan galat di bawah kolom, `aria-invalid`, dan tombol kirim yang menunggu seluruh kolom sah
* Penambahan data: sepeda baru masuk ke salinan data (`[...daftarProyek]`) tanpa mengubah data asli di `app.js`, lalu halaman disegarkan lewat `segarkan()`
* Berkas pendukung: profil.html, js/app.js, js/dom.js, tokens.css, base.css, layout.css, komponen.css, tema.css, responsif.css, mtb.png, roadbike.png, bmx.png, fixie.png
* Bukti pengujian: tangkapan layar di folder `screenshots/`: tampilan awal 1.280 px, lebar 360 px, filter offroad, filter freestyle, keadaan kosong, validasi galat, tambah berhasil, tema gelap, serta dua kasus lembar E (`e1-kartu-berlipat`, `e2-pemilih-null`)

### Catatan penggunaan AI

AI digunakan sebagai alat bantu ketika terdapat kode yang mengalami error serta membantu merapikan README ini.

## Pertemuan 10 — JavaScript Asinkron: fetch, Promise, dan JSON

Topik halaman saya: Macam-Macam Sepeda, dengan seksi baru "Notisia Terbaru" yang datanya diambil lewat `fetch`.

* Judul halaman: Macam-Macam Sepeda
* Deskripsi: Halaman P9 ditambah satu seksi berita sepeda yang diambil dari berkas `notisia.json` memakai `fetch`, lalu digambar sebagai kartu lengkap dengan keadaan memuat, berhasil, gagal, dan kosong
* Cara menjalankan: lewat server lokal (Live Server atau `python3 -m http.server 8000`), bukan klik dua kali, karena `fetch` dan modul ES tidak bekerja lewat `file://`
* Sumber data: `notisia.json`, larik berisi empat notisia (satu per jenis sepeda) dengan kunci `id`, `title`, dan `body`
* Lapisan data: `js/api.js` menetapkan alamat satu kali (`ALAMAT`), memanggil `fetch`, memeriksa `respons.ok` sebelum `respons.json()` dibaca, dan mengekspor fungsi `ambilNotisia`
* Pembacaan JSON: `respons.json()` untuk membaca balasan, serta `JSON.parse(JSON.stringify(data))` sebagai uji bolak-balik teks dan nilai
* Penanganan galat: satu `try/catch` di `ambilNotisia` yang mencatat dan melempar ulang galat, ditambah `try/catch` kedua di `tampilkanNotisia` (`js/dom.js`) yang menampilkan pesan galat di halaman, bukan hanya di Console
* Lapisan tampilan: `gambar(daftar)` mengosongkan wadah, menggambar kartu dengan `textContent`, dan menampilkan "Belum ada notisia." bila larik kosong
* Empat keadaan antarmuka: `Memuat...`, empat kartu notisia, `Gagal memuat data: <pesan galat>` (kotak merah), dan `Belum ada notisia.`
* Batas lapisan: kata `fetch` hanya ada di `js/api.js`; `js/app.js` tidak diubah, dan pemanggil `ambilNotisia` adalah `js/dom.js`
* Tiga kasus sulit yang dicoba: status 404 tanpa pemeriksaan `respons.ok`, `await` di dalam fungsi biasa (`Unexpected reserved word`), dan badan balasan yang bukan JSON (`Unexpected token '<'`)
* Berkas pendukung: profil.html, notisia.json, js/api.js, js/app.js, js/dom.js, tokens.css, base.css, layout.css, komponen.css, tema.css, responsif.css, mtb.png, roadbike.png, bmx.png, fixie.png

## Pertemuan 11 — Modul, State, dan Penyimpanan Data

Pada pertemuan ini, halaman Macam-Macam Sepeda diperbaiki dengan membagi kode JavaScript menjadi beberapa file agar lebih mudah dibaca dan dikelola. Selain itu, state digunakan untuk menyimpan kondisi halaman, sedangkan `localStorage` digunakan untuk mengingat pilihan kategori pengguna.

* `js/data.js`: Menyimpan data sepeda dan fungsi untuk mengolah data.
* `js/state.js`: Mengatur state aplikasi serta menyimpan dan membaca pilihan pengguna.
* `js/dom.js`: Mengatur tampilan halaman berdasarkan state yang digunakan.
* `js/events.js`: Mengatur interaksi pengguna, seperti ketika tombol filter ditekan.
* `js/app.js`: Menghubungkan semua modul agar aplikasi dapat berjalan.
* Impor modul: Menggunakan `import` dan `export` dengan jalur file yang sesuai.
* Pengelolaan state: Kondisi halaman disimpan dalam satu objek `state` agar lebih mudah dikelola.
* Tampilan halaman: Fungsi `render(state)` digunakan untuk menampilkan halaman sesuai kondisi aplikasi.
* Penyimpanan pilihan: Kategori yang dipilih pengguna disimpan menggunakan `localStorage` dengan kunci `pabw-p11`.
* Penanganan data: Jika data simpanan rusak atau versinya tidak sesuai, aplikasi kembali menggunakan nilai bawaan agar halaman tetap berjalan.
* Tombol atur ulang: Digunakan untuk menghapus pilihan yang tersimpan dan mengembalikan halaman ke kondisi awal.
* Hasil pengujian: Filter dan formulir tetap berjalan, serta aplikasi dapat menangani data simpanan yang rusak tanpa berhenti.
* Berkas pendukung: `profil.html`, `js/data.js`, `js/state.js`, `js/dom.js`, `js/events.js`, `js/app.js`, berkas CSS, dan gambar sepeda.

### Catatan penggunaan AI

AI digunakan sebagai alat bantu untuk memahami struktur modul JavaScript, memperbaiki kode yang mengalami error, dan membantu pengujian. Hasil pekerjaan diperiksa kembali agar setiap modul dan fitur dapat berjalan sesuai kebutuhan.

## Pertemuan 12 — Persiapan Lingkungan Node.js

Pada pertemuan ini, dilakukan persiapan lingkungan pengembangan JavaScript dengan memasang Node.js versi LTS. Setelah instalasi selesai, versi Node.js dan npm diperiksa melalui terminal untuk memastikan keduanya dapat digunakan.

* Instalasi: Memasang Node.js versi LTS pada laptop.
* Pemeriksaan Node.js: Menggunakan perintah `node -v` untuk melihat versi Node.js yang terpasang.
* Pemeriksaan npm: Menggunakan perintah `npm -v` untuk melihat versi npm yang tersedia.
* Hasil pemeriksaan Node.js: `v24.22.0`.
* Hasil pemeriksaan npm: `11.19.1`.
* Hasil akhir: Node.js dan npm berhasil dikenali melalui terminal dan siap digunakan untuk kebutuhan pengembangan JavaScript selanjutnya.

### Catatan penggunaan AI

AI digunakan sebagai alat bantu untuk memahami langkah instalasi Node.js dan penggunaan perintah pada terminal. Proses instalasi dan pemeriksaan versi dilakukan langsung pada laptop.
