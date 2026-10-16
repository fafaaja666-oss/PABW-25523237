// ===================================================================
// Worksheet P11 — dom.js: satu-satunya berkas yang menyentuh halaman.
// render(state) menggambar halaman dari state; tidak ada keadaan yang
// disimpan di sini dan tidak ada yang dibaca kembali dari halaman.
// ===================================================================
import {
  profil,
  buatPerkenalan,
  validasiNama,
  validasiJenis,
  validasiKegunaan,
} from "./data.js";

// ---------- pemilih yang aman ----------
// Bila id/kelas salah, berhenti dengan pesan yang jelas.
function ambilElemen(selektor) {
  const elemen = document.querySelector(selektor);
  if (elemen === null) {
    throw new Error(`Elemen tidak ditemukan: "${selektor}". Periksa id/class di profil.html.`);
  }
  return elemen;
}

const wadah = ambilElemen("#daftar");               // <ul> kartu proyek
const pesanKosong = ambilElemen("#pesan-kosong");   // pesan keadaan kosong
const tubuhTabel = ambilElemen("table tbody");
const judulHalaman = ambilElemen(".navbar__judul h1");
const subjudulHalaman = ambilElemen(".navbar__judul p");
const heroJudul = ambilElemen("#hero-title");
const heroDeskripsi = ambilElemen(".hero-content > p");
const jumlahSepeda = ambilElemen(".hero-stat-main strong");
const catatanSisi = ambilElemen(".sisi__catatan");
const footer = ambilElemen(".footer");
const statusForm = ambilElemen("#status-form");
const tombolKirim = ambilElemen("#form-sepeda .button-submit");

// Elemen yang dipasangi pendengar oleh events.js
export const barisFilter = ambilElemen("#filter");
export const form = ambilElemen("#form-sepeda");
export const tombolAturUlang = ambilElemen("#atur-ulang");

// Satu object per kolom form: elemen, tempat pesan galat, dan fungsi pemeriksanya.
const kolomForm = [
  { kolom: ambilElemen("#nama-sepeda"), galat: ambilElemen("#galat-nama"), periksa: validasiNama },
  { kolom: ambilElemen("#jenis-sepeda"), galat: ambilElemen("#galat-jenis"), periksa: validasiJenis },
  { kolom: ambilElemen("#kegunaan"), galat: ambilElemen("#galat-kegunaan"), periksa: validasiKegunaan },
];

// ---------- menyusun elemen dari data ----------
function buatElemen(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks !== undefined) el.textContent = teks;   // teks, bukan HTML
  return el;
}

function buatKartu(proyek) {
  const li = buatElemen("li", "kartu");
  li.id = proyek.id;
  li.dataset.kategori = proyek.kategori;

  const gambar = buatElemen("figure", "kartu__gambar");
  const img = document.createElement("img");
  img.src = proyek.gambar;
  img.alt = proyek.alt;
  img.width = 120;
  img.height = 120;
  img.loading = "lazy";
  gambar.append(img, buatElemen("figcaption", "", proyek.judul));

  const isi = buatElemen("div", "kartu__isi");
  isi.append(buatElemen("h3", "kartu__judul", proyek.judul), buatElemen("p", "", proyek.deskripsi));

  const kaki = buatElemen("div", "kartu__kaki");
  const tautan = buatElemen("a", "kartu__tautan", "Lihat kegunaan");
  tautan.href = "#kegunaan-sepeda";
  kaki.append(buatElemen("span", "kartu__label", proyek.kode), tautan);

  li.append(gambar, isi, kaki);
  return li;
}

function buatBarisTabel(proyek) {
  const tr = document.createElement("tr");
  const th = buatElemen("th", "", proyek.judul);
  th.scope = "row";
  tr.append(th, buatElemen("td", "", proyek.karakteristik), buatElemen("td", "", proyek.kegunaan));
  return tr;
}

// ---------- saring(state): kategori dibaca dari state, bukan dari tombol ----------
function saring(state) {
  return state.daftarProyek.filter(
    (proyek) => state.kategoriAktif === "semua" || proyek.kategori === state.kategoriAktif
  );
}

