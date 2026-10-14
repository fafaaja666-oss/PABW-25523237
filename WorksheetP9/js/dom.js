// ===================================================================
// Worksheet P9 — dom.js: satu-satunya berkas yang menyentuh halaman.
// Data dan fungsi murni diambil dari app.js lewat import.
// ===================================================================
import {
  profil,
  daftarProyek,
  buatPerkenalan,
  buatProyekBaru,
  validasiNama,
  validasiJenis,
  validasiKegunaan,
} from "./app.js";

// ---------- Lembar A: pemilih yang aman ----------
// Bila id/kelas salah, berhenti dengan pesan yang jelas — bukan
// "Cannot read properties of null" di baris yang jauh dari sebabnya.
function ambilElemen(selektor) {
  const elemen = document.querySelector(selektor);
  if (elemen === null) {
    throw new Error(`Elemen tidak ditemukan: "${selektor}". Periksa id/class di profil.html.`);
  }
  return elemen;
}

// Daftar elemen yang diisi (tabel A.3)
const wadah = ambilElemen("#daftar");               // <ul> kartu proyek
const barisFilter = ambilElemen("#filter");         // induk tombol filter
const pesanKosong = ambilElemen("#pesan-kosong");   // pesan keadaan kosong
const tubuhTabel = ambilElemen("table tbody");
const judulHalaman = ambilElemen(".navbar__judul h1");
const subjudulHalaman = ambilElemen(".navbar__judul p");
const heroJudul = ambilElemen("#hero-title");
const heroDeskripsi = ambilElemen(".hero-content > p");
const jumlahSepeda = ambilElemen(".hero-stat-main strong");
const catatanSisi = ambilElemen(".sisi__catatan");
const footer = ambilElemen(".footer");

const form = ambilElemen("#form-sepeda");
const tombolKirim = ambilElemen("#form-sepeda .button-submit");
const statusForm = ambilElemen("#status-form");

// Satu object per kolom form: elemen, tempat pesan galat, dan fungsi pemeriksanya.
const kolomForm = [
  { kolom: ambilElemen("#nama-sepeda"), galat: ambilElemen("#galat-nama"), periksa: validasiNama },
  { kolom: ambilElemen("#jenis-sepeda"), galat: ambilElemen("#galat-jenis"), periksa: validasiJenis },
  { kolom: ambilElemen("#kegunaan"), galat: ambilElemen("#galat-kegunaan"), periksa: validasiKegunaan },
];

// ---------- keadaan halaman ----------
// Salinan data (bukan =), supaya menambah proyek tidak mengubah daftarProyek di app.js.
const semuaProyek = [...daftarProyek];
let kategoriAktif = "semua";

// ---------- Lembar B: menyusun elemen dari data ----------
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

// ---------- Lembar D.1: satu fungsi render untuk daftar proyek ----------
function render(daftar) {
  wadah.textContent = "";                 // 1. kosongkan lebih dulu

  if (daftar.length === 0) {              // 2. periksa keadaan kosong
    pesanKosong.hidden = false;
    return;
  }
  pesanKosong.hidden = true;

  const fragmen = document.createDocumentFragment();   // 3. isi ulang, digambar sekali
  daftar.forEach((proyek) => fragmen.append(buatKartu(proyek)));
  wadah.append(fragmen);
}

function renderTabel(daftar) {
  tubuhTabel.textContent = "";
  const fragmen = document.createDocumentFragment();
  daftar.forEach((proyek) => fragmen.append(buatBarisTabel(proyek)));
  tubuhTabel.append(fragmen);
}

function renderRingkasan(daftar) {
  jumlahSepeda.textContent = String(daftar.length).padStart(2, "0");
  heroDeskripsi.textContent = `Jelajahi ${daftar.length} jenis sepeda dengan data yang diolah menggunakan JavaScript.`;
  catatanSisi.textContent = `${daftar.length} jenis sepeda dalam koleksi ${profil.nama}.`;
}

function saring() {
  return semuaProyek.filter(
    (proyek) => kategoriAktif === "semua" || proyek.kategori === kategoriAktif
  );
}

// Dipanggil setiap data atau filter berubah: tepat satu pemanggilan per perubahan.
function segarkan() {
  render(saring());
  renderTabel(semuaProyek);
  renderRingkasan(semuaProyek);
}

// ---------- isi halaman yang tetap (tanpa innerHTML) ----------
function isiHalaman() {
  document.title = profil.topik;
  judulHalaman.textContent = profil.topik;
  subjudulHalaman.textContent = buatPerkenalan(profil);
  heroJudul.replaceChildren("Temukan Sepeda", document.createElement("br"), "yang Sesuai Gayamu");

  const baris1 = document.createElement("p");
  baris1.append("Dibuat oleh ", buatElemen("strong", "", profil.nama));
  footer.replaceChildren(baris1, buatElemen("p", "", `NIM: ${profil.nim}`));
}

// ---------- Lembar C: SATU pendengar di induk untuk semua tombol filter ----------
function tandaiTombolAktif(tombolAktif) {
  barisFilter.querySelectorAll("button").forEach((tombol) => {
    const aktif = tombol === tombolAktif;
    tombol.classList.toggle("aktif", aktif);            // gaya ada di komponen.css
    tombol.setAttribute("aria-pressed", String(aktif)); // untuk pembaca layar
  });
}

barisFilter.addEventListener("click", (event) => {
  const tombol = event.target.closest("button");
  if (!tombol) return;                    // klik di luar tombol, abaikan

  kategoriAktif = tombol.dataset.kategori;
  tandaiTombolAktif(tombol);
  render(saring());
});

// ---------- Lembar D.2: form — submit, preventDefault, validasi per kolom ----------
function periksaKolom(item) {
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

function bersihkanGalat() {
  kolomForm.forEach((item) => {
    item.galat.textContent = "";
    item.galat.classList.remove("pesan-galat--tampil");
    item.kolom.removeAttribute("aria-invalid");
  });
}

// Pemeriksaan tanpa mengubah tampilan: dipakai untuk menahan tombol kirim.
const semuaSah = () => kolomForm.every((item) => item.periksa(item.kolom.value) === "");

// Validasi saat mengetik / memilih: satu pendengar di form (delegasi), bukan satu per kolom.
form.addEventListener("input", (event) => {
  const item = kolomForm.find((k) => k.kolom === event.target);
  if (!item) return;
  statusForm.textContent = "";
  periksaKolom(item);
  tombolKirim.disabled = !semuaSah();     // tombol menunggu sampai seluruh kolom layak
});

form.addEventListener("submit", (event) => {
  event.preventDefault();                 // baris pertama: halaman tidak dimuat ulang

  const hasil = kolomForm.map(periksaKolom);     // periksa SEMUA kolom, tampilkan semua galat
  tombolKirim.disabled = !hasil.every(Boolean);

  const pertamaGalat = kolomForm.find((_, i) => !hasil[i]);
  if (pertamaGalat) {
    statusForm.textContent = "";
    pertamaGalat.kolom.focus();           // arahkan pengguna ke kolom yang perlu diperbaiki
    return;
  }

  const [nama, jenis, kegunaan] = kolomForm.map((item) => item.kolom.value.trim());
  const proyekBaru = buatProyekBaru({ nama, jenis, kegunaan });
  semuaProyek.push(proyekBaru);

  form.reset();
  bersihkanGalat();
  tombolKirim.disabled = false;
  statusForm.textContent = `${proyekBaru.judul} berhasil ditambahkan ke daftar.`;
  segarkan();
});

// ---------- mulai ----------
isiHalaman();
segarkan();
