# Rahman Abror Zati — Web Portfolio #

Portofolio web modern, responsif, dan interaktif untuk Rahman Abror Zati — Mahasiswa Teknik Informatika UNESA & Backend/Web Developer.

## Menjalankan Portofolio ##
1. Buka folder `Web_Portofolio` di text editor atau IDE (misal Antigravity, VS Code).
2. Buka `index.html` menggunakan Live Server, ekstensi preview HTML, atau langsung di browser web favorit Anda.
3. Pastikan terdapat koneksi internet untuk memuat Tailwind CSS CDN, Google Fonts, Material Symbols, dan React 18 CDN.

## Struktur File Proyek ##
- `index.html` — Struktur halaman web semantik (Hero, About & Education Timeline, Portfolio, Contact, Footer, CV Modal, Project Modal).
- `style.css` — Styling custom, animasi hover interaktif (`.interactive-card`), efek GooeyNav (`.gooey-particle`), 3D glassmorphic folder (`.folder-stage`, `.folder-flap`, `.folder-paper`), dan konfigurasi reduced-motion.
- `script.js` — Logika interaktif:
  - Animasi mengetik profesi (typing effect).
  - Transisi kedalaman fixed navbar saat discroll.
  - Menu hamburger & drawer navigasi mobile.
  - Scroll reveal intersection observer.
  - Helper modal CV dan modal detail proyek (termasuk tombol keyboard Escape dan klik backdrop).
  - Integrasi form kontak dengan feedback visual dan mailto.
  - Komponen React 18: GooeyNav dengan filter SVG goo, fluid sliding indicator, dan sync otomatis dengan posisi scroll halaman.
  - Komponen React 18: 3D Glassmorphic Folder System interaktif untuk Skills, Projects, dan Experience.
- `tailwind.config.js` — Konfigurasi tema Tailwind CSS (warna, tipografi, radius, animasi).
- `assets/profile.jpg` / `assets/Profile.jpeg` — Foto profil resmi Rahman Abror Zati (bagian About).
- `assets/profile-home.gif` / `assets/profile-home.jpg` — Foto profil/animasi berjas almamater resmi (bagian Home).
- `assets/rahman-abror-zati-cv.pdf` — Dokumen CV resmi yang terhubung dengan tombol "Download CV" dan modal CV.
- `assets/sarpras-1.png` s/d `sarpras-8.png` — Screenshot resmi aplikasi SIM Sarana & Prasarana SDN 1 Wonomulyo (Login, Dashboard, Data Aset, Peminjaman, Catat Kerusakan, Berita Acara, Laporan Akreditasi PDF, Master Data).
- `assets/skypulse-1.jpg` & `assets/skypulse-2.jpg` — Screenshot resmi aplikasi SkyPulse Weather Dashboard (tampilan cuaca utama & grafik prakiraan).
- `assets/papanskor-1.jpg` s/d `papanskor-4.jpg` — Screenshot resmi aplikasi Papan Skor Arena (Mode Futsal, Sepak Bola, Basket, dan Bulu Tangkis).
- `assets/nike-1.jpg` — Showcase screenshot resmi platform e-commerce Nike Signature (Home, Catalog, Cart/Checkout, User Profile).
- `assets/sertifikat-ksi-matematika.jpg`, `assets/sertifikat-ksi-inggris.jpg`, `assets/sertifikat-ksi-sejarah.jpg` — Berkas scan sertifikat resmi Kompetisi Sains Indonesia (KSI-HP 2025) bidang Matematika, Bahasa Inggris, dan Sejarah (Pendidikan UNESA).
- `assets/sertifikat-onsb-informatika.jpg`, `assets/sertifikat-posn-informatika.jpg`, `assets/sertifikat-posn-indonesia.jpg` — Berkas scan piagam medali emas olimpiade sains nasional (ONSB 2024 & POSN 2024).
- `assets/sertifikat-toefl.jpg`, `assets/sertifikat-fiber-optic.jpg`, `assets/sertifikat-ukk-tkj.jpg`, `assets/sertifikat-pkl-telkom.jpg`, `assets/sertifikat-makesta-ipnu.jpg`, `assets/sertifikat-tahfidz-quran.jpg` — Berkas scan sertifikat keahlian, uji kompetensi, TOEFL, magang Telkom, Makesta IPNU, dan Tahfidzul Qur'an (Pendidikan SMK Islam Krembung).

## Kustomisasi ##
- Ganti `assets/profile.jpg` jika ingin memperbarui foto profil.
- Perbarui `assets/rahman-abror-zati-cv.pdf` jika memiliki berkas CV terbaru.
- Konten proyek, keahlian, dan riwayat pengalaman dapat disesuaikan pada objek `projectsData`, `SkillsFolderContent`, `ProjectsFolderContent`, dan `ExperienceFolderContent` di dalam `script.js`.
