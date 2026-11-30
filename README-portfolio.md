# Marcellino Portfolio V15 — Responsive & Stability Update

## Instalasi (Windows / Linux)
1. Cadangkan folder website lama.
2. Ekstrak ZIP lalu salin semua file ke folder website lama. Pilih Replace untuk file program. **Jangan hapus folder `foto/`, `project/`, `sertifikat/`, atau `vendor/` yang sudah ada.** Aset asli tidak ada dalam unggahan ini.
3. Buka folder di VS Code dan jalankan Live Server pada `index.html`. Alternatif: `python -m http.server 8000` lalu buka `http://localhost:8000`.
4. Tekan Ctrl+F5 untuk memastikan file versi 15 digunakan.
5. Untuk PDF.js lokal, jalankan `node install-pdfjs.cjs` (perlu Node.js, npm dan internet). Deploy folder `vendor/pdfjs/` bersama website. Jika belum diinstal, viewer mencoba CDN jsDelivr.

## Perubahan
- Desain asli ungu/biru, dark/light mode, identitas, isi, 8 proyek, serta 30 entri sertifikat/pencapaian tetap dipertahankan (termasuk slot cadangan).
- Layout hero, navbar, kartu, detail proyek, kontak, dan modal lebih konsisten. Menu HP dapat digulir saat landscape. CV muncul dalam bagian kontak pada HP, tetap mengambang pada desktop.
- Intro lebih singkat, dapat dilewati, tidak berulang dalam tab yang sama, dan dilewati pada deep link/reduced motion.
- Katalog sertifikat memiliki pencarian dan tombol tampilkan lebih banyak (6 entri awal, 6 tambahan per klik).
- Slug Smart Parking / Quizizz diselaraskan dengan HTML. URL lama tetap diterima; gambar Smart Parking memakai nama aset yang sama dengan kartu utama. Tautan live yang sudah ada dipertahankan.
- Perbaikan fallback gambar, kontrol navigasi saat CDN gagal, status pembaca PDF, dan QR lokal/timeout.
- Aset yang belum ada ditampilkan sebagai placeholder, tidak diganti dengan foto atau sertifikat fiktif.

## Yang perlu diverifikasi dengan aset asli
- Nama file gambar (termasuk kapitalisasi), PDF sertifikat, CV, dan barcode BMI. Nama PDF dapat dilihat di `script.js`, nama gambar proyek di `projects-data.js`.
- Beberapa proyek memang belum memiliki URL live; tambahkan URL yang benar pada `projects-data.js`. QR BMI otomatis membutuhkan alamat yang bisa diakses HP; QR asli tetap diprioritaskan. Tautan LinkedIn masih mengarah ke feed sesuai sumber asli, bukan profil pribadi; ganti dengan URL profil bila tersedia.
- Uji PDF dan tautan eksternal di Live Server/hosting asli; jaringan diblokir pada lingkungan QA ini.
