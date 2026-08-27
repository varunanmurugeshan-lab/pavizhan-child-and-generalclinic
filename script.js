/**
 * Pavizhan Child & General Clinic — script.js
 */

document.addEventListener('DOMContentLoaded', () => {
  initAOS();
});

/* ============================================================
   EMERGENCY BANNER CLOSE
   ============================================================ */
const bannerClose = document.getElementById('bannerClose');
const emergencyBanner = document.getElementById('emergencyBanner');
if (bannerClose && emergencyBanner) {
  bannerClose.addEventListener('click', () => {
    emergencyBanner.style.transition = 'max-height 0.3s ease, opacity 0.3s ease, padding 0.3s ease';
    emergencyBanner.style.opacity = '0';
    emergencyBanner.style.maxHeight = '0';
    emergencyBanner.style.padding = '0';
    emergencyBanner.style.overflow = 'hidden';
    setTimeout(() => emergencyBanner.remove(), 350);
  });
}

/* ============================================================
   STICKY NAVBAR + ACTIVE LINK + BACK TO TOP
   ============================================================ */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  // Scrolled shadow
  navbar.classList.toggle('scrolled', window.scrollY > 40);

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });

  // Back to top visibility
  if (backToTopBtn) {
    backToTopBtn.classList.toggle('visible', window.scrollY > 400);
  }

  // Animate on scroll
  checkAOS();
}, { passive: true });

/* ============================================================
   MOBILE NAV
   ============================================================ */
const hamburger    = document.getElementById('hamburger');
const navLinksMenu = document.getElementById('navLinks');

if (hamburger && navLinksMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinksMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinksMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinksMenu.classList.contains('open')) closeNav();
  });
}

function closeNav() {
  navLinksMenu.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ============================================================
   SMOOTH SCROLL
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
    }
  });
});

/* ============================================================
   BACK TO TOP
   ============================================================ */
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   GALLERY LIGHTBOX
   ============================================================ */
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

if (lightbox && lightboxImg && lightboxClose) {
  document.querySelectorAll('.gallery-img-wrap').forEach(wrap => {
    wrap.addEventListener('click', () => {
      const img = wrap.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
  if (lightbox) { lightbox.classList.remove('active'); document.body.style.overflow = ''; }
}

/* ============================================================
   ANIMATE ON SCROLL
   ============================================================ */
function initAOS() { checkAOS(); }

function checkAOS() {
  const elements = document.querySelectorAll('[data-aos]');
  const winH = window.innerHeight;
  elements.forEach(el => {
    if (el.getBoundingClientRect().top < winH - 60) {
      const delay = parseInt(el.getAttribute('data-aos-delay') || '0', 10);
      setTimeout(() => el.classList.add('aos-animate'), delay);
    }
  });
}
