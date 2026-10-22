// ===================================================================
// Worksheet P12 — state.js: SATU objek keadaan yang REAKTIF.
// Beda dari P11: tidak ada gambar-ulang manual. Fungsi pengubah hanya mengubah
// state; Vue yang menggambar ulang bagian yang berubah.
// ===================================================================
import { reactive } from "vue";
import { daftarProyek, buatProyekBaru } from "./data.js";

export const KATEGORI_BAWAAN = "semua";
const KATEGORI_SAH = [KATEGORI_BAWAAN, ...new Set(daftarProyek.map((p) => p.kategori))];

// ---------- satu sumber kebenaran ----------
export const state = reactive({
  daftarProyek: [...daftarProyek],     // salinan: data.js tidak ikut berubah
  kategoriAktif: KATEGORI_BAWAAN,
});

// ---------- fungsi pengubah: satu pintu masuk setiap perubahan ----------
export function pilihKategori(nilai) {
  if (!KATEGORI_SAH.includes(nilai)) return;   // nilai asing tidak boleh masuk state
  state.kategoriAktif = nilai;                 // tanpa gambar-ulang manual
}

// Dipanggil sekali dari onMounted dengan hasil muat(); null -> nilai bawaan.
export function pulihkan(tersimpan) {
  const pilihan = tersimpan?.kategoriAktif ?? KATEGORI_BAWAAN;
  state.kategoriAktif = KATEGORI_SAH.includes(pilihan) ? pilihan : KATEGORI_BAWAAN;
}

export function tambahProyek(dataForm) {
  const proyekBaru = buatProyekBaru(dataForm);
  state.daftarProyek = [...state.daftarProyek, proyekBaru];   // nilai baru, bukan push
  return proyekBaru;
}
