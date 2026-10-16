// ===================================================================
// Worksheet P11 — events.js: pemasangan SEMUA pendengar peristiwa.
// Pendengar hanya meneruskan niat pengguna ke fungsi pengubah di state.js;
// tidak ada yang mengubah state langsung di sini.
// ===================================================================
import { pilihKategori, tambahProyek, aturUlang } from "./state.js";
import {
  barisFilter,
  form,
  tombolAturUlang,
  cariKolom,
  periksaKolom,
  periksaSemuaKolom,
  semuaSah,
  bacaIsianForm,
  tahanTombolKirim,
  kosongkanStatus,
  selesaiTambah,
} from "./dom.js";

export function pasangPendengar() {
  // SATU pendengar di induk untuk semua tombol filter (delegasi)
  barisFilter.addEventListener("click", (event) => {
    const tombol = event.target.closest("button");
    if (!tombol) return;                          // klik di luar tombol, abaikan
    pilihKategori(tombol.dataset.kategori);       // satu tindakan -> satu fungsi pengubah
  });

  tombolAturUlang.addEventListener("click", aturUlang);

  // Validasi saat mengetik / memilih: satu pendengar di form (delegasi)
  form.addEventListener("input", (event) => {
    const item = cariKolom(event.target);
    if (!item) return;
    kosongkanStatus();
    periksaKolom(item);
    tahanTombolKirim(!semuaSah());                // tombol menunggu sampai seluruh kolom layak
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();                       // baris pertama: halaman tidak dimuat ulang

    const { sah, pertamaGalat } = periksaSemuaKolom();
    tahanTombolKirim(!sah);

    if (!sah) {
      kosongkanStatus();
      pertamaGalat.kolom.focus();                 // arahkan pengguna ke kolom yang perlu diperbaiki
      return;
    }

    const proyekBaru = tambahProyek(bacaIsianForm());
    selesaiTambah(proyekBaru.judul);
  });
}
