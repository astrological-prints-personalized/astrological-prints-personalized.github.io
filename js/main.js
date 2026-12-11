/* ============================================================
   ASTRAL PRINTS PORTAL — Main JavaScript
   ============================================================ */

'use strict';

/* ===== HERO STARS ===== */
function createHeroStars() {
  const container = document.getElementById('heroStars');
  if (!container) return;

  const fragment = document.createDocumentFragment();
  const count = 180;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    const size    = Math.random() * 2.2 + 0.4;
    const x       = Math.random() * 100;
    const y       = Math.random() * 100;
    const minOp   = (Math.random() * 0.2 + 0.05).toFixed(2);
    const maxOp   = (Math.random() * 0.5 + 0.3).toFixed(2);
    const dur     = (Math.random() * 3 + 2).toFixed(1);
    const delay   = (Math.random() * 5).toFixed(1);

    star.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      background: white;
      border-radius: 50%;
      --star-min: ${minOp};
      --star-max: ${maxOp};
      animation: starTwinkle ${dur}s ${delay}s ease-in-out infinite alternate;
    `;
    fragment.appendChild(star);
  }

  // A few larger, slightly golden stars
  for (let i = 0; i < 8; i++) {
    const star = document.createElement('div');
    const size  = Math.random() * 2 + 2;
    const x     = Math.random() * 100;
    const y     = Math.random() * 100;
    const dur   = (Math.random() * 2 + 2).toFixed(1);
    const delay = (Math.random() * 4).toFixed(1);

    star.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      background: rgba(201, 168, 76, 0.8);
      border-radius: 50%;
      box-shadow: 0 0 ${size * 3}px rgba(201, 168, 76, 0.4);
      --star-min: 0.3;
      --star-max: 0.9;
      animation: starTwinkle ${dur}s ${delay}s ease-in-out infinite alternate;
    `;
    fragment.appendChild(star);
  }

  container.appendChild(fragment);
}

/* ===== MAGIC UI — METEORS ===== */
function createMeteors() {
  const container = document.querySelector('.hero__bg');
  if (!container) return;

  const fragment = document.createDocumentFragment();
  const count = 12;

  for (let i = 0; i < count; i++) {
    const meteor = document.createElement('div');
    meteor.className = 'hero__meteor';
    const x        = 60 + Math.random() * 55;
    const y        = Math.random() * 80;
    const duration = (Math.random() * 4 + 3).toFixed(1);
    const delay    = (Math.random() * 14).toFixed(1);
    const length   = Math.floor(Math.random() * 80 + 60);
    meteor.style.cssText = `
      left: ${x}%;
      top: ${y}%;
      height: ${length}px;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
    `;
    fragment.appendChild(meteor);
  }

  container.appendChild(fragment);
}

/* ===== DARK NIGHT CANVAS (animated stars) ===== */
function initDarkCanvas() {
  const canvas = document.getElementById('starsCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const W = 220, H = 280;
  canvas.width  = W;
  canvas.height = H;

  const stars = Array.from({ length: 90 }, () => ({
    x:     Math.random() * W,
    y:     Math.random() * H,
    r:     Math.random() * 1.1 + 0.2,
    base:  Math.random() * 0.5 + 0.15,
    amp:   Math.random() * 0.3 + 0.1,
    speed: Math.random() * 0.8 + 0.3,
    phase: Math.random() * Math.PI * 2,
  }));

  let start = null;

  function draw(ts) {
    if (!start) start = ts;
    const t = (ts - start) / 1000;

    ctx.fillStyle = '#0D0918';
    ctx.fillRect(0, 0, W, H);

    // Subtle nebula glow — warm gold tint for eclipse feel
    const grad = ctx.createRadialGradient(W * 0.5, H * 0.46, 0, W * 0.5, H * 0.46, W * 0.55);
    grad.addColorStop(0, 'rgba(201,168,76,0.08)');
    grad.addColorStop(0.5, 'rgba(58,42,90,0.12)');
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    stars.forEach(s => {
      const op = s.base + s.amp * Math.sin(t * s.speed + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${op.toFixed(3)})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
}

/* ===== NAV SCROLL ===== */
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ===== HAMBURGER ===== */
function initHamburger() {
  const btn      = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!btn || !navLinks) return;

  let open = false;

  btn.addEventListener('click', () => {
    open = !open;
    navLinks.classList.toggle('nav__links--open', open);
    btn.setAttribute('aria-expanded', open);
  });

  // Close when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      open = false;
      navLinks.classList.remove('nav__links--open');
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (open && !btn.closest('nav').contains(e.target)) {
      open = false;
      navLinks.classList.remove('nav__links--open');
    }
  });
}

/* ===== SCROLL REVEAL ===== */
function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  // Stagger sibling elements
  const groups = new Map();

  elements.forEach(el => {
    const parent = el.parentElement;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(el);
  });

  groups.forEach(siblings => {
    siblings.forEach((el, i) => {
      if (i > 0) el.style.transitionDelay = `${i * 0.12}s`;
      observer.observe(el);
    });
  });
}

