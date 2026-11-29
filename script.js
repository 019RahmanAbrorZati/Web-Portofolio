/**
 * Rahman Abror Zati — Portfolio Scripts
 * Features:
 * - Typing animation
 * - Sticky Navbar depth transition
 * - Mobile drawer navigation
 * - Scroll reveal intersection observer
 * - CV and Project Modals
 * - Contact form handler
 * - React 18: GooeyNav Navigation Bar
 * - React 18: 3D Glassmorphic Folder System (Skills, Projects, Experience)
 */

// 1. Typing animation for profession variations
const roles = [
  'Mahasiswa Teknik Informatika',
  'Backend Developer',
  'Web Developer',
  'Database & Data Enthusiast'
];
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = false;
const typingEl = document.getElementById('typing-role');

function tickTyping() {
  if (!typingEl) return;
  const current = roles[roleIndex];
  if (isDeleting) {
    charIndex--;
    typingEl.textContent = current.substring(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(tickTyping, 350);
      return;
    }
    setTimeout(tickTyping, 40);
  } else {
    charIndex++;
    typingEl.textContent = current.substring(0, charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(tickTyping, 1800);
      return;
    }
    setTimeout(tickTyping, 70);
  }
}
setTimeout(() => { isDeleting = true; tickTyping(); }, 2000);

// 2. Fixed Navbar scroll depth transition
const navbar = document.getElementById('site-navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 16) {
    navbar.classList.add('bg-dark-surface/90', 'border-dark-outline-variant/60');
    navbar.classList.remove('bg-dark-surface/75', 'border-dark-outline-variant/40');
  } else {
    navbar.classList.remove('bg-dark-surface/90', 'border-dark-outline-variant/60');
    navbar.classList.add('bg-dark-surface/75', 'border-dark-outline-variant/40');
  }
}, { passive: true });

// 3. Mobile hamburger drawer toggle
const menuToggle = document.getElementById('mobile-menu-toggle');
const menuDrawer = document.getElementById('mobile-menu-drawer');
const menuIcon = document.getElementById('mobile-menu-icon');
if (menuToggle && menuDrawer && menuIcon) {
  menuToggle.addEventListener('click', () => {
    const isOpen = !menuDrawer.classList.contains('hidden');
    menuDrawer.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuIcon.textContent = isOpen ? 'menu' : 'close';
  });
  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      menuDrawer.classList.add('hidden');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuIcon.textContent = 'menu';
    });
  });
}

// 4. Scroll Reveal Observer
const revealItems = document.querySelectorAll('.reveal-item');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((el) => revealObserver.observe(el));

// 5. CV Modal helpers
function openCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) modal.classList.remove('hidden');
}
function closeCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) modal.classList.add('hidden');
}

// Close modals when clicking backdrop or pressing Escape
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCvModal();
    closeProjectModal();
    closeCertificateModal();
  }
});
const cvModalEl = document.getElementById('cv-modal');
if (cvModalEl) {
  cvModalEl.addEventListener('click', (e) => {
    if (e.target === cvModalEl) closeCvModal();
  });
}
const projModalEl = document.getElementById('project-modal');
if (projModalEl) {
  projModalEl.addEventListener('click', (e) => {
    if (e.target === projModalEl) closeProjectModal();
  });
}
const certModalEl = document.getElementById('certificate-modal');
if (certModalEl) {
  certModalEl.addEventListener('click', (e) => {
    if (e.target === certModalEl) closeCertificateModal();
  });
}

// 6. Project Details Modal data & helpers
const projectsData = {
  sarpras: {
    category: 'Project 01 // Web & Database System',
    title: 'Sistem Informasi Manajemen Sarana dan Prasarana SDN 1 Wonomulyo',
    desc: 'Aplikasi web manajemen aset sekolah untuk menggantikan proses pencatatan inventaris manual. Tech Stack: PHP, MySQL, PDO, FPDF, XAMPP.',
    features: [
      'Autentikasi admin sekolah berbasis sesi aman',
      'Ringkasan dasbor status aset & statistik real-time',
      'CRUD data inventaris aset dengan filter kategori & kondisi',
      'Sirkulasi peminjaman dan pengembalian barang inventaris',
      'Pencatatan kerusakan barang (laporan tingkat kerusakan)',
      'Pengelolaan dokumen berita acara penghapusan aset',
      'Rekapitulasi sarana prasarana & export laporan PDF akreditasi',
      'Pengelolaan master data kategori dan ruang penyimpanan'
    ],
    github: 'https://github.com/019RahmanAbrorZati',
    images: [
      {
        src: 'assets/sarpras-1.png',
        caption: 'Halaman Login — Autentikasi Admin Sekolah'
      },
      {
        src: 'assets/sarpras-2.png',
        caption: 'Ringkasan Dasbor — Statistik Aset & Status Inventaris'
      },
      {
        src: 'assets/sarpras-3.png',
        caption: 'Data Aset — Tabel Inventaris & Filter Kategori'
      },
      {
        src: 'assets/sarpras-4.png',
        caption: 'Peminjaman Aset — Sirkulasi & Riwayat Peminjaman'
      },
      {
        src: 'assets/sarpras-5.png',
        caption: 'Catat Kerusakan — Formulir Pelaporan Kerusakan Barang'
      },
      {
        src: 'assets/sarpras-6.png',
        caption: 'Berita Acara — Dokumen Penghapusan Aset Sekolah'
      },
      {
        src: 'assets/sarpras-7.png',
        caption: 'Laporan Akreditasi — Rekapitulasi & Export ke PDF'
      },
      {
        src: 'assets/sarpras-8.png',
        caption: 'Master Data — Manajemen Kategori & Ruang Penyimpanan'
      }
    ]
  },
  skypulse: {
    category: 'Project 02 // API Dashboard',
    title: 'SkyPulse — Weather Dashboard',
    desc: 'Dashboard cuaca berbasis web yang menyediakan informasi kondisi cuaca terkini, prakiraan 24 jam, dan prakiraan 7 hari. Tech Stack: HTML, CSS, JavaScript, Open-Meteo API.',
    features: [
      'Pencarian kota & deteksi lokasi perangkat',
      'Informasi kondisi cuaca saat ini & suhu real-time',
      'Indikator kelembapan, kecepatan angin, tekanan, jarak pandang, dan UV',
      'Waktu matahari terbit dan terbenam',
      'Grafik fluktuasi suhu 24 jam ke depan',
      'Prakiraan cuaca mingguan (7 hari ke depan)'
    ],
    github: 'https://github.com/019RahmanAbrorZati/Dashboard-Cuaca',
    images: [
      {
        src: 'assets/skypulse-1.jpg',
        caption: 'Tampilan Utama — Cuaca Terkini & Detail Parameter'
      },
      {
        src: 'assets/skypulse-2.jpg',
        caption: 'Prakiraan 24 Jam ke Depan & Prakiraan Mingguan (7 Hari)'
      }
    ]
  },
  papanskor: {
    category: 'Project 03 // Interactive Web App',
    title: 'Papan Skor Arena',
    desc: 'Aplikasi papan skor pertandingan berbasis web untuk futsal, sepak bola, basket, dan bulu tangkis. Tech Stack: HTML, CSS, JavaScript.',
    features: [
      'Mode pertandingan futsal, sepak bola, basket, dan bulu tangkis',
      'Pengaturan nama, warna tema tim, dan pergantian sisi lapangan (tukar sisi)',
      'Aturan skor spesifik (+1 untuk sepak bola/futsal/badminton, opsi +1, +2, +3 untuk basket)',
      'Pencatatan pelanggaran (foul count) dan status babak/kuarter/set',
      'Fitur Undo (urungkan skor) dan Reset pertandingan',
      'Penyimpanan otomatis skor dan riwayat poin terakhir di browser (Local Storage)'
    ],
    github: 'https://github.com/019RahmanAbrorZati/Papan-Skor-Arena',
    images: [
      {
        src: 'assets/papanskor-1.jpg',
        caption: 'Mode Futsal — Skor, Timer Babak & Pelanggaran'
      },
      {
        src: 'assets/papanskor-2.jpg',
        caption: 'Mode Sepak Bola — Skor, Waktu Pertandingan & Perpanjangan'
      },
      {
        src: 'assets/papanskor-3.jpg',
        caption: 'Mode Basket — Poin +1, +2, +3, Kuarter & Pelanggaran'
      },
      {
        src: 'assets/papanskor-4.jpg',
        caption: 'Mode Bulu Tangkis — Sistem Reli Poin & Kemenangan Set'
      }
    ]
  },
  nike: {
    category: 'Project 04 // E-Commerce Platform',
    title: 'Nike Signature — Website E-Commerce',
    desc: 'Platform e-commerce penjualan sepatu berbasis web yang dikembangkan bersama tim (proyek mata kuliah Pemrograman Berbasis Platform) menggunakan PHP 8.2 dan MySQL. Mencakup fitur pelanggan lengkap (katalog, wishlist, keranjang belanja, checkout pembayaran QR Code E-Wallet, pelacakan pesanan, dan ulasan), dashboard admin (manajemen produk, pesanan, dan pengguna), desain adaptif responsif, serta deployment ke cPanel hosting.',
    features: [
      'Katalog sepatu interaktif dengan filter kategori & pencarian',
      'Manajemen wishlist & keranjang belanja (cart) real-time',
      'Proses checkout pembayaran terintegrasi QR Code E-Wallet',
      'Pelacakan status pesanan pelanggan & ulasan/rating produk',
      'Dashboard admin: pengelolaan produk, pesanan, dan data pengguna',
      'Sistem autentikasi aman & halaman profil akun pelanggan',
      'Desain antarmuka modern, adaptif dan responsif multi-device',
      'Deployment dan konfigurasi server produksi pada cPanel hosting'
    ],
    github: 'https://github.com/019RahmanAbrorZati',
    images: [
      {
        src: 'assets/nike-1.jpg',
        caption: 'Nike E-Commerce Website — UI/UX Showcase & Fitur Lengkap'
      }
    ]
  }
};

