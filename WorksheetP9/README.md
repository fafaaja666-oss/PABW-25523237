# Worksheet PABW — Pertemuan 9 (DOM, Event, dan Interaktivitas)

**Nama:** Zulfa Faiz Mahmasoni · **NIM:** 25523237 · **Kelas:** B · **Topik:** Macam-Macam Sepeda

## Isi folder
- `profil.html` — wadah kosong `#daftar`, baris filter `#filter`, `#pesan-kosong`, form dengan pesan galat per kolom
- `js/app.js` — data (`profil`, `daftarProyek` + field `kategori`) dan fungsi murni; tidak menyentuh halaman
- `js/dom.js` — satu-satunya berkas yang menyentuh halaman: pemilih, render, filter, validasi form
- `*.css` — dari Pertemuan 5–8, ditambah gaya `.aktif`, `.filter`, dan pesan galat di `komponen.css`
- `screenshots/` — bukti tampilan dan kasus sulit

Buka lewat server lokal (mis. `python3 -m http.server 8000`), bukan klik dua kali.

## Deklarasi penggunaan AI
- **Dibantu AI (Claude, Anthropic):** penulisan `js/dom.js`, penambahan field `kategori`, `export`, dan fungsi validasi di `js/app.js`, penyesuaian `profil.html` dan `komponen.css`, serta pengisian draf worksheet.
- **Saya kerjakan sendiri:** topik dan isi halaman, kerangka `profil.html`, seluruh CSS, dan data dasar `app.js` dari Pertemuan 3–8; saya memeriksa hasilnya di peramban dan menjelaskan kodenya.

> Catatan untuk diperiksa ulang oleh pemilik: sesuaikan pembagian di atas dengan kenyataan pengerjaan Anda.
