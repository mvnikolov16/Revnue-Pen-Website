// ========================================
// Revenue Pen — Premium Scripts
// ========================================

// --- Mobile Menu Toggle ---
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenuBtn.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuBtn.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// --- Navbar scroll effect ---
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
}, { passive: true });

// --- FAQ Accordion ---
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

    if (!isActive) {
      item.classList.add('active');
    }

    document.querySelectorAll('.faq-question').forEach(q => {
      q.setAttribute('aria-expanded', q.parentElement.classList.contains('active'));
    });
  });
});

// --- Scroll Reveal Animations ---
function setupRevealAnimations() {
  // Section titles and subtitles
  document.querySelectorAll('.section-title, .section-subtitle, .about-title').forEach(el => {
    if (!el.closest('.hero')) el.classList.add('reveal');
  });

  // Cards with staggered reveal
  document.querySelectorAll('.pain-grid, .features-grid, .inaction-list, .faq-list').forEach(el => {
    el.classList.add('reveal-stagger');
  });

  // Individual items
  document.querySelectorAll('.solution-callout, .btn-leverage, .video-description').forEach(el => {
    el.classList.add('reveal');
  });

  // Video wrappers scale up
  document.querySelectorAll('.video-wrapper, .about-video-wrapper').forEach(el => {
    el.classList.add('reveal-scale');
  });

  // About section: video slides from left, text from right
  const aboutVideo = document.querySelector('.about-layout .about-video-wrapper');
  const aboutText = document.querySelector('.about-layout .about-text');
  if (aboutVideo) {
    aboutVideo.classList.remove('reveal-scale');
    aboutVideo.classList.add('reveal-left');
  }
  if (aboutText) aboutText.classList.add('reveal-right');

  // CTA section elements
  document.querySelectorAll('.cta-label, .cta-title, .cta-subtitle, .btn-cta, .cta-note').forEach(el => {
    el.classList.add('reveal');
  });
}

// Intersection Observer for scroll reveals
function initObserver() {
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all reveal elements
  document.querySelectorAll('.reveal, .reveal-stagger, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });
}

// --- Gradient Shimmer on hero $30K/month ---
function setupShimmer() {
  const gradientText = document.querySelector('.hero-title .gradient-text');
  if (gradientText) {
    gradientText.classList.add('gradient-text-shimmer');
  }
}

// --- Smooth anchor scrolling with offset ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// --- Init ---
setupRevealAnimations();
initObserver();
setupShimmer();
