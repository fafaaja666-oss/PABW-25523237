<script setup>
import { state, pilihKategori } from '../state.js'

// Nilai harus sama huruf per huruf dengan field `kategori` di data.js.
const kategori = [
  { nilai: 'semua', label: 'Semua' },
  { nilai: 'offroad', label: 'Offroad' },
  { nilai: 'aspal', label: 'Aspal' },
  { nilai: 'freestyle', label: 'Freestyle' },
]
</script>

<template>
  <div id="filter" class="filter" role="group" aria-label="Filter kategori sepeda">
    <button
      v-for="k in kategori"
      :key="k.nilai"
      type="button"
      :class="{ aktif: state.kategoriAktif === k.nilai }"
      :aria-pressed="String(state.kategoriAktif === k.nilai)"
      @click="pilihKategori(k.nilai)"
    >
      {{ k.label }}
    </button>
  </div>
</template>
