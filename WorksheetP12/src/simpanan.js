// ===================================================================
// Worksheet P12 — simpanan.js: localStorage dari P11, dipakai apa adanya.
// Dipanggil dari App.vue: muat() di onMounted, simpan() di watch,
// aturUlang() di tombol atur ulang. Tidak ada pemanggilan di template.
// ===================================================================
export const KUNCI = "pabw-p11";   // satu kunci tetap untuk seluruh aplikasi
export const VERSI = 2;            // naikkan bila bentuk isi simpanan berubah

// Yang disimpan hanya pilihan tampilan: kategoriAktif.
// Sengaja TIDAK disimpan: isian formulir dan sepeda tambahan dari formulir.
export function simpan(state) {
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

export function aturUlang() {
  localStorage.removeItem(KUNCI);       // hapus simpanannya, bukan hanya tampilannya
}
