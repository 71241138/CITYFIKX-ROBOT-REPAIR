# CityFix: Robot Repair

Game 2D berbasis browser. Kamu memandu robot **Volta** menyalakan kembali lampu **Kota Lumen** yang padam: memindai lampu, mencari komponen yang berserakan, memperbaiki lampu, dan menghindari drone Glitch.

- **Versi final yang dinilai:** `v1.0-uas` (tag/release: `v1.0-uas`)
- **Mata kuliah:** Desain Game IT9063, UAS Semester Gasal 2026/2027
- **Genre:** puzzle-aksi ringan dengan stealth dan eksplorasi
- **Target pemain:** pelajar dan pemain kasual, usia 10 tahun ke atas
- **Mainkan di itch.io:** [ISI: URL halaman game]

## Engine dan teknologi

- HTML5 Canvas + JavaScript murni (vanilla), **tanpa game engine** dan tanpa dependency saat dijalankan.
- Seluruh game ada dalam satu berkas `index.html`.
- Dependency hanya untuk pengujian otomatis (`jsdom`, opsional).

## Cara menjalankan

1. Unduh atau clone repository ini.
2. Buka `index.html` di browser modern (Chrome, Edge, Firefox, atau Chrome Android). Tidak perlu server atau instalasi.
3. Klik layar (atau tekan tombol apa saja) untuk memulai intro, lalu pilih **Mulai**.

Pengujian otomatis (opsional, butuh Node.js):

```bash
npm install
npm test
```

Skrip `tests/qa.js` memuat game di jsdom, memeriksa keterjangkauan lampu dan pintu keluar tiap distrik, lalu menamatkan kelima distrik lewat logika game dan memeriksa bahwa tidak ada error.

## Kontrol

| Aksi | Keyboard | Layar sentuh |
|---|---|---|
| Bergerak | Tombol panah | D-pad di kiri bawah |
| Scan lampu dan komponen | Q | Tombol Scan |
| Perbaiki lampu / tutup panel | E | Tombol Aksi |
| Pakai baterai (+30 Energy) | R | Tombol Baterai |
| Senter (saat berjalan) / Multimeter (di panel perbaikan) | W | Tombol Senter |
| Jeda | Esc | Tombol Jeda |
| Mute | M | Tombol Suara |
| AI Debug (opsional) | G | - |
| Dashboard data playtest | F2 | Menu utama |

## Fitur

- 5 distrik dengan ukuran dan kesulitan yang meningkat; distrik berikutnya terbuka setelah distrik sebelumnya selesai.
- Komponen harus dicari terlebih dahulu (sebagian tersembunyi); Scan menampakkan lokasinya sesaat.
- Gerbang yang terbuka setelah jumlah lampu tertentu menyala (dua gerbang pada Distrik 3 sampai 5).
- Cerita pembuka: percakapan Nenek Sari, Dino, dan Volta.
- Layar menyesuaikan perangkat, kontrol sentuh, dan mode layar penuh.

## Game AI dan balancing

- **Drone Glitch:** finite state machine (patrol, suspect, chase, search, stun) dengan kerucut pandang, pendengaran, pencarian jalur BFS (flowfield), dan kehilangan jejak saat pemain berada di area cahaya.
- **Dynamic difficulty adjustment:** nilai "heat" mengubah kecepatan dan jarak pandang drone, damage, penalti kesalahan, drain Energy, dan jumlah drone.
- **Hint AI:** NPC memberi petunjuk kontekstual saat pemain diam atau kehabisan arah.
- **Warga (NPC ambient):** pejalan kaki dengan rute di tepi jalan.
- Semua angka tuning ada di objek `TUNE` dan konstanta di bagian awal modul AI dalam `index.html`.

## Struktur kode

`index.html` berisi kode prototype awal (v0.1) yang tidak diubah, diikuti blok `<script>` tambahan secara berurutan: AI dan balancing, adegan pembuka dan audio, story dan visual dunia, warga, variasi rumah dan rumput, distrik 3 sampai 5, Mode Playtest, layar responsif, dan penanda versi.

## Aset dan lisensi

- Grafis digambar dengan kode di kanvas; tidak ada berkas gambar eksternal.
- Musik latar dan efek suara disintesis dengan Web Audio API; tidak ada berkas audio eksternal.
- Font: font sistem perangkat; tidak ada font yang disematkan.
- Tidak ada library, CDN, atau skrip pihak ketiga pada game.
- Karakter dan cerita adalah karya orisinal tim.
- Hak cipta dipegang tim pengembang (all rights reserved). Game gratis dimainkan; tidak boleh disalin atau dijual ulang tanpa izin.

## Data dan privasi

Game tidak mengirim data ke server dan tidak memakai akun, cookie, iklan, atau pelacak. Mode Playtest (opsional) mencatat metrik permainan anonim di penyimpanan lokal browser setelah persetujuan pemain, dan dapat dihapus dari dashboard. Repository ini tidak berisi data pribadi atau kunci rahasia.

## Tim

[ISI: nama, NIM, dan peran tiap anggota]