/* ===== FAQ ===== */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const btn = item.querySelector('.faq-item__question');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('faq-item--open');
      items.forEach(i => i.classList.remove('faq-item--open'));
      if (!isOpen) item.classList.add('faq-item--open');
    });
  });
}

/* ===== DYNAMIC COLOR SELECT ===== */
function initColorSelect() {
  const colSelect   = document.getElementById('coleccion');
  const colorSelect = document.getElementById('color');
  if (!colSelect || !colorSelect) return;

  const options = {
    eclipse: [
      { value: 'negro-dorado', label: 'Negro & Dorado (clásico)' },
      { value: 'indigo-luna',  label: 'Índigo & Luna' },
      { value: 'crema-perla',  label: 'Crema & Perla' },
    ],
    chromatic: [
      { value: 'oro-negro',     label: 'Oro / Negro' },
      { value: 'verde-bosque',  label: 'Verde Bosque' },
      { value: 'rosa-aura',     label: 'Rosa Aura' },
      { value: 'azul-cobalto',  label: 'Azul Cobalto' },
      { value: 'terracota',     label: 'Terracota' },
      { value: 'lavanda',       label: 'Lavanda' },
      { value: 'granate',       label: 'Granate' },
      { value: 'sage',          label: 'Sage' },
    ],
  };

  colSelect.addEventListener('change', () => {
    const key = colSelect.value;
    colorSelect.innerHTML = '';

    if (!key) {
      colorSelect.innerHTML = '<option value="">Selecciona primero la colección</option>';
      return;
    }

    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = 'Elige un color';
    colorSelect.appendChild(placeholder);

    (options[key] || []).forEach(({ value, label }) => {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = label;
      colorSelect.appendChild(opt);
    });
  });
}

/* ===== SMOOTH ANCHOR SCROLL ===== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href   = link.getAttribute('href');
      const target = href === '#' ? document.body : document.querySelector(href);
      if (!target) return;
      e.preventDefault();

      const navH = document.getElementById('nav')?.offsetHeight || 0;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    });
  });
}

/* ===== HERO PARALLAX ===== */
function initParallax() {
  const starsEl = document.getElementById('heroStars');
  if (!starsEl) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    starsEl.style.transform = `translateY(${y * 0.25}px)`;
  }, { passive: true });
}

/* ===== COLLECTION CARD HOVER PREVIEW ===== */
function initChromatic() {
  document.querySelectorAll('.chromatic-swatch').forEach(swatch => {
    swatch.addEventListener('mouseenter', () => {
      const bg = swatch.style.background;
      swatch.style.transition = 'transform 0.25s ease, box-shadow 0.25s ease';
    });
  });
}