function openProjectModal(key) {
  const data = projectsData[key];
  if (!data) return;
  document.getElementById('project-modal-category').textContent = data.category;
  document.getElementById('project-modal-title').textContent = data.title;
  document.getElementById('project-modal-desc').textContent = data.desc;
  document.getElementById('project-modal-github').setAttribute('href', data.github);
  const list = document.getElementById('project-modal-features');
  list.innerHTML = data.features.map((f) => `<li class="flex items-start gap-gutter-xs"><span class="text-electric-blue">•</span><span>${f}</span></li>`).join('');

  // Render gallery screenshots
  const galleryWrap = document.getElementById('project-modal-gallery-wrap');
  const gallery = document.getElementById('project-modal-gallery');
  if (galleryWrap && gallery) {
    if (data.images && data.images.length > 0) {
      galleryWrap.classList.remove('hidden');
      gallery.innerHTML = data.images.map((img) => `
        <div class="rounded-lg overflow-hidden border border-dark-outline-variant/60 bg-dark-surface-container-lowest group flex flex-col shadow-md ${data.images.length === 1 ? 'md:col-span-2' : ''}">
          <div class="relative overflow-hidden aspect-[2/1] sm:aspect-[16/9] bg-dark-surface-container-lowest">
            <img src="${img.src}" alt="${img.caption}" class="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300 cursor-pointer" onclick="window.open('${img.src}', '_blank')">
          </div>
          <div class="px-3 py-2 bg-dark-surface-container-low/95 border-t border-dark-outline-variant/40 flex items-center justify-between text-mono-sm font-mono text-dark-on-surface-variant">
            <span class="truncate text-[12px] text-dark-on-surface">${img.caption}</span>
            <a href="${img.src}" target="_blank" rel="noopener noreferrer" class="ml-2 text-electric-blue hover:text-dark-primary hover:underline shrink-0 text-[11px] inline-flex items-center gap-0.5">
              <span>Perbesar</span>
              <span class="material-symbols-outlined text-[13px]">open_in_new</span>
            </a>
          </div>
        </div>
      `).join('');
    } else {
      galleryWrap.classList.add('hidden');
      gallery.innerHTML = '';
    }
  }

  document.getElementById('project-modal').classList.remove('hidden');
}
function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (modal) modal.classList.add('hidden');
}

