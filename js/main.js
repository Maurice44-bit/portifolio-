/* ===========================
   MAIN JAVASCRIPT
   =========================== */

// ─── Navbar scroll effect ────────────────────────────────
const navbar = document.querySelector('.navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar && navbar.classList.add('scrolled');
    backToTop && backToTop.classList.add('visible');
  } else {
    navbar && navbar.classList.remove('scrolled');
    backToTop && backToTop.classList.remove('visible');
  }
  highlightActiveNav();
});

// ─── Back to top ─────────────────────────────────────────
backToTop && backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Hamburger Menu ──────────────────────────────────────
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

hamburger && hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileNav && mobileNav.classList.toggle('open');
});

// Close mobile nav on link click
document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger && hamburger.classList.remove('active');
    mobileNav && mobileNav.classList.remove('open');
  });
});

// Close mobile nav on outside click
document.addEventListener('click', (e) => {
  if (mobileNav && mobileNav.classList.contains('open')) {
    if (!mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
    }
  }
});

// ─── Theme Toggle ────────────────────────────────────────
const themeBtn = document.querySelectorAll('.theme-toggle');
const body = document.body;

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light-mode');
}

themeBtn.forEach(btn => {
  btn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    updateThemeIcons();
  });
});

function updateThemeIcons() {
  const isLight = body.classList.contains('light-mode');
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.textContent = isLight ? '🌙' : '☀️';
    btn.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
  });
}
updateThemeIcons();

// ─── Active nav highlight ─────────────────────────────────
function highlightActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

// ─── Scroll Reveal ───────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── Skill Bar Animation ─────────────────────────────────
const skillBarsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fills = entry.target.querySelectorAll('.skill-bar-fill');
      fills.forEach(fill => {
        const width = fill.getAttribute('data-width');
        fill.style.width = width + '%';
      });
      skillBarsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

const skillBarsSection = document.querySelector('.skill-bars');
skillBarsSection && skillBarsObserver.observe(skillBarsSection);

// ─── Testimonial Slider ───────────────────────────────────
function initSlider() {
  const track = document.querySelector('.slider-track');
  if (!track) return;
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  let current = 0;
  let autoplayTimer;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn && prevBtn.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  nextBtn && nextBtn.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });
  dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); resetAutoplay(); }));

  function startAutoplay() {
    autoplayTimer = setInterval(() => goTo(current + 1), 4500);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  goTo(0);
  startAutoplay();
}
initSlider();

// ─── Gallery Filter + Modal ───────────────────────────────
function initGallery() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('galleryModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');

  // Filter
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = '';
          item.style.animation = 'fadeInUp 0.4s ease';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Modal
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      if (!modal) return;
      const img = item.querySelector('img');
      const h4 = item.querySelector('.gallery-overlay h4');
      const p = item.querySelector('.gallery-overlay p');
      modalImg && (modalImg.src = img.src);
      modalImg && (modalImg.alt = img.alt);
      modalTitle && (modalTitle.textContent = h4 ? h4.textContent : '');
      modalDesc && (modalDesc.textContent = p ? p.textContent : '');
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal && modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose && modalClose.addEventListener('click', closeModal);
  modal && modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}
initGallery();

// ─── Real-time Clock ─────────────────────────────────────
function initClock() {
  const clockEl = document.getElementById('clock');
  const dateEl = document.getElementById('clock-date');
  const greetEl = document.getElementById('clock-greeting');
  if (!clockEl) return;

  function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `${h}:${m}:${s}`;

    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    if (dateEl) {
      dateEl.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    }

    if (greetEl) {
      const hr = now.getHours();
      let greeting = hr < 12 ? '🌅 Good Morning' : hr < 17 ? '☀️ Good Afternoon' : '🌙 Good Evening';
      greetEl.textContent = greeting + ', Visitor!';
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}
initClock();

// ─── Contact Form Validation ─────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  function validateField(input) {
    const group = input.closest('.form-group');
    if (!group) return true;
    const value = input.value.trim();
    let valid = true;

    if (input.hasAttribute('required') && !value) {
      valid = false;
    } else if (input.type === 'email' && value) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      valid = re.test(value);
    } else if (input.id === 'phone' && value) {
      const re = /^[\+\d\s\-\(\)]{7,15}$/;
      valid = re.test(value);
    }

    group.classList.toggle('invalid', !valid);
    return valid;
  }

  // Live validation
  form.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('invalid')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;
    form.querySelectorAll('input[required], textarea[required], select[required]').forEach(input => {
      if (!validateField(input)) allValid = false;
    });

    if (allValid) {
      // Simulate submission
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        form.style.display = 'none';
        const success = document.getElementById('formSuccess');
        if (success) success.style.display = 'block';
      }, 1500);
    }
  });
}
initContactForm();

// ─── Blog search ─────────────────────────────────────────
function initBlogSearch() {
  const searchBtn = document.querySelector('.search-form button');
  const searchInput = document.querySelector('.search-form input');
  if (!searchBtn || !searchInput) return;

  searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) return;
    const posts = document.querySelectorAll('.blog-card');
    posts.forEach(post => {
      const text = post.textContent.toLowerCase();
      post.style.display = text.includes(query) ? '' : 'none';
    });
  });

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
  });

  // Reset on empty
  searchInput.addEventListener('input', () => {
    if (!searchInput.value.trim()) {
      document.querySelectorAll('.blog-card').forEach(p => p.style.display = '');
    }
  });
}
initBlogSearch();

// ─── Mark active page nav link ────────────────────────────
(function markActivePage() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === filename || (filename === 'index.html' && href === '#home')) {
      link.classList.add('active');
    }
  });
})();
