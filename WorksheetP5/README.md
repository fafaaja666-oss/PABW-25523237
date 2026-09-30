# Worksheet P5 — Layout Modern: Flexbox dan Grid

Pengembangan Aplikasi Berbasis Web · SIF302 · Semester Gasal 2026/2027
Zulfa Faiz Mahmasoni · 25523237 · Kelas B

Lanjutan dari Pertemuan 4: halaman "Macam-Macam Sepeda" yang sama, kelima berkas CSS yang sama,
hanya cara menyusun posisinya yang diganti ke grid dan flex.

## Lembar A — Sketsa kerangka

```
┌──────────────────────────────────────────────────────────┐
│ BARIS 1  (auto)   .navbar  → flex                        │
│  [ judul + subjudul ]        [ menu ]        [ tema ]    │
├───────────────┬──────────────────────────────────────────┤
│ BARIS 2 (1fr) │  .isi  → grid  16rem | 1fr               │
│               │                                          │
│  .sisi        │  .utama   hero · galeri · tabel          │
│  (area sisi,  │  ────────────────────────────────────    │
│   2 baris)    │  .bawah   form tambah sepeda             │
├───────────────┴──────────────────────────────────────────┤
│ BARIS 3  (auto)   .footer  → flex                        │
└──────────────────────────────────────────────────────────┘
grid-template-areas pada .isi:  "sisi utama"
                                "sisi bawah"
```

| Bagian halaman | Nilai yang dipakai |
| --- | --- |
| Baris pertama | `auto` |
| Baris kedua | `1fr` |
| Baris ketiga | `auto` |
| Kolom isi | `16rem 1fr` |

| Komponen | Arah | Sumbu utama | Sumbu silang |
| --- | --- | --- | --- |
| Navbar | baris | horizontal | vertikal |
| Kaki kartu (label + tautan) | baris | horizontal | vertikal |
| Menu samping | kolom | vertikal | horizontal |

| Bagian | Pilihan | Alasan |
| --- | --- | --- |
| Kepala halaman | flex | logo, judul, dan menu berderet satu arah |
| Isi dua kolom | grid | sidebar dan konten adalah petak dua kolom dengan area bernama |
| Galeri kartu | grid | `repeat(auto-fit, minmax(16rem, 1fr))` mengatur jumlah kolom |
| Isi di dalam satu kartu | flex | kaki kartu sejajar satu baris |

## Pembagian berkas

| Berkas | Isi |
| --- | --- |
| `tokens.css` | tidak berubah dari P4 |
| `base.css` | tidak berubah, kecuali padding `body` dipindah ke `.page` agar `min-height: 100dvh` tidak menambah gulir |
| `layout.css` | `.page` (grid 3 baris), `.navbar` (flex), `.isi` (grid + area), hero, form, footer |
| `komponen.css` | `.galeri` (grid auto-fit), `.kartu`, `.kartu__kaki` (flex), form, tabel, gambar |
| `tema.css` | hanya warna, bayangan, hiasan, tema gelap. Semua properti posisi dipindah ke dua berkas di atas |

## Catatan keputusan

- Jarak memakai `gap`. Tidak ada kata `margin` di `layout.css` dan `komponen.css`, tidak ada `float`, tidak ada `!important`.
- Satu media query `max-width: 48rem` di `layout.css` untuk layar sempit: `.isi` jadi satu kolom, menu samping berderet ke samping, hero jadi satu kolom. Galeri tidak memakainya.
- `grid-column: span 2` pada `.hero-stats` dikembalikan ke `auto` di layar sempit, karena `span 2` pada grid satu kolom akan membuat jalur tambahan dan memicu luberan.
- Tiga kasus Lembar E: `min-width: 0` pada `.utama` dan `.kartu__isi`, `overflow-wrap: anywhere` pada judul kartu, `overflow-x: auto` pada `.tabel-wrapper`.

## Hasil uji (Chromium, lebar 360, 768, 800, 1024, 1280 px)

| Uji | Hasil |
| --- | --- |
| Kerangka halaman | tiga baris |
| Luberan horizontal | tidak ada di semua lebar |
| Galeri | 1 kolom (360) → 2 kolom (768) → 3 kolom (1280), tanpa media query |
| Judul navbar dipanjangkan | tetap satu baris di 1 280 px |
| Judul kartu dan isi dipanjangkan | tidak meluber di 360 dan 1 280 px |
| Tombol tema gelap | bekerja |
