/**
 * SMA Nusantara Cendekia - Interactive Scripts
 * Mencakup: Dark Mode Toggle, Menu Hamburger, Counter Animation,
 * Filter Berita, Modal Program, Lightbox Galeri, dan Validasi Form PPDB.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. DARK MODE TOGGLE (Dengan penyimpanan localStorage)
     ======================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  /* ========================================================================
     2. MENU HAMBURGER RESPONSIF
     ======================================================================== */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Tutup menu saat link diklik pada tampilan mobile
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ========================================================================
     3. ANIMASI ANGKA BERJALAN (Counter Animation saat terlihat di layar)
     ======================================================================== */
  const statsSection = document.getElementById('statsSection');
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  let counterAnimated = false;

  const animateCounters = () => {
    statNumbers.forEach((el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1600; // ms
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(eased * target);

        el.textContent = currentVal.toLocaleString('id-ID') + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          el.textContent = target.toLocaleString('id-ID') + suffix;
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !counterAnimated) {
          counterAnimated = true;
          animateCounters();
        }
      });
    },
    { threshold: 0.3 }
  );

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  /* ========================================================================
     4. FILTER BERITA DINAMIS
     ======================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const beritaCards = document.querySelectorAll('.berita-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Perbarui status tombol aktif
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      beritaCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'semua' || category === filterValue) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ========================================================================
     5. MODAL DETAIL PROGRAM UNGGULAN
     ======================================================================== */
  const programData = {
    sains: {
      category: 'Sains & Teknologi',
      title: 'Program Unggulan Sains & Teknologi',
      desc: 'Dirancang untuk siswa yang memiliki minat tinggi pada riset ilmiah, pemrograman, dan rekayasa teknologi.',
      points: [
        'Pembinaan intensif Olimpiade Sains Nasional (OSN) Matematika, Fisika, Kimia, Biologi, & Informatika.',
        'Laboratorium Robotik, IoT, dan Kecerdasan Buatan (AI).',
        'Pendampingan karya tulis ilmiah menuju kompetisi tingkat nasional & internasional.'
      ]
    },
    bahasa: {
      category: 'Bahasa & Literasi',
      title: 'Program Unggulan Bahasa & Literasi',
      desc: 'Membekali siswa dengan kemampuan komunikasi global serta budaya literasi kritis dan kreatif.',
      points: [
        'Kelas Bilingual dan persiapan sertifikasi TOEFL / IELTS.',
        'Klub Debat Bahasa Inggris & Model United Nations (MUN).',
        'Penerbitan majalah sekolah dan pelatihan jurnalistik digital.'
      ]
    },
    seni: {
      category: 'Seni & Olahraga',
      title: 'Program Unggulan Seni & Olahraga',
      desc: 'Wadah ekspresi bakat non-akademik untuk membentuk pribadi yang sehat, sportif, dan berjiwa seni.',
      points: [
        'Ekstrakurikuler Basket, Futsal, Bulu Tangkis, dan Atletik dengan pelatih profesional.',
        'Studio Musik, Paduan Suara, Tari Tradisional, dan Teater.',
        'Kelas Desain Grafis, Fotografi, dan Sinematografi.'
      ]
    },
    wirausaha: {
      category: 'Kewirausahaan',
      title: 'Program Unggulan Kewirausahaan',
      desc: 'Menumbuhkan jiwa kemandirian, kreativitas bisnis, dan kepemimpinan sejak bangku sekolah.',
      points: [
        'Inkubator bisnis siswa (Student Company) bekerja sama dengan praktisi industri.',
        'Pelatihan Digital Marketing, E-Commerce, dan Manajemen Keuangan.',
        'Pameran karya dan bazar kewirausahaan tahunan.'
      ]
    }
  };

  const programModal = document.getElementById('programModal');
  const closeProgramModal = document.getElementById('closeProgramModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const modalCtaBtn = document.getElementById('modalCtaBtn');

  const openProgramModal = (key) => {
    const data = programData[key];
    if (!data) return;

    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;
    modalList.innerHTML = data.points.map((pt) => `<li>${pt}</li>`).join('');

    programModal.classList.add('open');
    programModal.setAttribute('aria-hidden', 'false');
  };

  document.querySelectorAll('.program-card').forEach((card) => {
    card.addEventListener('click', () => {
      openProgramModal(card.getAttribute('data-program'));
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProgramModal(card.getAttribute('data-program'));
      }
    });
  });

  const closeAllModals = () => {
    programModal.classList.remove('open');
    programModal.setAttribute('aria-hidden', 'true');
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  };

  closeProgramModal.addEventListener('click', closeAllModals);
  modalCtaBtn.addEventListener('click', closeAllModals);
  programModal.addEventListener('click', (e) => {
    if (e.target === programModal) closeAllModals();
  });

  /* ========================================================================
     6. LIGHTBOX GALERI KEGIATAN
     ======================================================================== */
  const lightboxModal = document.getElementById('lightboxModal');
  const closeLightbox = document.getElementById('closeLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  const openLightbox = (imgSrc, title) => {
    lightboxImg.src = imgSrc;
    lightboxImg.alt = title;
    lightboxCaption.textContent = title;
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  };

  document.querySelectorAll('.galeri-item').forEach((item) => {
    item.addEventListener('click', () => {
      openLightbox(item.getAttribute('data-img'), item.getAttribute('data-title'));
    });
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item.getAttribute('data-img'), item.getAttribute('data-title'));
      }
    });
  });

  closeLightbox.addEventListener('click', closeAllModals);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeAllModals();
  });

  // Tutup modal / lightbox dengan tombol Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  /* ========================================================================
     7. VALIDASI FORMULIR KONTAK & PPDB SINGKAT
     ======================================================================== */
  const ppdbForm = document.getElementById('ppdbForm');
  const formStatus = document.getElementById('formStatus');

  ppdbForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const telepon = document.getElementById('telepon').value.trim();
    const pesan = document.getElementById('pesan').value.trim();

    const errorNama = document.getElementById('errorNama');
    const errorEmail = document.getElementById('errorEmail');
    const errorTelepon = document.getElementById('errorTelepon');
    const errorPesan = document.getElementById('errorPesan');

    // Reset pesan error
    errorNama.textContent = '';
    errorEmail.textContent = '';
    errorTelepon.textContent = '';
    errorPesan.textContent = '';
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    let isValid = true;

    if (nama.length < 3) {
      errorNama.textContent = 'Nama lengkap minimal 3 karakter.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorEmail.textContent = 'Masukkan alamat email yang valid.';
      isValid = false;
    }

    const phoneRegex = /^[0-9+\-\s]{9,15}$/;
    if (!phoneRegex.test(telepon)) {
      errorTelepon.textContent = 'Masukkan nomor WhatsApp yang valid (9–15 digit).';
      isValid = false;
    }

    if (pesan.length < 10) {
      errorPesan.textContent = 'Tuliskan pertanyaan minimal 10 karakter.';
      isValid = false;
    }

    if (isValid) {
      formStatus.classList.add('success');
      formStatus.textContent = `Terima kasih, ${nama}! Pesan Anda telah kami terima. Tim PPDB kami akan menghubungi Anda melalui WhatsApp atau email dalam 1x24 jam.`;
      ppdbForm.reset();
    }
  });
});

