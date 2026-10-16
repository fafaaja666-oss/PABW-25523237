// ===================================================================
// Worksheet P11 — data.js: DATA MENTAH dan FUNGSI MURNI.
// Tidak menyentuh halaman, tidak menyimpan keadaan, tidak mengimpor apa pun.
// Dipakai oleh: state.js (daftarProyek, buatProyekBaru), dom.js (profil,
// buatPerkenalan, validasi), dan events.js (buatProyekBaru).
// ===================================================================

// ---------- data profil (dari P8) ----------
export const profil = {
  nama: "Zulfa Faiz Mahmasoni",
  nim: "25523237",
  peran: "Mahasiswa Informatika yang belajar front-end",
  topik: "Macam-Macam Sepeda",
  keahlian: ["HTML", "CSS", "JavaScript"],
  jumlahProyek: 4,
};

// ---------- data proyek (dari P8) + field BARU: kategori ----------
// Nilai `kategori` harus sama huruf per huruf dengan data-kategori
// pada tombol filter di profil.html: "offroad", "aspal", atau "freestyle".
export const daftarProyek = [
  {
    id: "mtb",
    judul: "Mountain Bike",
    kode: "MTB",
    kategori: "offroad",
    gambar: "Foto Sepeda/mtb.png",
    alt: "Sepeda MTB atau Mountain Bike",
    karakteristik: "Kuat dan memiliki ban dengan tapak yang lebih kasar.",
    kegunaan: "Jalur tanah dan medan berbatu.",
    deskripsi: "Sepeda yang dirancang untuk digunakan di jalur berbatu, tanah, maupun medan yang tidak rata.",
    tahun: 2026,
    selesai: true,
  },
  {
    id: "road",
    judul: "Road Bike",
    kode: "ROAD",
    kategori: "aspal",
    gambar: "Foto Sepeda/roadbike.png",
    alt: "Sepeda Road Bike",
    karakteristik: "Ringan dengan ban yang tipis.",
    kegunaan: "Jalan aspal dan perjalanan jarak jauh.",
    deskripsi: "Sepeda dengan desain ringan yang digunakan untuk jalan beraspal dan perjalanan dengan kecepatan tinggi.",
    tahun: 2026,
    selesai: true,
  },
  {
    id: "bmx",
    judul: "BMX",
    kode: "BMX",
    kategori: "freestyle",
    gambar: "Foto Sepeda/bmx.png",
    alt: "Sepeda BMX",
    karakteristik: "Berukuran kecil dan kokoh.",
    kegunaan: "Freestyle dan berbagai trik.",
    deskripsi: "Sepeda berukuran kecil dan kuat yang sering digunakan untuk freestyle, trik, maupun lintasan khusus BMX.",
    tahun: 2026,
    selesai: true,
  },
  {
    id: "fixie",
    judul: "Fixie",
    kode: "FIXIE",
    kategori: "aspal",
    gambar: "Foto Sepeda/fixie.png",
    alt: "Sepeda Fixie",
    karakteristik: "Memiliki sistem gear tetap.",
    kegunaan: "Bersepeda di area perkotaan.",
    deskripsi: "Sepeda dengan sistem gear tetap yang memiliki desain sederhana dan banyak digunakan untuk bersepeda di perkotaan.",
    tahun: 2026,
    selesai: false,
  },
];

// ---------- fungsi murni dari P8 ----------
export function buatPerkenalan({ nama, peran }) {
  return `${nama} — ${peran}`;
}

export const formatKeahlian = (daftar) => daftar.join(" · ");

// ---------- peta jenis (pilihan di form) -> kode, kategori, gambar ----------
// Kunci harus sama dengan atribut value pada <option> di profil.html.
const JENIS_SEPEDA = {
  mtb: { kode: "MTB", kategori: "offroad", gambar: "Foto Sepeda/mtb.png" },
  "road-bike": { kode: "ROAD", kategori: "aspal", gambar: "Foto Sepeda/roadbike.png" },
  bmx: { kode: "BMX", kategori: "freestyle", gambar: "Foto Sepeda/bmx.png" },
  fixie: { kode: "FIXIE", kategori: "aspal", gambar: "Foto Sepeda/fixie.png" },
};

let nomorBaru = 0;

// Satu pekerjaan: mengubah isian form yang sudah sah menjadi satu object proyek.
export function buatProyekBaru({ nama, jenis, kegunaan }) {
  const info = JENIS_SEPEDA[jenis];
  nomorBaru += 1;
  return {
    id: `baru-${nomorBaru}`,
    judul: nama,
    kode: info.kode,
    kategori: info.kategori,
    gambar: info.gambar,
    alt: `Sepeda ${nama}`,
    karakteristik: "Ditambahkan lewat formulir.",
    kegunaan,
    deskripsi: kegunaan,
    tahun: 2026,
    selesai: false,
  };
}

// ---------- validasi: fungsi murni, mengembalikan pesan ("" bila sah) ----------
// Pesan menyebut cara memperbaiki, bukan menyalahkan.
export function validasiNama(nilai) {
  const teks = nilai.trim();
  if (teks === "") return "Nama sepeda belum diisi. Tulis namanya, contoh: Mountain Bike.";
  if (teks.length < 3) return "Nama terlalu pendek. Tulis minimal 3 huruf, contoh: BMX.";
  if (teks.length > 40) return "Nama terlalu panjang. Ringkas menjadi paling banyak 40 huruf.";
  return "";
}

export function validasiJenis(nilai) {
  if (!Object.hasOwn(JENIS_SEPEDA, nilai)) return "Jenis belum dipilih. Pilih salah satu jenis sepeda dari daftar.";
  return "";
}

export function validasiKegunaan(nilai) {
  const teks = nilai.trim();
  if (teks === "") return "Kegunaan belum diisi. Jelaskan untuk apa sepeda ini dipakai.";
  if (teks.length < 10) return "Penjelasan terlalu singkat. Tulis minimal 10 karakter, contoh: Jalur tanah dan medan berbatu.";
  return "";
}
