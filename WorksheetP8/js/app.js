// ===================================================================
// Worksheet P8 — data halaman sebagai nilai JavaScript
// Seluruh isi halaman berasal dari data di berkas ini, bukan dari HTML.
// ===================================================================

// ---------- Lembar B: data sebagai variabel ----------
const profil = {
  nama: "Zulfa Faiz Mahmasoni",
  nim: "25523237",
  peran: "Mahasiswa Informatika yang belajar front-end",
  topik: "Macam-Macam Sepeda",
  keahlian: ["HTML", "CSS", "JavaScript"],
  jumlahProyek: 4,
  // alamat sengaja belum diisi: dipakai untuk memperagakan ?. dan ??
};

// ---------- Lembar D: array of object ----------
const daftarProyek = [
  {
    id: "mtb",
    judul: "Mountain Bike",
    kode: "MTB",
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
    gambar: "Foto Sepeda/fixie.png",
    alt: "Sepeda Fixie",
    karakteristik: "Memiliki sistem gear tetap.",
    kegunaan: "Bersepeda di area perkotaan.",
    deskripsi: "Sepeda dengan sistem gear tetap yang memiliki desain sederhana dan banyak digunakan untuk bersepeda di perkotaan.",
    tahun: 2026,
    selesai: false,
  },
];

// ---------- Lembar C: fungsi murni ----------
// Satu pekerjaan: menyusun kalimat perkenalan dari satu object.
function buatPerkenalan({ nama, peran }) {
  return `${nama} — ${peran}`;
}

// Satu pekerjaan: merapikan daftar keahlian menjadi satu baris teks.
const formatKeahlian = (daftar) => daftar.join(" · ");

// Satu pekerjaan: mengubah satu object sepeda menjadi potongan HTML kartu.
const buatKartuSepeda = (sepeda) => `
  <article class="kartu" id="${sepeda.id}">
    <figure class="kartu__gambar">
      <img src="${sepeda.gambar}" alt="${sepeda.alt}" width="120" height="120" loading="lazy">
      <figcaption>${sepeda.judul}</figcaption>
    </figure>
    <div class="kartu__isi">
      <h3 class="kartu__judul">${sepeda.judul}</h3>
      <p>${sepeda.deskripsi}</p>
    </div>
    <div class="kartu__kaki">
      <span class="kartu__label">${sepeda.kode}</span>
      <a class="kartu__tautan" href="#kegunaan-sepeda">Lihat kegunaan</a>
    </div>
  </article>`;

// BARU: satu pekerjaan: mengubah satu object sepeda menjadi baris tabel.
const buatBarisTabel = (sepeda) => `
  <tr>
    <th scope="row">${sepeda.judul}</th>
    <td>${sepeda.karakteristik}</td>
    <td>${sepeda.kegunaan}</td>
  </tr>`;

// ---------- Lembar E.4: elemen yang tidak ditemukan ----------
// BARU: querySelector mengembalikan null bila selektor salah; tanpa pengaman,
// baris berikutnya melempar "Cannot read properties of null".
function ambilElemen(selektor) {
  const elemen = document.querySelector(selektor);
  if (elemen === null) {
    console.error(`Elemen tidak ditemukan: "${selektor}". Periksa id/class di profil.html.`);
  }
  return elemen;
}

const galeri = ambilElemen(".galeri");
const tubuhTabel = ambilElemen("table tbody");
const judulHalaman = ambilElemen(".navbar__judul h1");
const subjudulHalaman = ambilElemen(".navbar__judul p");
const footer = ambilElemen(".footer");
const heroJudul = ambilElemen("#hero-title");
const heroDeskripsi = ambilElemen(".hero-content > p");
const jumlahSepeda = ambilElemen(".hero-stat-main strong");
const catatanSisi = ambilElemen(".sisi__catatan");
const formSepeda = ambilElemen(".form-sepeda");

