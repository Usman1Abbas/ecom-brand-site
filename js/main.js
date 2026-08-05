// ===== CONFIG =====
// Placeholder WhatsApp number (digits only, no leading +). Replace with the real business number before going live.
const WHATSAPP_NUMBER = '10000000000';

// ===== PRODUCTS =====
const PRODUCTS = [
  { id: 'cotton-ivory', name: 'Egyptian Cotton Sateen — Ivory', category: 'cotton', price: 129, material: '100% Egyptian Cotton Sateen, 400 Thread Count', description: 'Silky-smooth sateen weave in a warm ivory tone, finished with a subtle sheen.', swatch: '#F3EEE4' },
  { id: 'cotton-blush', name: 'Egyptian Cotton Sateen — Blush', category: 'cotton', price: 129, material: '100% Egyptian Cotton Sateen, 400 Thread Count', description: 'A soft, romantic blush hue in our signature breathable sateen weave.', swatch: '#E8C4C0' },
  { id: 'cotton-slate', name: 'Egyptian Cotton Sateen — Slate', category: 'cotton', price: 129, material: '100% Egyptian Cotton Sateen, 400 Thread Count', description: 'A modern charcoal-grey sateen with a crisp, cool hand-feel.', swatch: '#6B7280' },
  { id: 'cotton-white', name: 'Egyptian Cotton Sateen — Classic White', category: 'cotton', price: 129, material: '100% Egyptian Cotton Sateen, 400 Thread Count', description: 'Timeless bright white, hotel-crisp and endlessly versatile.', swatch: '#FAF8F5' },
  { id: 'linen-sage', name: 'Pure Linen — Sage', category: 'linen', price: 159, material: '100% European Flax Linen', description: 'Breathable stonewashed linen in a muted sage that softens beautifully over time.', swatch: '#A8B79A' },
  { id: 'linen-oat', name: 'Pure Linen — Oat', category: 'linen', price: 159, material: '100% European Flax Linen', description: 'A warm, neutral oat tone with a relaxed, textural linen weave.', swatch: '#D9CBB3' },
  { id: 'linen-charcoal', name: 'Pure Linen — Charcoal', category: 'linen', price: 159, material: '100% European Flax Linen', description: 'Deep charcoal linen with a matte, textural finish.', swatch: '#3A3A3A' },
  { id: 'linen-terracotta', name: 'Pure Linen — Terracotta', category: 'linen', price: 159, material: '100% European Flax Linen', description: 'An earthy terracotta shade that brings warmth to any bedroom.', swatch: '#C1694F' },
  { id: 'silk-charcoal', name: 'Silk-Blend Sateen — Charcoal', category: 'silk', price: 219, material: '60% Silk / 40% Cotton Blend', description: 'A luxuriously smooth silk-cotton blend with a subtle, lustrous drape.', swatch: '#2E2A2A' },
  { id: 'silk-ivory', name: 'Silk-Blend Sateen — Ivory', category: 'silk', price: 219, material: '60% Silk / 40% Cotton Blend', description: 'An indulgent ivory silk-blend set for a five-star finish at home.', swatch: '#F3EEE4' },
];

// ===== HELPERS =====
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

// ===== CATALOG RENDER =====
function renderProducts(filter) {
  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = '';
  const items = !filter || filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  items.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.id = product.id;
    const orderHref = buildWhatsAppLink(productInquiryMessage(product));
    card.innerHTML = `
      <div class="product-card__swatch" style="--swatch-color:${product.swatch}"></div>
      <div class="product-card__body">
        <h3>${product.name}</h3>
        <p class="product-card__material">${product.material}</p>
        <p class="product-card__price">${formatPrice(product.price)}</p>
        <div class="product-card__actions">
          <button type="button" class="btn btn--outline product-card__view" data-id="${product.id}">View Details</button>
          <a class="btn btn--whatsapp product-card__order" href="${orderHref}" target="_blank" rel="noopener" data-id="${product.id}">Order on WhatsApp</a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll('.product-card__view').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find(p => p.id === btn.dataset.id);
      openLightbox(product);
    });
  });
}

function initCollectionsFilter() {
  const tiles = document.querySelectorAll('.collection-tile');
  const filterButtons = document.querySelectorAll('.catalog__filter-btn');

  function setActive(category) {
    renderProducts(category);
    filterButtons.forEach(btn => btn.classList.toggle('is-active', btn.dataset.category === category));
  }

  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      setActive(tile.dataset.category);
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });
  });

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => setActive(btn.dataset.category));
  });
}

function initCatalog() {
  renderProducts('all');
  initCollectionsFilter();
}

// ===== WHATSAPP LINKS =====
function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function productInquiryMessage(product) {
  return `Hi! I'm interested in the ${product.name} (${formatPrice(product.price)}). Is it available?`;
}

function initWhatsAppLinks() {
  const genericMessage = "Hi! I'd like to know more about your bedsheet collections.";

  const floating = document.getElementById('floatingWhatsApp');
  floating.href = buildWhatsAppLink(genericMessage);
  floating.target = '_blank';
  floating.rel = 'noopener';

  const heroCta = document.getElementById('heroWhatsAppCta');
  heroCta.href = buildWhatsAppLink(genericMessage);
}

// ===== LIGHTBOX =====
function openLightbox(product) {
  document.getElementById('lightboxSwatch').style.setProperty('--swatch-color', product.swatch);
  document.getElementById('lightboxName').textContent = product.name;
  document.getElementById('lightboxMaterial').textContent = product.material;
  document.getElementById('lightboxDescription').textContent = product.description;
  document.getElementById('lightboxPrice').textContent = formatPrice(product.price);

  const orderLink = document.getElementById('lightboxWhatsApp');
  orderLink.href = buildWhatsAppLink(productInquiryMessage(product));

  document.getElementById('lightbox').hidden = false;
  document.body.classList.add('no-scroll');
}

function closeLightbox() {
  document.getElementById('lightbox').hidden = true;
  document.body.classList.remove('no-scroll');
}

function initLightbox() {
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxOverlay').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ===== NAV =====
function initNavScroll() {
  const nav = document.getElementById('site-nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  });
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));
}

function initHeroParallax() {
  const heroBg = document.querySelector('.hero__bg');
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.3;
    heroBg.style.transform = `translateY(${offset}px)`;
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initCatalog();
  initWhatsAppLinks();
  initLightbox();
  initMobileNav();
  initScrollReveal();
  initHeroParallax();
});
