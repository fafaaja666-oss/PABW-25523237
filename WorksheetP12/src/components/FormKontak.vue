<script setup>
import { ref, reactive } from 'vue'
import { tambahProyek } from '../state.js'
import { validasiNama, validasiJenis, validasiKegunaan } from '../data.js'

// Isi form = ref LOKAL komponen ini (D.1). Tidak masuk state bersama.
const nama = ref('')
const jenis = ref('')
const kegunaan = ref('')
const galat = reactive({ nama: '', jenis: '', kegunaan: '' })
const status = ref('')
const ditahan = ref(false)

const namaEl = ref(null)
const jenisEl = ref(null)
const kegunaanEl = ref(null)

const aturan = {
  nama: { nilai: nama, periksa: validasiNama, el: namaEl },
  jenis: { nilai: jenis, periksa: validasiJenis, el: jenisEl },
  kegunaan: { nilai: kegunaan, periksa: validasiKegunaan, el: kegunaanEl },
}

function periksaKolom(kunci) {
  galat[kunci] = aturan[kunci].periksa(aturan[kunci].nilai.value)
  return galat[kunci] === ''
}

const semuaSah = () =>
  Object.values(aturan).every((a) => a.periksa(a.nilai.value) === '')

// Validasi saat mengetik / memilih; tombol menunggu sampai seluruh kolom layak.
function saatMengisi(kunci) {
  status.value = ''
  periksaKolom(kunci)
  ditahan.value = !semuaSah()
}

function kirim() {                       // @submit.prevent: halaman tidak dimuat ulang
  const hasil = Object.keys(aturan).map(periksaKolom)
  const indeksGalat = hasil.indexOf(false)
  ditahan.value = indeksGalat !== -1

  if (indeksGalat !== -1) {
    status.value = ''
    Object.values(aturan)[indeksGalat].el.value.focus()   // arahkan ke kolom yang salah
    return
  }

  const proyekBaru = tambahProyek({
    nama: nama.value.trim(),
    jenis: jenis.value,
    kegunaan: kegunaan.value.trim(),
  })

  nama.value = ''
  jenis.value = ''
  kegunaan.value = ''
  Object.keys(galat).forEach((k) => { galat[k] = '' })
  ditahan.value = false
  status.value = `${proyekBaru.judul} berhasil ditambahkan ke daftar.`
}
</script>

<template>
  <form id="form-sepeda" class="form-sepeda" novalidate @submit.prevent="kirim">
    <div class="form-group">
      <label for="nama-sepeda">Nama Sepeda</label>
      <input
        ref="namaEl"
        v-model="nama"
        type="text"
        id="nama-sepeda"
        name="nama-sepeda"
        placeholder="Contoh: Mountain Bike"
        aria-required="true"
        aria-describedby="galat-nama"
        :aria-invalid="galat.nama ? 'true' : null"
        @input="saatMengisi('nama')"
      >
      <p class="pesan-galat" :class="{ 'pesan-galat--tampil': galat.nama }" id="galat-nama">{{ galat.nama }}</p>
    </div>

    <div class="form-group">
      <label for="jenis-sepeda">Jenis Sepeda</label>
      <select
        ref="jenisEl"
        v-model="jenis"
        id="jenis-sepeda"
        name="jenis-sepeda"
        aria-required="true"
        aria-describedby="galat-jenis"
        :aria-invalid="galat.jenis ? 'true' : null"
        @change="saatMengisi('jenis')"
      >
        <option value="">Pilih jenis sepeda</option>
        <option value="mtb">MTB</option>
        <option value="road-bike">Road Bike</option>
        <option value="bmx">BMX</option>
        <option value="fixie">Fixie</option>
      </select>
      <p class="pesan-galat" :class="{ 'pesan-galat--tampil': galat.jenis }" id="galat-jenis">{{ galat.jenis }}</p>
    </div>

    <div class="form-group form-group--lebar">
      <label for="kegunaan">Kegunaan</label>
      <textarea
        ref="kegunaanEl"
        v-model="kegunaan"
        id="kegunaan"
        name="kegunaan"
        rows="4"
        placeholder="Jelaskan kegunaan sepeda..."
        aria-required="true"
        aria-describedby="galat-kegunaan"
        :aria-invalid="galat.kegunaan ? 'true' : null"
        @input="saatMengisi('kegunaan')"
      ></textarea>
      <p class="pesan-galat" :class="{ 'pesan-galat--tampil': galat.kegunaan }" id="galat-kegunaan">{{ galat.kegunaan }}</p>
    </div>

    <button type="submit" class="button-submit" :disabled="ditahan">
      Tambah Sepeda
    </button>

    <p id="status-form" class="status-form" role="status">{{ status }}</p>
  </form>
</template>