/* ===== HERO CAROUSEL ===== */
function initHeroCarousel() {
  const slides = document.querySelectorAll('.mokup-slide');
  if (slides.length < 2) return;
  let current = 0;
  let paused = false;

  function goTo(index) {
    slides[current].classList.remove('is-active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('is-active');
  }

  const interval = setInterval(() => { if (!paused) goTo(current + 1); }, 4000);

  const prev = document.querySelector('.carousel-btn--prev');
  const next = document.querySelector('.carousel-btn--next');
  if (prev) prev.addEventListener('click', () => { paused = true; goTo(current - 1); });
  if (next) next.addEventListener('click', () => { paused = true; goTo(current + 1); });
}

/* ===== PALETTE IMAGE SWITCH ===== */
function initLangSwitch() {
  const lang = document.documentElement.lang;
  document.querySelectorAll('.nav__lang a').forEach(a => {
    a.classList.toggle('is-active', a.dataset.lang === lang);
  });
}

function initPaletteSwitch() {
  document.querySelectorAll('.collection-card__palette').forEach(palette => {
    const preview  = palette.closest('.collection-card__visual').querySelector('.collection-preview');
    const img      = preview.querySelector('.collection-card__img');
    const thumbs   = palette.querySelectorAll('img[data-img]');

    if (img.classList.contains('is-visible')) {
      preview.querySelectorAll('canvas, svg, .chromatic-grid').forEach(el => {
        el.style.visibility = 'hidden';
      });
    }

    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');

        const source = preview.querySelector('picture source');
        if (source) source.srcset = '';
        img.src = thumb.dataset.img;
        img.classList.add('is-visible');

        const cta = palette.closest('.collection-card').querySelector('.collection-card__info a.btn');
        if (cta && thumb.dataset.listing) cta.href = thumb.dataset.listing;

        preview.querySelectorAll('canvas, svg, .chromatic-grid').forEach(el => {
          el.style.visibility = 'hidden';
        });
      });
    });

    if (thumbs.length) thumbs[0].click();
  });
}

/* ===== I18N ===== */
async function initI18n() {
  const isEn = window.location.pathname.startsWith('/en');
  document.documentElement.lang = isEn ? 'en' : 'es';
  if (!isEn) return;
  document.querySelectorAll('a[href^="https://www.etsy.com/es/"]').forEach(a => {
    a.href = a.href.replace('etsy.com/es/', 'etsy.com/');
  });
  document.querySelectorAll('[data-listing]').forEach(el => {
    el.dataset.listing = el.dataset.listing.replace('etsy.com/es/', 'etsy.com/');
  });
  document.querySelectorAll('a[href^="/blog/"]:not([data-lang])').forEach(a => {
    a.setAttribute('href', '/en' + a.getAttribute('href'));
  });
  try {
    const t = await fetch('/i18n/en.json').then(r => r.json());
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = el.dataset.i18n.split('.').reduce((o, k) => o?.[k], t);
      if (val) el.textContent = val;
    });
    const isEnHome = /^\/en\/?(index\.html)?$/.test(window.location.pathname);
    if (t.meta && isEnHome) {
      const setMeta = (sel, attr, key, val) => {
        if (!val) return;
        let el = document.querySelector(sel);
        if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
        el.setAttribute('content', val);
      };
      if (t.meta.title) document.title = t.meta.title;
      setMeta('meta[name="description"]',         'name',     'description',         t.meta.description);
      setMeta('meta[property="og:title"]',        'property', 'og:title',            t.meta.og_title);
      setMeta('meta[property="og:description"]',  'property', 'og:description',      t.meta.og_description);
      setMeta('meta[name="twitter:title"]',       'name',     'twitter:title',       t.meta.twitter_title);
      setMeta('meta[name="twitter:description"]', 'name',     'twitter:description', t.meta.twitter_description);
    }
  } catch (e) {}
}

/* ===== INIT ===== */
async function initAll() {
  await initI18n();
  createHeroStars();
  createMeteors();
  initHeroCarousel();
  initDarkCanvas();
  initNav();
  initHamburger();
  initScrollReveal();
  initFAQ();
  initColorSelect();
  initSmoothScroll();
  initParallax();
  initChromatic();
  initPaletteSwitch();
  initLangSwitch();
}

document.addEventListener('DOMContentLoaded', initAll);
