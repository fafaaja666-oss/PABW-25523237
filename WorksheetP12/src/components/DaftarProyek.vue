<script setup>
import { computed } from 'vue'
import { state } from '../state.js'

// Daftar terhitung: kategori dibaca dari state, bukan dari tombol.
const tampil = computed(() =>
  state.daftarProyek.filter(
    (proyek) => state.kategoriAktif === 'semua' || proyek.kategori === state.kategoriAktif
  )
)
</script>

<template>
  <ul id="daftar" class="galeri">
    <li
      v-for="proyek in tampil"
      :key="proyek.id"
      :id="proyek.id"
      class="kartu"
      :data-kategori="proyek.kategori"
    >
      <figure class="kartu__gambar">
        <img :src="'/' + proyek.gambar" :alt="proyek.alt" width="120" height="120" loading="lazy">
        <figcaption>{{ proyek.judul }}</figcaption>
      </figure>

      <div class="kartu__isi">
        <h3 class="kartu__judul">{{ proyek.judul }}</h3>
        <p>{{ proyek.deskripsi }}</p>
      </div>

      <div class="kartu__kaki">
        <span class="kartu__label">{{ proyek.kode }}</span>
        <a class="kartu__tautan" href="#kegunaan-sepeda">Lihat kegunaan</a>
      </div>
    </li>
  </ul>

  <p id="pesan-kosong" v-if="tampil.length === 0">
    Tidak ada proyek pada kategori itu.
  </p>
</template>
