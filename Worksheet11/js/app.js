// ===================================================================
// Worksheet P11 — app.js: PERAKIT. Tidak berisi logika; hanya mengimpor
// modul lain lalu menjalankannya dalam urutan yang benar.
// ===================================================================
import { state, muat, pulihkan } from "./state.js";
import { isiHalaman, render } from "./dom.js";
import { pasangPendengar } from "./events.js";

isiHalaman();          // isi halaman yang tetap
pulihkan();            // muat pilihan terakhir dari localStorage (atau nilai bawaan)
pasangPendengar();     // pasang seluruh pendengar
render(state);         // gambar halaman dari state

// Hanya untuk pemeriksaan di Console (C.4 dan E.3): modul tidak otomatis
// terlihat dari Console, jadi dua nama ini dibuka secara sengaja.
window.state = state;
window.muat = muat;
