// ===================================================================
// Worksheet P11 — state.js: SATU objek keadaan, fungsi pengubahnya,
// dan simpanannya (localStorage). Hanya berkas ini yang mengubah state.
// Alurnya satu arah: fungsi pengubah -> state -> simpan -> render(state).
// ===================================================================
import { daftarProyek, buatProyekBaru } from "./data.js";
import { render } from "./dom.js";

const KUNCI = "pabw-p11";      // satu kunci tetap untuk seluruh aplikasi
const VERSI = 2;               // naikkan bila bentuk isi simpanan berubah
const KATEGORI_BAWAAN = "semua";
const KATEGORI_SAH = [KATEGORI_BAWAAN, ...new Set(daftarProyek.map((p) => p.kategori))];

// ---------- satu sumber kebenaran ----------
export const state = {
  daftarProyek: [...daftarProyek],     // salinan: data.js tidak ikut berubah
  kategoriAktif: KATEGORI_BAWAAN,
};

// ---------- simpanan (D.1 dan E.2) ----------
// Yang disimpan hanya pilihan tampilan: kategoriAktif.
// Sengaja TIDAK disimpan: token/kata sandi/data pribadi, isian formulir,
// dan sepeda tambahan dari formulir (bukan pilihan tampilan).
export function simpan() {
  const isi = { versi: VERSI, kategoriAktif: state.kategoriAktif };
  localStorage.setItem(KUNCI, JSON.stringify(isi));
}

export function muat() {
  try {
    const isi = JSON.parse(localStorage.getItem(KUNCI));
    if (isi?.versi !== VERSI) {
      localStorage.removeItem(KUNCI);   // kosong/bentuk lama: buang
      return null;
    }
    return isi;
  } catch {
    localStorage.removeItem(KUNCI);     // isi rusak: buang
    return null;
  }
}

// ---------- fungsi pengubah: satu pintu masuk setiap perubahan ----------
// Dipanggil sekali saat halaman dimuat. Tidak memanggil render:
// app.js yang menggambar setelah semuanya siap.
export function pulihkan() {
  const tersimpan = muat();
  const pilihan = tersimpan?.kategoriAktif ?? KATEGORI_BAWAAN;   // null -> nilai bawaan
  state.kategoriAktif = KATEGORI_SAH.includes(pilihan) ? pilihan : KATEGORI_BAWAAN;
}

export function pilihKategori(nilai) {
  if (!KATEGORI_SAH.includes(nilai)) return;   // nilai asing tidak boleh masuk state
  state.kategoriAktif = nilai;
  simpan();                                    // sesudah berubah, sebelum render
  render(state);
}

export function tambahProyek(dataForm) {
  const proyekBaru = buatProyekBaru(dataForm);
  state.daftarProyek = [...state.daftarProyek, proyekBaru];   // nilai baru, bukan push
  render(state);
  return proyekBaru;
}

export function aturUlang() {
  localStorage.removeItem(KUNCI);              // hapus simpanannya, bukan hanya tampilannya
  state.kategoriAktif = KATEGORI_BAWAAN;
  render(state);
}
