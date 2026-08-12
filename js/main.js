// ===== CONFIG =====
// Placeholder Pakistani WhatsApp number (digits only, no leading +, country code 92). Replace with the real business number before going live.
const WHATSAPP_NUMBER = '923000000000';

// ===== PRODUCTS =====
// All prices in PKR. Regular price 1500, on sale at 1300. Every set includes 1 bedsheet + 2 pillow covers.
const PRODUCTS = [
  { id: 'mocha-embroidered', name: 'Mocha Embroidered Bedsheet', category: 'neutral', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Warm mocha-taupe bedsheet with a delicate hand-stitched embroidered center panel and pinstripe border detailing.', image: 'assets/images/mocha-embroidered.jpeg' },
  { id: 'navy-palm-leaf', name: 'Navy Palm Leaf Print Bedsheet', category: 'blue', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Crisp white base with a bold navy palm-leaf print border and an embroidered navy center panel.', image: 'assets/images/navy-palm-leaf.jpeg' },
  { id: 'sage-floral', name: 'Sage Green Floral Bedsheet', category: 'bold', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Soft sage green with an all-over floral print border and a hand-embroidered center panel.', image: 'assets/images/sage-floral.jpeg' },
  { id: 'dusty-blue-floral', name: 'Dusty Blue Floral Bedsheet', category: 'blue', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Dusty blue floral border with a striped white base and an embroidered white center panel.', image: 'assets/images/dusty-blue-floral.jpeg' },
  { id: 'navy-plaid', name: 'Navy Plaid Check Bedsheet', category: 'blue', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Classic navy and beige plaid check paired with a richly embroidered navy floral center.', image: 'assets/images/navy-plaid.jpeg' },
  { id: 'denim-pebble', name: 'Denim Blue Pebble Print Bedsheet', category: 'blue', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Deep denim blue with a subtle pebble-mosaic print border and an embroidered center panel.', image: 'assets/images/denim-pebble.jpeg' },
  { id: 'maroon-tartan', name: 'Maroon Tartan Check Bedsheet', category: 'bold', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Rich maroon tartan check paired with a crisp white hand-embroidered center panel.', image: 'assets/images/maroon-tartan.jpeg' },
  { id: 'navy-trellis', name: 'Navy Diamond Trellis Bedsheet', category: 'blue', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Elegant navy diamond-trellis pattern framing a white hand-embroidered center panel.', image: 'assets/images/navy-trellis.jpeg' },
  { id: 'cream-floral-border', name: 'Cream Multi-Floral Border Bedsheet', category: 'neutral', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Soft cream base with a vibrant multicolour floral border and an embroidered center panel.', image: 'assets/images/cream-floral.jpeg' },
  { id: 'charcoal-striped-floral', name: 'Charcoal Striped Floral Bedsheet', category: 'neutral', price: 1300, originalPrice: 1500, material: '1 Bedsheet + 2 Pillow Covers', description: 'Deep charcoal with a fine beige pinstripe border and a delicate embroidered floral center.', image: 'assets/images/charcoal-floral.jpeg' },
];

// ===== HELPERS =====
function formatPrice(price) {
  return `Rs. ${price.toLocaleString('en-US')}/-`;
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
      <div class="product-card__image-wrap">
        <span class="product-card__badge">Sale</span>
        <img class="product-card__image" src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-card__body">
        <h3>${product.name}</h3>
        <p class="product-card__material">${product.material}</p>
        <p class="product-card__price">
          <span class="product-card__price-sale">${formatPrice(product.price)}</span>
          <span class="product-card__price-original">${formatPrice(product.originalPrice)}</span>
        </p>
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
  return `Hi! I'm interested in the ${product.name} (Sale price ${formatPrice(product.price)}, includes 2 pillow covers). Is it available?`;
}

function initWhatsAppLinks() {
  const genericMessage = "Hi! I'd like to know more about your bedsheet collections (Rs. 1,300/- sale, includes 2 pillow covers).";

  const floating = document.getElementById('floatingWhatsApp');
  floating.href = buildWhatsAppLink(genericMessage);
  floating.target = '_blank';
  floating.rel = 'noopener';

  const heroCta = document.getElementById('heroWhatsAppCta');
  heroCta.href = buildWhatsAppLink(genericMessage);
}

// ===== LIGHTBOX =====
function openLightbox(product) {
  const image = document.getElementById('lightboxImage');
  image.src = product.image;
  image.alt = product.name;
  document.getElementById('lightboxName').textContent = product.name;
  document.getElementById('lightboxMaterial').textContent = product.material;
  document.getElementById('lightboxDescription').textContent = product.description;
  document.getElementById('lightboxPriceSale').textContent = formatPrice(product.price);
  document.getElementById('lightboxPriceOriginal').textContent = formatPrice(product.originalPrice);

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
