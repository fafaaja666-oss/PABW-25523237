# Pertemuan 11 — Modul, State, dan Penyimpanan Klien

Halaman profil "Macam-Macam Sepeda" (lanjutan Pertemuan 9) dipecah menjadi lima modul,
keadaannya dikumpulkan di satu objek `state`, dan pilihan terakhir pengguna disimpan di `localStorage`.
Tidak ada fitur baru selain tombol **Atur ulang pilihan**; perilaku halaman sama seperti Pertemuan 9.

## Susunan berkas

| Berkas | Tanggung jawab |
| --- | --- |
| `js/data.js` | Data mentah (`profil`, `daftarProyek`) dan fungsi murni (pemformat, validasi, `buatProyekBaru`). Tidak mengimpor apa pun. |
| `js/state.js` | Satu objek `state`, fungsi pengubah (`pilihKategori`, `tambahProyek`, `aturUlang`, `pulihkan`), dan simpanan (`simpan`, `muat`). |
| `js/dom.js` | Satu-satunya berkas yang menyentuh halaman: pemilih, `render(state)`, pemeriksaan kolom form. |
| `js/events.js` | Memasang seluruh pendengar peristiwa; hanya meneruskan niat pengguna ke `state.js`. |
| `js/app.js` | Perakit: mengimpor modul lain dan menjalankannya. |
| `js/api.js` | Dari Pertemuan 10 (`ambilNotisia`). Tidak diubah, tidak dihitung sebagai salah satu dari lima modul, dan belum dipakai halaman ini. |

Alur satu arah: fungsi pengubah → `state` → `simpan()` → `render(state)` → tampilan.
Dependensi modul tidak memutar: `data` ← `dom` ← `state` ← `events` ← `app`.

## Cara menjalankan

Buka `profil.html` lewat server lokal (misalnya Live Server di VS Code) dengan **satu nomor port tetap**.
Membuka berkas langsung dari folder (`file://`) tidak bisa, karena modul ES butuh server.

## Penyimpanan

- Kunci: `pabw-p11`, isi: `{ "versi": 2, "kategoriAktif": "..." }`.
- Kunjungan pertama: `getItem` mengembalikan `null`, lalu dipakai nilai bawaan `"semua"`.
- Simpanan rusak (bukan JSON), versi tidak cocok, atau kategori yang tidak dikenal: simpanan dibuang,
  nilai bawaan dipakai, halaman tetap terbuka.
- **Sengaja tidak disimpan:** token, kata sandi, dan data pribadi (localStorage tidak terenkripsi);
  isian formulir; serta sepeda tambahan dari formulir (bukan pilihan tampilan).

## Pemeriksaan lewat Console

`state` dan `muat` dibuka ke `window` di `app.js` hanya agar `console.log(state)` dan
`console.log(muat())` dari worksheet bisa dijalankan.

## Deklarasi penggunaan AI

> **Periksa dan sesuaikan bagian ini sebelum dikumpulkan agar sesuai dengan yang benar-benar terjadi.**

- **Dibantu AI (Claude, Anthropic):** pemecahan kode Pertemuan 9 menjadi `data.js`, `state.js`, `dom.js`,
  `events.js`, `app.js`; penulisan fungsi `simpan`/`muat`/`aturUlang` beserta penanganan simpanan rusak;
  tombol atur ulang; pengujian otomatis di Chromium headless; draf pengisian worksheet.
- **Dikerjakan sendiri:** topik, data, isi, dan gaya halaman (HTML/CSS Pertemuan 3–9), serta berkas `js/api.js` dari Pertemuan 10.

## Versi Node.js (pekerjaan rumah sebelum Pertemuan 12)

- `node -v`: _isi setelah Node.js LTS terpasang_
- `npm -v`: _isi setelah Node.js LTS terpasang_