// 6b. Certificate Preview Modal data & helpers
const certificatesData = {
  // UNESA Certificates
  matematika: {
    category: 'Pencapaian Akademik // Kompetisi Sains Nasional 2025',
    title: 'Sertifikat KSI-2025 Bidang Matematika',
    event: 'Kompetisi Sains Indonesia — Hari Ulang Tahun Puskanas (KSI-HP) 2025',
    role: 'Peserta Aktif • Jenjang Perguruan Tinggi (Universitas Negeri Surabaya)',
    img: 'assets/sertifikat-ksi-matematika.jpg',
    badge: 'Dokumen Terverifikasi Puskanas (No. 1817192/BHM-PUSKANAS/KSI-HP/I/2025)'
  },
  inggris: {
    category: 'Pencapaian Akademik // Kompetisi Sains Nasional 2025',
    title: 'Sertifikat KSI-2025 Bidang Bahasa Inggris',
    event: 'Kompetisi Sains Indonesia — Hari Ulang Tahun Puskanas (KSI-HP) 2025',
    role: 'Peserta Aktif • Jenjang Perguruan Tinggi (Universitas Negeri Surabaya)',
    img: 'assets/sertifikat-ksi-inggris.jpg',
    badge: 'Dokumen Terverifikasi Puskanas (No. 1817193/BHM-PUSKANAS/KSI-HP/I/2025)'
  },
  sejarah: {
    category: 'Pencapaian Akademik // Kompetisi Sains Nasional 2025',
    title: 'Sertifikat KSI-2025 Bidang Sejarah',
    event: 'Kompetisi Sains Indonesia — Hari Ulang Tahun Puskanas (KSI-HP) 2025',
    role: 'Peserta Aktif • Jenjang Perguruan Tinggi (Universitas Negeri Surabaya)',
    img: 'assets/sertifikat-ksi-sejarah.jpg',
    badge: 'Dokumen Terverifikasi Puskanas (No. 1817194/BHM-PUSKANAS/KSI-HP/I/2025)'
  },

  // SMK Islam Krembung Certificates
  onsb_informatika: {
    category: 'Prestasi Kompetisi Nasional // Medali Emas',
    title: 'Medali Emas Tingkat Nasional ONSB-2024 Bidang Informatika',
    event: 'Olimpiade Nasional Sains dan Bahasa (ONSB) 2024 — Braindicator Indonesia',
    role: 'Peraih Medali Emas (Predikat A+) • SMKS Islam Krembung',
    img: 'assets/sertifikat-onsb-informatika.jpg',
    badge: 'Dokumen Terverifikasi Braindicator (No. 1424356/P/BI/ONSB/I/2024)'
  },
  posn_informatika: {
    category: 'Prestasi Kompetisi Nasional // Medali Emas',
    title: 'Medali Emas Tingkat Nasional POSN-2024 Bidang Informatika',
    event: 'Pekan Olimpiade Sains Nasional (POSN) 2024 — Yapresindo',
    role: 'Peraih Medali Emas (Predikat A+) • SMKS Islam Krembung',
    img: 'assets/sertifikat-posn-informatika.jpg',
    badge: 'Dokumen Terverifikasi Yapresindo (No. 1441052/P/YPI/POSN/I/2024)'
  },
  posn_indonesia: {
    category: 'Prestasi Kompetisi Nasional // Medali Emas',
    title: 'Medali Emas Tingkat Nasional POSN-2024 Bidang Bahasa Indonesia',
    event: 'Pekan Olimpiade Sains Nasional (POSN) 2024 — Yapresindo',
    role: 'Peraih Medali Emas (Predikat A+) • SMKS Islam Krembung',
    img: 'assets/sertifikat-posn-indonesia.jpg',
    badge: 'Dokumen Terverifikasi Yapresindo (No. 1441054/P/YPI/POSN/I/2024)'
  },
  toefl: {
    category: 'Kemahiran Bahasa Inggris // Sertifikat Kompetensi',
    title: 'Sertifikat TOEFL Prediction Test (Score 530)',
    event: 'Daily Bahasa Inggris & PT Daily Cipta Dwipa',
    role: 'Listening: 60, Structure: 40, Reading: 59 — Total Score: 530',
    img: 'assets/sertifikat-toefl.jpg',
    badge: 'Dokumen Terverifikasi Daily Bahasa Inggris (No. B2.8199/daily.dcd/toefl/VII/2024)'
  },
  fiber_optic: {
    category: 'Keahlian Teknis Jaringan // Sertifikat Industri',
    title: 'Sertifikat Uji Kompetensi Berbasis Fiber Optic',
    event: 'Ujian Kompetensi Instalasi Jaringan Berbasis Teknologi Fiber Optic — PT Sahid Digital Network',
    role: 'Kualifikasi: Fiber Optic Tools, Terminasi, Splicing & OTDR Troubleshoot, Link Budget',
    img: 'assets/sertifikat-fiber-optic.jpg',
    badge: 'Sertifikasi Industri PT Sahid Digital Network (27 April 2024)'
  },
  ukk_tkj: {
    category: 'Uji Kompetensi Keahlian SMK // Predikat Kompeten',
    title: 'Sertifikat Uji Kompetensi Keahlian (UKK) Teknik Komputer dan Jaringan',
    event: 'Uji Kompetensi Keahlian SMK Islam Krembung & PT Telkom Indonesia',
    role: 'Troubleshooting Keamanan Jaringan Pada Jaringan WAN — Predikat: KOMPETEN',
    img: 'assets/sertifikat-ukk-tkj.jpg',
    badge: 'Terverifikasi SMK Islam Krembung & Telkom Indonesia (No. 032/UKK/TKJ/III/2024)'
  },
  pkl_telkom: {
    category: 'Pengalaman Industri // Praktek Kerja Lapangan',
    title: 'Sertifikat PKL PT Telkom Indonesia (Witel Sidoarjo)',
    event: 'Praktek Kerja Industri (Prakerin) — PT Telekomunikasi Indonesia, Tbk.',
    role: 'Periode 10 Januari 2023 – 26 Juni 2023 — Predikat: SANGAT BAIK',
    img: 'assets/sertifikat-pkl-telkom.jpg',
    badge: 'Terverifikasi PT Telekomunikasi Indonesia, Tbk. Witel Sidoarjo'
  },
  makesta_ipnu: {
    category: 'Kaderisasi & Organisasi Pelajar // Sertifikat Kelulusan',
    title: 'Sertifikat Masa Kesetiaan Anggota (MAKESTA) IPNU',
    event: 'Pimpinan Cabang Ikatan Pelajar Nahdlatul Ulama (IPNU) Kabupaten Sidoarjo',
    role: 'Peserta LULUS Masa Kesetiaan Anggota — Sidoarjo',
    img: 'assets/sertifikat-makesta-ipnu.jpg',
    badge: 'Terverifikasi PC IPNU Kab. Sidoarjo (No. 952/XXVII/MAKESTA/7354/XII/2022)'
  },
  tahfidz_quran: {
    category: 'Pencapaian Keagamaan // Tahfidzul Qur\'an',
    title: 'Piagam Penghargaan Tahfidzul Qur\'an (2 Juz)',
    event: 'Program Tahfidzul Qur\'an Yayasan SMP/SMK Islam Krembung',
    role: 'Hafal Al-Qur\'an sebanyak 2 (dua) Juz dengan predikat Cukup',
    img: 'assets/sertifikat-tahfidz-quran.jpg',
    badge: 'Terverifikasi Yayasan SMP/SMK Islam Krembung (No. 122/BPPM.NU/S/V/2021)'
  }
};

function openCertificateModal(key) {
  const data = certificatesData[key];
  if (!data) return;
  const categoryEl = document.getElementById('certificate-modal-category');
  const titleEl = document.getElementById('certificate-modal-title');
  const descEl = document.getElementById('certificate-modal-desc');
  const imgEl = document.getElementById('certificate-modal-img');
  const linkEl = document.getElementById('certificate-modal-link');
  const badgeEl = document.getElementById('certificate-modal-badge');
  const modalEl = document.getElementById('certificate-modal');

  if (categoryEl) categoryEl.textContent = data.category || 'Pencapaian // Sertifikat Resmi';
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = `${data.event} — ${data.role}`;
  if (imgEl) {
    imgEl.setAttribute('src', data.img);
    imgEl.setAttribute('alt', data.title);
  }
  if (badgeEl) {
    badgeEl.textContent = data.badge || 'Dokumen Terverifikasi Resmi';
  }
  if (linkEl) linkEl.setAttribute('href', data.img);
  if (modalEl) modalEl.classList.remove('hidden');
}

