<script setup>
import { onMounted, watch } from 'vue'
import { profil as identitas } from './data.js'
import { state, pulihkan } from './state.js'
import { muat, simpan, aturUlang } from './simpanan.js'
import KepalaProfil from './components/KepalaProfil.vue'
import TombolFilter from './components/TombolFilter.vue'
import DaftarProyek from './components/DaftarProyek.vue'
import FormKontak from './components/FormKontak.vue'

// onMounted membaca simpanan SATU kali, saat komponen pertama dipasang.
onMounted(() => {
  document.title = identitas.topik
  pulihkan(muat())      // VERSI diperiksa di dalam muat(); bentuk lama dibuang
})

// watch menulis simpanan setiap kali state berubah.
watch(state, (nilai) => simpan(nilai), { deep: true })

// Tombol atur ulang dari P11 lembar D.2.
function aturUlangPilihan() {
  aturUlang()
  state.kategoriAktif = 'semua'
  simpan(state)         // ditulis ulang dengan nilai bawaan, bukan dibiarkan kosong
}
</script>

<template>
  <div class="page">
    <KepalaProfil :profil="identitas" />

    <main class="isi">
      <aside class="sisi" aria-labelledby="judul-sisi">
        <h2 id="judul-sisi" class="sisi__judul">Jenis Sepeda</h2>

        <ul class="sisi__menu">
          <li><a href="#mtb">Mountain Bike</a></li>
          <li><a href="#road">Road Bike</a></li>
          <li><a href="#bmx">BMX</a></li>
          <li><a href="#fixie">Fixie</a></li>
        </ul>

        <p class="sisi__catatan">
          {{ state.daftarProyek.length }} jenis sepeda dalam koleksi {{ identitas.nama }}.
        </p>
      </aside>

      <div class="utama">
        <section class="hero-dashboard" aria-labelledby="hero-title">
          <div class="hero-content">
            <span class="hero-badge">
              <span class="live-dot"></span>
              BIKE COLLECTION
            </span>

            <h2 id="hero-title">
              Temukan Sepeda<br>
              yang Sesuai Gayamu
            </h2>

            <p>
              Jelajahi {{ state.daftarProyek.length }} jenis sepeda dengan data
              yang diolah menggunakan JavaScript.
            </p>

            <a href="#daftar-sepeda" class="hero-button">
              Lihat Koleksi
            </a>
          </div>

          <div class="hero-visual">
            <img
              src="/Foto Sepeda/mtb.png"
              alt="Sepeda MTB"
              width="240"
              height="240"
              fetchpriority="high"
            >
          </div>

          <div class="hero-stats">
            <div class="hero-stat-main">
              <strong>{{ String(state.daftarProyek.length).padStart(2, '0') }}</strong>
              <span>JENIS SEPEDA</span>
            </div>
            <div>MTB</div>
            <div>ROAD</div>
            <div>BMX</div>
            <div>FIXIE</div>
          </div>
        </section>

        <section id="daftar-sepeda" class="section">
          <div class="section-heading">
            <span class="section-label">COLLECTION</span>
            <h2>Daftar Sepeda</h2>
            <p>
              Berikut beberapa jenis sepeda yang memiliki
              karakteristik dan fungsi berbeda.
            </p>
          </div>

          <TombolFilter />

          <button type="button" id="atur-ulang" class="button-reset" @click="aturUlangPilihan">
            Atur ulang pilihan
          </button>

          <DaftarProyek />
        </section>

        <section id="kegunaan-sepeda" class="section">
          <div class="section-heading">
            <span class="section-label">INFORMATION</span>
            <h2>Kegunaan Sepeda</h2>
            <p>
              Setiap jenis sepeda memiliki karakteristik
              yang sesuai dengan kebutuhan pengguna.
            </p>
          </div>

          <div
            class="tabel-wrapper"
            tabindex="0"
            role="region"
            aria-label="Tabel perbandingan sepeda, dapat digulir"
          >
            <table>
              <caption>Perbandingan Jenis dan Kegunaan Sepeda</caption>
              <thead>
                <tr>
                  <th scope="col">Jenis Sepeda</th>
                  <th scope="col">Karakteristik</th>
                  <th scope="col">Kegunaan</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="proyek in state.daftarProyek" :key="proyek.id">
                  <th scope="row">{{ proyek.judul }}</th>
                  <td>{{ proyek.karakteristik }}</td>
                  <td>{{ proyek.kegunaan }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section id="tambah-sepeda" class="section bawah">
        <div class="section-heading">
          <span class="section-label">FORM</span>
          <h2>Tambah Jenis Sepeda</h2>
          <p>Masukkan informasi sepeda yang ingin ditambahkan.</p>
        </div>

        <FormKontak />
      </section>
    </main>

    <footer class="footer">
      <p>Dibuat oleh <strong>{{ identitas.nama }}</strong></p>
      <p>NIM: {{ identitas.nim }}</p>
    </footer>
  </div>
</template>
