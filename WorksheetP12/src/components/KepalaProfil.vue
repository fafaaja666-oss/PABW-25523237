<script setup>
import { buatPerkenalan } from '../data.js'

// Satu-satunya komponen yang menerima props (D.3). Anak hanya membaca.
const props = defineProps({
  profil: { type: Object, required: true },
})
</script>

<template>
  <header class="header navbar">
    <div class="navbar__judul">
      <h1>{{ props.profil.topik }}</h1>
      <p>{{ buatPerkenalan(props.profil) }}</p>
    </div>

    <nav class="navigasi" aria-label="Navigasi utama">
      <a href="#daftar-sepeda">Daftar Sepeda</a>
      <a href="#kegunaan-sepeda">Kegunaan</a>
      <a href="#tambah-sepeda">Tambah Sepeda</a>
    </nav>

    <input type="checkbox" id="tema" class="pengalih-tema">
    <label for="tema" class="tombol-tema">Tema gelap</label>
  </header>
</template>