function closeCertificateModal() {
  const modal = document.getElementById('certificate-modal');
  if (modal) modal.classList.add('hidden');
}

// 7. Contact form feedback & mailto integration
function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value;
  const email = form.email.value;
  const subject = form.subject.value;
  const message = form.message.value;

  const fb = document.getElementById('contact-feedback');
  if (fb) fb.classList.remove('hidden');

  const mailtoUrl = `mailto:rahmanabror18@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`)}`;
  window.location.href = mailtoUrl;

  setTimeout(() => {
    form.reset();
  }, 1000);
}

// 8. REACT COMPONENTS: GooeyNav & Interactive Folder System
(function initReactUI() {
  if (typeof React === 'undefined' || typeof ReactDOM === 'undefined') return;
  const e = React.createElement;
  const { useState, useEffect, useRef, useCallback } = React;

  // --- GooeyNav Component ---
  function GooeyNav({
    items,
    initialActiveIndex = 0,
    theme = 'dark',
    size = 'md',
    frame = true,
    particleCount = 15,
    spread = 56,
    animationTime = 600,
    timeVariance = 300,
    gooeyness = 0.5,
    wobble = 0.5,
    hoverEffect = true,
    onChange
  }) {
    const [activeIndex, setActiveIndex] = useState(initialActiveIndex);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
    const [particles, setParticles] = useState([]);
    const navRef = useRef(null);
    const itemRefs = useRef([]);
    const isManualScrolling = useRef(false);

    const updatePill = useCallback((idx) => {
      const btn = itemRefs.current[idx];
      const container = navRef.current;
      if (!btn || !container) return;
      setPillStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        opacity: 1
      });
    }, []);

    useEffect(() => {
      updatePill(activeIndex);
      const onResize = () => updatePill(activeIndex);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }, [activeIndex, updatePill]);

    // Sync active menu with manual scrolling via IntersectionObserver
    useEffect(() => {
      const sectionIds = items.map((it) => it.href.replace('#', ''));
      const targets = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      if (!targets.length) return;

      const io = new IntersectionObserver((entries) => {
        if (isManualScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionIds.indexOf(entry.target.id);
            if (idx !== -1) {
              setActiveIndex(idx);
              // Sync mobile nav links
              document.querySelectorAll('[data-mobile-nav]').forEach((m) => {
                const isAct = m.getAttribute('data-mobile-nav') === entry.target.id;
                m.classList.toggle('bg-electric-blue/15', isAct);
                m.classList.toggle('text-dark-primary', isAct);
                m.classList.toggle('text-dark-on-surface-variant', !isAct);
              });
            }
          }
        });
      }, { rootMargin: '-30% 0px -55% 0px' });

      targets.forEach((t) => io.observe(t));
      return () => io.disconnect();
    }, [items]);

    const spawnParticles = (idx) => {
      const btn = itemRefs.current[idx];
      if (!btn) return;
      const cx = btn.offsetLeft + btn.offsetWidth / 2;
      const cy = btn.offsetTop + btn.offsetHeight / 2;
      const batch = Array.from({ length: particleCount }).map((_, i) => {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * wobble;
        const dist = spread * (0.45 + Math.random() * 0.55);
        const dur = animationTime + (Math.random() - 0.5) * timeVariance;
        return {
          id: `${Date.now()}-${i}-${Math.random()}`,
          x: cx,
          y: cy,
          tx: `${Math.cos(angle) * dist}px`,
          ty: `${Math.sin(angle) * dist}px`,
          dur: `${Math.max(250, dur)}ms`,
          size: 5 + Math.random() * 5,
          color: i % 2 === 0 ? '#4D8EFF' : '#D0BCFF'
        };
      });
      setParticles(batch);
      setTimeout(() => setParticles([]), animationTime + timeVariance + 50);
    };

    const handleSelect = (idx, item, evt) => {
      if (evt) evt.preventDefault();
      setActiveIndex(idx);
      spawnParticles(idx);
      if (onChange) onChange(idx, item);

      const target = document.querySelector(item.href);
      if (target) {
        isManualScrolling.current = true;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setTimeout(() => { isManualScrolling.current = false; }, 750);
      }
    };

    const blurStd = Math.max(2, Math.round(gooeyness * 10));

    return e('div', { className: 'relative inline-flex items-center' },
      // SVG Gooey Filter
      e('svg', { className: 'absolute w-0 h-0 pointer-events-none', 'aria-hidden': 'true' },
        e('defs', null,
          e('filter', { id: 'gooey-nav-filter' },
            e('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: blurStd, result: 'blur' }),
            e('feColorMatrix', {
              in: 'blur',
              mode: 'matrix',
              values: '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7',
              result: 'goo'
            }),
            e('feBlend', { in: 'SourceGraphic', in2: 'goo' })
          )
        )
      ),
      e('nav', {
        ref: navRef,
        'aria-label': 'Primary Navigation',
        className: `relative flex items-center gap-gutter-xs px-gutter-sm py-1.5 rounded-full ${frame
            ? 'bg-dark-surface-container-low/80 backdrop-blur-md border border-dark-outline-variant/60 shadow-inner'
            : ''
          }`
      },
        // Gooey Blob Layer
        e('div', {
          className: 'pointer-events-none absolute inset-0 overflow-visible',
          style: { filter: 'url(#gooey-nav-filter)' },
          'aria-hidden': 'true'
        },
          e('div', {
            className: 'absolute top-1.5 bottom-1.5 rounded-full bg-dark-primary-container',
            style: {
              left: `${pillStyle.left}px`,
              width: `${pillStyle.width}px`,
              opacity: pillStyle.opacity,
              transition: `left ${animationTime}ms cubic-bezier(0.34, 1.56, 0.64, 1), width ${animationTime * 0.8}ms cubic-bezier(0.2, 0, 0, 1)`
            }
          }),
          particles.map((p) =>
            e('span', {
              key: p.id,
              className: 'gooey-particle absolute rounded-full',
              style: {
                left: `${p.x}px`,
                top: `${p.y}px`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                '--tx': p.tx,
                '--ty': p.ty,
                '--dur': p.dur
              }
            })
          )
        ),
        // Menu Items
        items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isHovered = hoverEffect && hoveredIndex === idx && !isActive;
          return e('a', {
            key: item.href,
            ref: (el) => { itemRefs.current[idx] = el; },
            href: item.href,
            onClick: (evt) => handleSelect(idx, item, evt),
            onMouseEnter: () => setHoveredIndex(idx),
            onMouseLeave: () => setHoveredIndex(null),
            className: `relative z-10 px-gutter-md ${size === 'md' ? 'py-1.5' : 'py-2'} rounded-full font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${isActive
                ? 'text-dark-on-primary-container'
                : isHovered
                  ? 'text-dark-on-surface bg-dark-surface-container/50'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`
          }, item.label);
        })
      )
    );
  }

  // Mount GooeyNav
  const gooeyRoot = document.getElementById('gooey-nav-root');
  if (gooeyRoot) {
    const navItems = [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Portfolio', href: '#portfolio' },
      { label: 'Contact', href: '#contact' }
    ];
    ReactDOM.createRoot(gooeyRoot).render(
      e(GooeyNav, {
        items: navItems,
        initialActiveIndex: 0,
        theme: 'dark',
        size: 'md',
        frame: true,
        particleCount: 15,
        spread: 56,
        animationTime: 600,
        timeVariance: 300,
        gooeyness: 0.5,
        wobble: 0.5,
        hoverEffect: true
      })
    );
  }

  // --- 3D Glassmorphic Folder Component ---
  function Folder({
    items = [],
    label,
    description,
    icon,
    isOpen = false,
    onOpen,
    mode = 'flap',
    variant = 'glass',
    layout = 'spread',
    color = '#3d8bff',
    paperColor = '#ffffff',
    tabPosition = 'right',
    openOn = 'click',
    size = 1.3,
    frost = 0.25,
    tilt = 0.5,
    speed = 1,
    bounce = 0.4,
    peek = true,
    intro = true,
    draggable = true,
    zoomOnClick = true,
    theme = 'dark'
  }) {
    const [hovered, setHovered] = useState(false);
    const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
    const dragStart = useRef(null);

    const handlePointerDown = (evt) => {
      if (!draggable) return;
      dragStart.current = { x: evt.clientX - dragOffset.x, y: evt.clientY - dragOffset.y };
    };
    const handlePointerMove = (evt) => {
      if (!draggable || !dragStart.current) return;
      const dx = Math.max(-14, Math.min(14, evt.clientX - dragStart.current.x));
      const dy = Math.max(-10, Math.min(10, evt.clientY - dragStart.current.y));
      setDragOffset({ x: dx, y: dy });
    };
    const handlePointerUp = () => {
      dragStart.current = null;
      setDragOffset({ x: 0, y: 0 });
    };

    const flapTransform = isOpen
      ? 'rotateX(-52deg) translateY(4px)'
      : hovered
        ? `rotateX(${-22 * tilt}deg)`
        : 'rotateX(0deg)';

    const folderScale = isOpen && zoomOnClick ? 1.04 : hovered ? 1.03 : 1;

    return e('button', {
      type: 'button',
      onClick: onOpen,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => { setHovered(false); handlePointerUp(); },
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      'aria-expanded': String(isOpen),
      className: 'group w-full text-left p-gutter-lg rounded-lg bg-dark-surface-container-low/75 backdrop-blur-md interactive-card border border-dark-outline-variant/60 flex flex-col items-center gap-gutter-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary cursor-pointer'
    },
      // 3D Folder Visual Stage
      e('div', {
        className: 'folder-stage relative w-full max-w-[230px] h-40 flex items-end justify-center select-none',
        style: {
          transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) scale(${folderScale})`,
          transition: `transform ${Math.round(320 / speed)}ms cubic-bezier(0.34, ${1 + bounce}, 0.64, 1)`
        }
      },
        // Back Plate + Right Tab
        e('div', {
          className: 'relative w-full h-32 rounded-lg border border-dark-outline-variant/70 shadow-lg',
          style: {
            background: `linear-gradient(145deg, ${color}55, #171F33 85%)`
          }
        },
          // Folder Tab
          e('div', {
            className: `absolute -top-3.5 ${tabPosition === 'right' ? 'right-4' : 'left-4'} w-20 h-4 rounded-t-md border-t border-x border-dark-outline-variant/70`,
            style: { backgroundColor: `${color}77` }
          }),
          // Peeking Paper Sheets
          items.slice(0, 3).map((paper, idx) => {
            const spreadAngle = layout === 'spread' ? (idx - 1) * 7 : 0;
            const liftY = isOpen ? -28 - idx * 8 : (peek && hovered) ? -16 - idx * 6 : -6 - idx * 3;
            const shiftX = layout === 'spread' && (hovered || isOpen) ? (idx - 1) * 14 : (idx - 1) * 3;
            return e('div', {
              key: idx,
              className: 'folder-paper absolute left-3 right-3 top-0 h-20 rounded-md border border-dark-outline-variant/30 shadow-md px-3 py-1.5 flex flex-col justify-start overflow-hidden',
              style: {
                backgroundColor: paperColor,
                opacity: 1,
                transform: `translate(${shiftX}px, ${liftY}px) rotate(${hovered || isOpen ? spreadAngle : (idx - 1) * 1.5}deg)`,
                zIndex: 3 - idx
              }
            },
              e('span', { className: 'font-label text-label-md text-light-on-surface truncate' }, paper.title)
            );
          }),
          // Front Glassmorphic Flap
          e('div', {
            className: 'folder-flap absolute inset-x-0 bottom-0 h-24 rounded-lg border border-dark-primary/50 flex flex-col justify-between p-gutter-md z-10',
            style: {
              background: variant === 'glass'
                ? 'linear-gradient(160deg, rgba(23, 31, 51, 0.92), rgba(11, 19, 38, 0.96))'
                : color,
              backdropFilter: 'blur(12px)',
              transform: flapTransform,
              boxShadow: hovered ? '0 14px 28px -8px rgba(61, 139, 255, 0.35)' : '0 8px 20px -6px rgba(0, 0, 0, 0.45)'
            }
          },
            e('div', { className: 'flex items-center justify-between' },
              e('span', { className: 'material-symbols-outlined text-title-lg text-dark-primary card-icon', 'aria-hidden': 'true' }, icon),
              e('span', { className: 'font-mono text-mono-sm text-dark-on-surface' }, `${items.length} items`)
            ),
            e('div', { className: 'flex items-center justify-between' },
              e('span', { className: 'font-mono text-mono-sm text-dark-on-surface' }, 'Click to open'),
              e('span', { className: 'material-symbols-outlined text-title-md text-dark-primary', 'aria-hidden': 'true' }, 'arrow_outward')
            )
          )
        )
      ),
      // Label & Short Description below Folder
      e('div', { className: 'w-full text-center flex flex-col gap-gutter-xs' },
        e('h3', { className: 'font-headline text-headline-md text-dark-on-surface group-hover:text-dark-primary transition-colors' }, label),
        e('p', { className: 'font-body text-body-md text-dark-on-surface-variant text-pretty' }, description)
      )
    );
  }

  // --- Folder Content Views ---
  function SkillsFolderContent() {
    const categories = [
      {
        title: 'Programming Languages',
        icon: 'code',
        items: [
          { name: 'Python', icon: 'terminal' },
          { name: 'PHP', icon: 'php' },
          { name: 'JavaScript', icon: 'javascript' },
          { name: 'HTML', icon: 'html' },
          { name: 'CSS', icon: 'css' },
        ]
      },
      {
        title: 'Framework & Styling',
        icon: 'layers',
        items: [{ name: 'Tailwind CSS', icon: 'palette' }]
      },
      {
        title: 'Database',
        icon: 'database',
        items: [{ name: 'MySQL', icon: 'storage' }]
      },
      {
        title: 'Tools & Platforms',
        icon: 'build',
        items: [
          { name: 'Git & GitHub', icon: 'commit' },
          { name: 'Docker', icon: 'deployed_code' },
          { name: 'Linux', icon: 'dns' },
          { name: 'XAMPP', icon: 'hub' },
          { name: 'Google Colab', icon: 'analytics' },
          { name: 'Microsoft Office', icon: 'article' },
          { name: 'Canva', icon: 'brush' },
          { name: 'Mikrotik', icon: 'router' }
        ]
      }
    ];

    return e('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch' },
      categories.map((cat, idx) =>
        e('div', {
          key: cat.title,
          className: `${idx === 3 ? 'md:col-span-2' : ''} p-gutter-lg rounded-lg bg-dark-surface-container-low/80 backdrop-blur-md interactive-card border border-dark-outline-variant/60 flex flex-col gap-gutter-md`
        },
          e('div', { className: 'flex items-center gap-gutter-sm' },
            e('span', { className: 'material-symbols-outlined text-title-lg text-dark-primary card-icon', 'aria-hidden': 'true' }, cat.icon),
            e('h4', { className: 'font-title text-title-md text-dark-on-surface' }, cat.title)
          ),
          e('div', { className: `grid ${idx === 3 ? 'grid-cols-2 sm:grid-cols-4' : idx === 0 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'} gap-gutter-sm` },
            cat.items.map((sk) =>
              e('div', {
                key: sk.name,
                className: 'flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-dark-surface-container border border-dark-outline-variant/40 hover:border-electric-blue/70 hover:-translate-y-0.5 transition-all duration-state-change'
              },
                e('span', { className: 'material-symbols-outlined text-title-md text-dark-primary', 'aria-hidden': 'true' }, sk.icon),
                e('span', { className: 'font-label text-label-lg text-dark-on-surface' }, sk.name)
              )
            )
          )
        )
      )
    );
  }

  function ProjectsFolderContent() {
    const projects = [
      {
        key: 'sarpras',
        code: 'Project 01',
        category: 'Web & Database',
        title: 'Sistem Informasi Manajemen Sarana dan Prasarana SDN 1 Wonomulyo',
        desc: 'Aplikasi web manajemen aset sekolah untuk menggantikan proses pencatatan inventaris manual.',
        img: 'assets/sarpras-2.png',
        stack: ['PHP', 'MySQL', 'PDO', 'FPDF', 'XAMPP'],
        features: ['CRUD data aset', 'Peminjaman & pengembalian', 'Laporan inventaris PDF'],
        github: 'https://github.com/019RahmanAbrorZati'
      },
      {
        key: 'skypulse',
        code: 'Project 02',
        category: 'API Dashboard',
        title: 'SkyPulse — Weather Dashboard',
        desc: 'Dashboard cuaca berbasis web yang menyediakan informasi kondisi cuaca terkini, prakiraan 24 jam, dan prakiraan 7 hari.',
        img: 'assets/skypulse-1.jpg',
        stack: ['HTML', 'CSS', 'JavaScript', 'Open-Meteo API'],
        features: ['Pencarian kota & deteksi lokasi', 'Grafik suhu 24 jam', 'UV, hujan, angin & matahari'],
        github: 'https://github.com/019RahmanAbrorZati/Dashboard-Cuaca'
      },
      {
        key: 'papanskor',
        code: 'Project 03',
        category: 'Interactive Web',
        title: 'Papan Skor Arena',
        desc: 'Aplikasi papan skor pertandingan berbasis web untuk futsal, sepak bola, basket, dan bulu tangkis.',
        img: 'assets/papanskor-1.jpg',
        stack: ['HTML', 'CSS', 'JavaScript'],
        features: ['Multi mode olahraga', 'Kustomisasi tim & aturan skor', 'Undo, reset & local storage'],
        github: 'https://github.com/019RahmanAbrorZati/Papan-Skor-Arena'
      },
      {
        key: 'nike',
        code: 'Project 04',
        category: 'E-Commerce Platform',
        title: 'Nike Signature — Website E-Commerce',
        desc: 'Platform e-commerce penjualan sepatu berbasis web bersama tim (mata kuliah PBP) menggunakan PHP 8.2 dan MySQL.',
        img: 'assets/nike-1.jpg',
        stack: ['PHP 8.2', 'MySQL', 'JavaScript', 'Tailwind CSS', 'cPanel'],
        features: ['Katalog, wishlist & keranjang belanja', 'Checkout QR Code E-Wallet & pelacakan pesanan', 'Dashboard admin produk, pesanan & pengguna'],
        github: 'https://github.com/019RahmanAbrorZati'
      }
    ];

    return e('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch' },
      projects.map((p) =>
        e('article', {
          key: p.key,
          className: 'group h-full flex flex-col rounded-lg overflow-hidden bg-dark-surface-container/80 backdrop-blur-md interactive-card border border-dark-outline-variant/60'
        },
          e('div', { className: 'relative aspect-video overflow-hidden bg-dark-surface-container-lowest' },
            e('img', {
              src: p.img,
              alt: `Preview ${p.title}`,
              className: 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter ease-surface-enter'
            })
          ),
          e('div', { className: 'p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-md' },
            e('div', { className: 'flex flex-col gap-gutter-sm' },
              e('div', { className: 'flex items-center justify-between gap-gutter-sm' },
                e('span', { className: 'font-mono text-mono-sm text-electric-blue' }, p.code),
                e('span', { className: 'px-gutter-sm py-0.5 rounded-full bg-dark-surface-container-high font-label text-label-md text-dark-secondary' }, p.category)
              ),
              e('h4', { className: 'font-title text-title-md text-dark-on-surface' }, p.title),
              e('p', { className: 'font-body text-body-md text-dark-on-surface-variant text-pretty' }, p.desc),
              e('ul', { className: 'flex flex-col gap-1 font-body text-label-md text-dark-on-surface-variant' },
                p.features.map((ft) => e('li', { key: ft, className: 'flex items-center gap-1.5' },
                  e('span', { className: 'text-electric-blue' }, '•'),
                  e('span', null, ft)
                ))
              ),
              e('div', { className: 'flex flex-wrap gap-gutter-xs pt-1' },
                p.stack.map((tech) =>
                  e('span', { key: tech, className: 'px-gutter-sm py-1 rounded-sm bg-dark-surface-container-high font-mono text-mono-sm text-dark-primary' }, tech)
                )
              )
            ),
            e('div', { className: 'flex items-center gap-gutter-sm pt-gutter-md border-t border-dark-outline-variant/40' },
              e('button', {
                type: 'button',
                onClick: () => openProjectModal(p.key),
                className: 'flex-1 inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container font-label text-label-lg hover:bg-dark-primary transition-colors duration-state-change'
              },
                e('span', { className: 'material-symbols-outlined text-title-md', 'aria-hidden': 'true' }, 'visibility'),
                e('span', null, 'View Details')
              ),
              e('a', {
                href: p.github,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:border-electric-blue transition-colors duration-state-change'
              },
                e('span', { className: 'material-symbols-outlined text-title-md', 'aria-hidden': 'true' }, 'code'),
                e('span', null, 'GitHub')
              )
            )
          )
        )
      )
    );
  }

  function ExperienceFolderContent() {
    const experiences = [
      {
        org: 'SDN 1 Wonomulyo — Program KKNT UNESA',
        role: 'Backend & Database Developer, Sie Acara',
        period: 'Agustus 2026 – September 2026',
        accent: 'blue',
        tasks: [
          'Mengembangkan sistem informasi manajemen aset sekolah.',
          'Melakukan analisis kebutuhan sistem.',
          'Merancang ERD, CDM, PDM, Use Case, dan Activity Diagram.',
          'Mengembangkan backend menggunakan PHP Native dan MySQL.',
          'Membuat fitur laporan PDF.',
          'Melakukan pengujian sistem dan User Acceptance Testing.',
          'Melakukan deployment menggunakan XAMPP.',
          'Memberikan pelatihan dan dokumentasi kepada pengguna.'
        ]
      },
      {
        org: 'Festival Kebangsaan Gema Kampus Seri 7',
        role: 'Floor Division — Ekspresi Kita',
        period: 'Mei 2026',
        accent: 'violet',
        tasks: [
          'Mengoordinasikan jalannya acara Ekspresi Kita.',
          'Memastikan perpindahan sesi berjalan sesuai rundown.',
          'Membantu koordinasi kebutuhan peserta.'
        ]
      },
      {
        org: 'IPNU Ranting Rejeni',
        role: 'Secretary',
        period: 'Maret 2024 – Maret 2026',
        accent: 'blue',
        tasks: [
          'Mengelola administrasi dan pengarsipan dokumen.',
          'Menyusun notulensi dan laporan kegiatan.',
          'Mengatur agenda dan undangan rapat.',
          'Melakukan koordinasi antar pengurus.'
        ]
      },
      {
        org: 'PT Telkom Indonesia',
        role: 'Data Management',
        period: 'Januari 2023 – Juli 2023',
        accent: 'violet',
        tasks: [
          'Memeriksa dan memvalidasi data pelanggan.',
          'Memperbarui data ODP (Optical Distribution Point).',
          'Merekap data pelanggan untuk pelaporan.'
        ]
      },
      {
        org: 'IPNU Ranting Rejeni',
        role: 'Organization Department Coordinator',
        period: 'Februari 2022 – Maret 2024',
        accent: 'blue',
        tasks: [
          'Mengoordinasikan departemen organisasi.',
          'Mengelola pendataan anggota.',
          'Membagi tugas kepada anggota.',
          'Memantau pelaksanaan program kerja.'
        ]
      }
    ];

    return e('div', { className: 'relative pl-6 sm:pl-8 border-l-2 border-dark-outline-variant/60 flex flex-col gap-gutter-lg' },
      experiences.map((exp, idx) =>
        e('div', { key: `${exp.org}-${idx}`, className: 'relative' },
          e('div', {
            className: `absolute -left-[35px] sm:-left-[43px] top-6 w-5 h-5 rounded-full bg-dark-background border-2 ${exp.accent === 'blue' ? 'border-electric-blue' : 'border-violet-accent'} flex items-center justify-center`
          },
            e('span', { className: `w-2 h-2 rounded-full ${exp.accent === 'blue' ? 'bg-electric-blue' : 'bg-violet-accent'}` })
          ),
          e('article', {
            className: 'p-gutter-lg rounded-lg bg-dark-surface-container/75 backdrop-blur-md interactive-card border border-dark-outline-variant/60'
          },
            e('div', { className: 'flex flex-col md:flex-row md:items-start md:justify-between gap-gutter-sm mb-gutter-md' },
              e('div', null,
                e('h4', { className: 'font-title text-title-lg text-dark-on-surface' }, exp.org),
                e('p', { className: `font-label text-label-lg ${exp.accent === 'blue' ? 'text-dark-primary' : 'text-dark-secondary'}` }, exp.role)
              ),
              e('span', { className: 'self-start px-gutter-md py-1 rounded-full bg-dark-surface-container-high border border-dark-outline-variant/60 font-mono text-mono-sm text-dark-primary shrink-0' }, exp.period)
            ),
            e('ul', { className: `grid grid-cols-1 ${exp.tasks.length > 3 ? 'md:grid-cols-2' : ''} gap-gutter-xs font-body text-body-md text-dark-on-surface-variant` },
              exp.tasks.map((t) =>
                e('li', { key: t, className: 'flex items-start gap-gutter-xs' },
                  e('span', { className: exp.accent === 'blue' ? 'text-electric-blue' : 'text-violet-accent' }, '•'),
                  e('span', null, t)
                )
              )
            )
          )
        )
      )
    );
  }

  // --- Portfolio Interactive Folder System ---
  function PortfolioFolderSystem() {
    const [activeFolder, setActiveFolder] = useState(null);

    const folders = [
      {
        id: 'skills',
        label: 'Skills',
        description: 'Bahasa pemrograman, framework, database, dan tools yang saya kuasai.',
        icon: 'terminal',
        items: [
          { title: 'Programming Languages' },
          { title: 'Frameworks & Styling' },
          { title: 'Database' },
          { title: 'Tools & Platforms' }
        ]
      },
      {
        id: 'projects',
        label: 'Projects',
        description: 'Empat proyek unggulan sistem web, platform e-commerce, dashboard API, dan aplikasi interaktif.',
        icon: 'folder_special',
        items: [
          { title: 'Sistem Informasi Manajemen Aset' },
          { title: 'SkyPulse Weather Dashboard' },
          { title: 'Papan Skor Arena' },
          { title: 'Nike Signature E-Commerce' }
        ]
      },
      {
        id: 'experience',
        label: 'Experience',
        description: 'Pengalaman magang industri, KKNT UNESA, organisasi, dan kepanitiaan.',
        icon: 'work_history',
        items: [
          { title: 'PT Telkom Indonesia' },
          { title: 'SDN 1 Wonomulyo' },
          { title: 'IPNU Ranting Rejeni' },
          { title: 'Festival Kebangsaan Gema Kampus' }
        ]
      }
    ];

    if (!activeFolder) {
      return e('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch' },
        folders.map((f) =>
          e(Folder, {
            key: f.id,
            items: f.items,
            label: f.label,
            description: f.description,
            icon: f.icon,
            isOpen: false,
            onOpen: () => setActiveFolder(f.id),
            mode: 'flap',
            variant: 'glass',
            layout: 'spread',
            color: '#3d8bff',
            paperColor: '#ffffff',
            tabPosition: 'right',
            openOn: 'click',
            size: 1.3,
            frost: 0.25,
            tilt: 0.5,
            speed: 1,
            bounce: 0.4,
            peek: true,
            intro: true,
            draggable: true,
            zoomOnClick: true,
            theme: 'dark'
          })
        )
      );
    }

    const currentFolder = folders.find((f) => f.id === activeFolder);

    return e('div', { className: 'folder-panel-enter flex flex-col gap-gutter-xl' },
      // Top Controls: Back to 3 Folders + Quick Folder Switcher
      e('div', { className: 'flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md rounded-lg bg-dark-surface-container-low/80 backdrop-blur-md border border-dark-outline-variant/60' },
        e('button', {
          type: 'button',
          onClick: () => setActiveFolder(null),
          className: 'inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-md bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:border-electric-blue transition-colors duration-state-change cursor-pointer'
        },
          e('span', { className: 'material-symbols-outlined text-title-md', 'aria-hidden': 'true' }, 'arrow_back'),
          e('span', null, 'Kembali ke Folder')
        ),
        e('div', { className: 'flex flex-wrap items-center gap-gutter-xs' },
          folders.map((f) =>
            e('button', {
              key: f.id,
              type: 'button',
              onClick: () => setActiveFolder(f.id),
              className: `inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md font-label text-label-lg transition-colors duration-state-change cursor-pointer ${activeFolder === f.id
                  ? 'bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container'
                  : 'bg-dark-surface-container text-dark-on-surface-variant hover:text-dark-on-surface'
                }`
            },
              e('span', { className: 'material-symbols-outlined text-title-md', 'aria-hidden': 'true' }, f.icon),
              e('span', null, f.label)
            )
          )
        )
      ),
      // Active Folder Header
      e('div', { className: 'flex flex-col gap-gutter-xs' },
        e('h3', { className: 'font-headline text-headline-md text-dark-on-surface' }, currentFolder.label),
        e('p', { className: 'font-body text-body-md text-dark-on-surface-variant' }, currentFolder.description)
      ),
      // Active Folder Content
      activeFolder === 'skills'
        ? e(SkillsFolderContent)
        : activeFolder === 'projects'
          ? e(ProjectsFolderContent)
          : e(ExperienceFolderContent)
    );
  }

  const folderRoot = document.getElementById('portfolio-folders-root');
  if (folderRoot) {
    ReactDOM.createRoot(folderRoot).render(e(PortfolioFolderSystem));
  }
})();

