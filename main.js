/* ============================================
   TRAVELNIKE RUN FESTIVAL — Main JS
   ============================================ */

// Nav scroll behavior
const nav = document.querySelector('.nav');
const SCROLL_THRESHOLD = 60;

function handleNavScroll() {
  nav?.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
}

// Mobile menu
const hamburger = document.querySelector('.nav__hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
let menuOpen = false;

function toggleMenu() {
  menuOpen = !menuOpen;
  hamburger?.setAttribute('aria-expanded', menuOpen);
  mobileMenu?.classList.toggle('open', menuOpen);
  document.body.style.overflow = menuOpen ? 'hidden' : '';

  if (hamburger) {
    const spans = hamburger.querySelectorAll('span');
    if (menuOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  }
}

// Countdown Timer
function initCountdown(targetDate) {
  const els = {
    days: document.querySelectorAll('[data-countdown="days"]'),
    hours: document.querySelectorAll('[data-countdown="hours"]'),
    minutes: document.querySelectorAll('[data-countdown="minutes"]'),
    seconds: document.querySelectorAll('[data-countdown="seconds"]'),
  };

  if (!Object.values(els).some(n => n.length)) return;

  function update() {
    const diff = targetDate - Date.now();
    if (diff <= 0) return;

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const pad = n => String(n).padStart(2, '0');
    els.days.forEach(el => { el.textContent = pad(d); });
    els.hours.forEach(el => { el.textContent = pad(h); });
    els.minutes.forEach(el => { el.textContent = pad(m); });
    els.seconds.forEach(el => { el.textContent = pad(s); });
  }

  update();
  setInterval(update, 1000);
}

// Reveal on scroll
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;
        setTimeout(() => el.classList.add('visible'), delay);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(el => io.observe(el));
}
 
// Event tabs
function initTabs() {
  const tabs = document.querySelectorAll('.event-tab');
  const panels = document.querySelectorAll('.event-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });
}

// Active nav link
function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Smooth anchor scrolling for on-page links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        if (menuOpen) toggleMenu();
      }
    });
  });
}

// Contact form handler
function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Message Sent!';
    btn.style.background = '#4CDACA';
    btn.style.color = '#0A0A0A';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll, { passive: true });

  hamburger?.addEventListener('click', toggleMenu);

  document.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', () => {
      if (menuOpen) toggleMenu();
    });
  });

  // Race day: November 22, 2025 — 05:00 WIB
  initCountdown(new Date('2025-11-22T05:00:00+07:00'));
  initReveal();
  initTabs();
  initActiveNav();
  initSmoothScroll();
  initContactForm();
});