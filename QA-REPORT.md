# QA — V15

## Hasil pengujian Chromium
Viewport 1440×900, 1024×768, 768×1024, 390×844, 320×640, 667×375: PASS.
- 8 kartu proyek dan 30 entri sertifikat tersedia di DOM; 6 sertifikat tampil pada awal, 12 setelah satu klik tampilkan lebih banyak.
- Pencarian proyek dan sertifikat (termasuk kondisi kosong): PASS.
- Dialog sertifikat gambar, Escape, status PDF hilang, perubahan tema, buka/tutup menu mobile: PASS.
- Alias halaman detail Smart Parking, BMI dan slug tidak dikenal: PASS.
- Tidak ditemukan overflow horizontal pada elemen layout utama yang diperiksa, dan tidak ada exception JavaScript pada alur uji tersebut.
- Screenshot hero desktop dan mobile ditinjau dengan placeholder aset.

## Metode dan batasan
Chromium berjalan di Linux dengan viewport simulasi. Navigasi jaringan/file diblokir oleh lingkungan, sehingga HTML, CSS dan JavaScript dimuat inline, URL dasar dan query detail disimulasikan, dan fetch PDF mengembalikan HTTP 404 simulasi. Tidak menguji navigasi live, penyimpanan tema lintas halaman, perangkat Windows/HP fisik, QR asli, atau PDF.js asli. Aset foto, gambar, CV, sertifikat, dan vendor PDF.js tidak disertakan pengguna. Tidak ada klaim semua bug telah hilang.

- Syntax JavaScript (Node.js), parsing stylesheet CSS tingkat atas, dan ID HTML duplikat: PASS.