// 9. Interactive Particle Constellation Background
(function initParticleBackground() {
  const canvas = document.getElementById('bg-particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let animationFrameId = null;
  let particles = [];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const mouse = { x: null, y: null, radius: 160 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  }, { passive: true });

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    createParticles();
  }

  const colors = [
    'rgba(59, 130, 246, ',   // electric-blue
    'rgba(139, 92, 246, ',  // violet-accent
    'rgba(56, 189, 248, ',  // cyan
    'rgba(167, 139, 250, '  // light violet
  ];

  function createParticles() {
    particles = [];
    const count = Math.min(65, Math.max(30, Math.floor((width * height) / 22000)));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1.2,
        baseAlpha: Math.random() * 0.45 + 0.25,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseOffset: Math.random() * Math.PI * 2,
        colorPrefix: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  let time = 0;
  function animate() {
    time += 0.02;
    ctx.clearRect(0, 0, width, height);

    const maxDist = 125;
    const maxDistSq = maxDist * maxDist;

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.18;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99, 155, 255, ${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;

      // Wrap edges
      if (p.x < -10) p.x = width + 10;
      else if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      else if (p.y > height + 10) p.y = -10;

      // Mouse repulsion/interaction
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < mouse.radius && mDist > 0) {
          const force = (1 - mDist / mouse.radius) * 1.5;
          p.x += (mdx / mDist) * force;
          p.y += (mdy / mDist) * force;
        }
      }

      // Shimmer/pulse alpha
      const currentAlpha = p.baseAlpha + Math.sin(time * p.pulseSpeed * 60 + p.pulseOffset) * 0.15;
      const safeAlpha = Math.max(0.12, Math.min(0.85, currentAlpha));

      // Draw particle dot with glow
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p.colorPrefix}${safeAlpha})`;
      ctx.shadowColor = `${p.colorPrefix}0.85)`;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  // Handle visibility change to save CPU
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    } else {
      animationFrameId = requestAnimationFrame(animate);
    }
  });

  window.addEventListener('resize', resize);
  resize();
  animationFrameId = requestAnimationFrame(animate);
})();

// 10. Logo RAZ Count-Up Animation
(function initLogoCountUp() {
  const container = document.getElementById('logo-counter');
  const dot = document.getElementById('logo-dot');
  if (!container) return;

  const digits = container.querySelectorAll('.logo-digit');
  if (digits.length === 0) return;

  // Sequences counting up from digits '0' through intermediate symbols to final letters 'R', 'A', 'Z'
  const sequences = [
    // Slot 1 -> R
    ['0', '1', '3', '5', '7', '9', 'B', 'E', 'H', 'L', 'P', 'R'],
    // Slot 2 -> A
    ['0', '2', '4', '6', '8', '9', 'C', 'F', 'J', 'M', 'A'],
    // Slot 3 -> Z
    ['0', '2', '5', '7', '9', 'D', 'H', 'L', 'P', 'T', 'W', 'Z']
  ];

  let isRunning = false;

  function runCountUp() {
    if (isRunning) return;
    isRunning = true;

    digits.forEach((digit, index) => {
      const seq = sequences[index] || ['0', '5', digit.dataset.target || digit.textContent];
      const targetChar = digit.dataset.target || seq[seq.length - 1];
      let step = 0;

      digit.classList.remove('locked');
      digit.classList.add('counting');

      // Staggered interval timing per column for organic mechanical counter feel
      const intervalTime = 42 + index * 8; // ~42ms, ~50ms, ~58ms
      const timer = setInterval(() => {
        digit.textContent = seq[step];
        step++;

        if (step >= seq.length) {
          clearInterval(timer);
          digit.textContent = targetChar;
          digit.classList.remove('counting');
          digit.classList.add('locked');

          // When last digit locks, pulse the dot and release running flag
          if (index === digits.length - 1) {
            if (dot) {
              dot.classList.add('logo-dot-ping');
              setTimeout(() => dot.classList.remove('logo-dot-ping'), 450);
            }
            setTimeout(() => {
              isRunning = false;
            }, 500);
          }
        }
      }, intervalTime);
    });
  }

  // Trigger on initial page load (with small 400ms delay for smooth entrance)
  setTimeout(runCountUp, 400);

  // Trigger periodically "setiap beberapa saat" (every 8.5 seconds)
  let countUpInterval = setInterval(() => {
    if (!document.hidden) {
      runCountUp();
    }
  }, 8500);

  // Trigger on hover for interactive tactile feel
  const logoLink = document.getElementById('site-logo');
  if (logoLink) {
    logoLink.addEventListener('mouseenter', () => {
      runCountUp();
    });
  }

  // Pause timer when tab is hidden to conserve resources
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearInterval(countUpInterval);
    } else {
      clearInterval(countUpInterval);
      countUpInterval = setInterval(() => {
        if (!document.hidden) runCountUp();
      }, 8500);
    }
  });
})();
