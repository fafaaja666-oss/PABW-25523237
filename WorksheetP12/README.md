# Macam-Macam Sepeda — PABW Pertemuan 12 (Vue + Vite)

Halaman profil dari P11 yang dipindahkan ke proyek Vue + Vite, dipecah menjadi komponen,
lalu dibangun untuk produksi. Perilaku halaman sama dengan P11: filter kategori, tabel,
formulir tambah sepeda dengan validasi, tema gelap, dan pilihan filter yang tersimpan.

- Nama: Zulfa Faiz Mahmasoni
- NIM: 25523237

## Menjalankan

```bash
npm install        # sekali saja, setelah clone
npm run dev        # server pengembangan: http://localhost:5173
npm run build      # hasil produksi ke folder dist/
npm run preview    # menyajikan dist/: http://localhost:4173
```

## Struktur

```
src/
  main.js            createApp + impor 6 CSS (tokens, base, layout, komponen, tema, responsif)
  App.vue            kerangka halaman, onMounted (muat), watch (simpan), tombol atur ulang
  state.js           state reaktif (reactive) + pilihKategori, pulihkan, tambahProyek
  simpanan.js        localStorage: simpan, muat, aturUlang (KUNCI + VERSI)
  data.js            data proyek, validasi, buatProyekBaru (dari P11, isinya tetap)
  api.js             pengambilan data dari P10 (ikut pindah, belum dipakai)
  components/
    KepalaProfil.vue   menerima props profil
    TombolFilter.vue   tombol kategori, @click -> pilihKategori
    DaftarProyek.vue   daftar kartu (v-for + :key), pesan kosong (v-if)
    FormKontak.vue     formulir tambah sepeda, v-model + @submit.prevent
public/
  Foto Sepeda/       gambar sepeda (dilayani apa adanya, jalur "/Foto Sepeda/...")
```

CSS tidak diubah dari P11 dan diimpor lewat `main.js`, bukan lewat `<link>` di `index.html`.

## Hasil build (diukur pada muatan pertama tanpa cache)

| | Sebelum (`npm run dev`) | Sesudah (`npm run preview`) |
|---|---|---|
| Jumlah permintaan | 25 | 7 |
| Kode (JS + CSS + HTML) | ± 1.563 KB | ± 92 KB |
| Gambar | 222 KB | 222 KB |

Berkas hasil build: `index.html` 0,51 kB, CSS 15,62 kB (gzip 3,54 kB), JS 77,99 kB (gzip 30,25 kB).

## Versi alat

| Perintah | Versi |
|---|---|
| `node -v` | v24.22.0 |
| `npm -v` | 11.19.1 |

Kerangka: Vite 8 dan Vue 3. Uji otomatis perilaku halaman (36 pemeriksaan, `npm run dev` dan
`npm run preview`) dijalankan di Chromium headless dengan Node v22.22.2 dan npm 10.9.7; Vite
menuntut Node 20.19+ atau 22.12+, jadi kedua versi memenuhi syarat.

## Deklarasi penggunaan AI

Pemindahan dan pemecahan komponen dibantu Claude (Anthropic). Bagian yang dibantu AI:
penulisan komponen `KepalaProfil`, `TombolFilter`, `DaftarProyek`, `FormKontak`, perubahan
`state.js` menjadi reaktif, pemisahan `simpanan.js`, dan pengujian otomatis perilaku halaman.
CSS, `data.js`, dan `api.js` berasal dari P11/P10 dan tidak diubah. Seluruh hasil sudah saya
jalankan dan periksa sendiri sebelum dikumpulkan.