// ---------- Mengisi halaman dari data ----------
document.title = profil.topik;
judulHalaman.textContent = profil.topik;
subjudulHalaman.textContent = buatPerkenalan(profil);
heroJudul.innerHTML = "Temukan Sepeda<br>yang Sesuai Gayamu";
heroDeskripsi.textContent = `Jelajahi ${profil.jumlahProyek} jenis sepeda dengan data yang diolah menggunakan JavaScript.`;
jumlahSepeda.textContent = String(daftarProyek.length).padStart(2, "0");
catatanSisi.textContent = `${daftarProyek.length} jenis sepeda dalam koleksi ${profil.nama}.`;
footer.innerHTML = `<p>Dibuat oleh <strong>${profil.nama}</strong></p><p>NIM: ${profil.nim}</p>`;

// map: setiap object menjadi satu potongan HTML (panjang hasil sama dengan data).
galeri.innerHTML = daftarProyek.map(buatKartuSepeda).join("");
tubuhTabel.innerHTML = daftarProyek.map(buatBarisTabel).join("");

// ---------- Lembar D: filter, find, map, salinan ----------
// filter: hanya yang memenuhi kondisi.
const sepedaSelesai = daftarProyek.filter((sepeda) => sepeda.selesai);

// find: satu object pertama yang cocok (atau undefined).
const sepedaBmx = daftarProyek.find((sepeda) => sepeda.id === "bmx");
const sepedaTakAda = daftarProyek.find((sepeda) => sepeda.id === "tandem"); // BARU

// map: ambil judulnya saja. // BARU
const daftarJudul = daftarProyek.map((sepeda) => sepeda.judul);

// BARU: salinan sebelum sort, supaya daftarProyek tidak berubah urutannya.
const urutJudul = [...daftarProyek].sort((a, b) => a.judul.localeCompare(b.judul));

// Salinan dangkal object profil.
const salinanProfil = { ...profil };

// ---------- Lembar B: ?? dan ?. ----------
// BARU
const kotaProfil = profil.alamat?.kota ?? "belum diisi"; // tidak melempar galat
const jumlahSelesai = sepedaSelesai.length;

// ---------- Bukti kerja di Console ----------
console.log(buatPerkenalan(profil));
console.log(formatKeahlian(profil.keahlian));
console.log("typeof nama:", typeof profil.nama, "| typeof jumlahProyek:", typeof profil.jumlahProyek);
console.log("Kota (akses aman ?. dan ??):", kotaProfil);
console.table(profil.keahlian);
console.table(daftarProyek);
console.table(sepedaSelesai);
console.log("Hasil find BMX:", sepedaBmx);
console.log("Hasil find yang tidak ada:", sepedaTakAda);
console.log("Hasil map judul:", daftarJudul, "| sama panjang:", daftarJudul.length === daftarProyek.length);
console.log("Urutan setelah sort pada salinan:", urutJudul.map((s) => s.judul));
console.log("Urutan data asli (tidak berubah):", daftarProyek.map((s) => s.judul));
console.log("Jumlah proyek selesai:", jumlahSelesai);
console.log("Salinan profil:", salinanProfil, "| objek sama dengan asli?", salinanProfil === profil);

// ---------- Form: let untuk nilai yang memang berubah ----------
// BARU: jumlahDicatat bertambah setiap form dikirim, jadi memakai let (bukan const).
let jumlahDicatat = 0;

formSepeda.addEventListener("submit", (event) => {
  event.preventDefault();
  // Nilai dari kolom isian selalu berupa teks (string).
  const nama = document.querySelector("#nama-sepeda").value.trim();
  const jenis = document.querySelector("#jenis-sepeda").value;
  const kegunaan = document.querySelector("#kegunaan").value.trim();
  jumlahDicatat += 1;
  console.log("Data sepeda baru:", { nama, jenis, kegunaan });
  console.log("Jumlah sepeda dicatat sejak halaman dibuka:", jumlahDicatat);
  alert(`${nama} berhasil dicatat. Silakan lihat hasilnya di Console.`);
  formSepeda.reset();
});