// ---------- render(state): halaman adalah fungsi dari keadaan ----------
// Tombol filter digambar dari state.kategoriAktif (kelas + aria-pressed).
function renderFilter(state) {
  barisFilter.querySelectorAll("button").forEach((tombol) => {
    const aktif = tombol.dataset.kategori === state.kategoriAktif;
    tombol.classList.toggle("aktif", aktif);
    tombol.setAttribute("aria-pressed", String(aktif));
  });
}

// Tiga pekerjaan tetap, urutannya tidak boleh ditukar.
function renderDaftar(state) {
  wadah.textContent = "";                 // 1. kosongkan lebih dulu
  const tampil = saring(state);

  if (tampil.length === 0) {              // 2. periksa keadaan kosong
    pesanKosong.hidden = false;
    return;
  }
  pesanKosong.hidden = true;

  const fragmen = document.createDocumentFragment();   // 3. isi ulang, digambar sekali
  tampil.forEach((proyek) => fragmen.append(buatKartu(proyek)));
  wadah.append(fragmen);
}

function renderTabel(state) {
  tubuhTabel.textContent = "";
  const fragmen = document.createDocumentFragment();
  state.daftarProyek.forEach((proyek) => fragmen.append(buatBarisTabel(proyek)));
  tubuhTabel.append(fragmen);
}

function renderRingkasan(state) {
  const jumlah = state.daftarProyek.length;
  jumlahSepeda.textContent = String(jumlah).padStart(2, "0");
  heroDeskripsi.textContent = `Jelajahi ${jumlah} jenis sepeda dengan data yang diolah menggunakan JavaScript.`;
  catatanSisi.textContent = `${jumlah} jenis sepeda dalam koleksi ${profil.nama}.`;
}

export function render(state) {
  renderFilter(state);
  renderTabel(state);
  renderRingkasan(state);
  renderDaftar(state);
}

// ---------- isi halaman yang tetap (tanpa innerHTML) ----------
export function isiHalaman() {
  document.title = profil.topik;
  judulHalaman.textContent = profil.topik;
  subjudulHalaman.textContent = buatPerkenalan(profil);
  heroJudul.replaceChildren("Temukan Sepeda", document.createElement("br"), "yang Sesuai Gayamu");

  const baris1 = document.createElement("p");
  baris1.append("Dibuat oleh ", buatElemen("strong", "", profil.nama));
  footer.replaceChildren(baris1, buatElemen("p", "", `NIM: ${profil.nim}`));
}

// ---------- form: sentuhan ke halaman saja; keputusannya di events.js ----------
export function cariKolom(target) {
  return kolomForm.find((item) => item.kolom === target);
}

export function periksaKolom(item) {
  const pesan = item.periksa(item.kolom.value);
  const sah = pesan === "";
  item.galat.textContent = pesan;
  item.galat.classList.toggle("pesan-galat--tampil", !sah);
  if (sah) {
    item.kolom.removeAttribute("aria-invalid");
  } else {
    item.kolom.setAttribute("aria-invalid", "true");
  }
  return sah;
}

// Pemeriksaan tanpa mengubah tampilan: dipakai untuk menahan tombol kirim.
export const semuaSah = () => kolomForm.every((item) => item.periksa(item.kolom.value) === "");

// Periksa SEMUA kolom dan tampilkan semua galat; kembalikan kolom pertama yang salah.
export function periksaSemuaKolom() {
  const hasil = kolomForm.map(periksaKolom);
  const indeksGalat = hasil.indexOf(false);
  return { sah: indeksGalat === -1, pertamaGalat: kolomForm[indeksGalat] };
}

export const bacaIsianForm = () => {
  const [nama, jenis, kegunaan] = kolomForm.map((item) => item.kolom.value.trim());
  return { nama, jenis, kegunaan };
};

export function tahanTombolKirim(ditahan) {
  tombolKirim.disabled = ditahan;
}

export function kosongkanStatus() {
  statusForm.textContent = "";
}

export function selesaiTambah(judul) {
  form.reset();
  kolomForm.forEach((item) => {
    item.galat.textContent = "";
    item.galat.classList.remove("pesan-galat--tampil");
    item.kolom.removeAttribute("aria-invalid");
  });
  tombolKirim.disabled = false;
  statusForm.textContent = `${judul} berhasil ditambahkan ke daftar.`;
}
