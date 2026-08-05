# Bedsheets Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page, premium/luxury static website for a bedsheets business ("Linen & Loom" placeholder brand) that showcases a product catalog and drives orders via WhatsApp — no checkout, no backend.

**Architecture:** Static HTML/CSS/JS, no framework, no build step. One `index.html` with clearly-marked section placeholders, one `css/styles.css` organized by section comment headers, and one `js/main.js` containing product data, rendering, WhatsApp link building, lightbox, nav, and scroll-animation logic. Deployable by dropping the three files (plus `assets/`) onto any static host.

**Tech Stack:** Vanilla HTML5, CSS3 (custom properties, CSS Grid/Flexbox, `IntersectionObserver`), vanilla JS (ES6+, no dependencies). Google Fonts (Playfair Display + Inter) loaded via `<link>`.

**Reference spec:** `docs/superpowers/specs/2026-08-06-bedsheets-website-design.md`

**Verification note:** This is a static site with no test runner. Every task's verification step is a manual browser check (open `index.html` directly, or serve the folder with any static server) — this matches the "Testing / Verification" section of the spec, which specifies manual browser verification rather than automated tests.

---

### Task 1: Project Scaffold

**Files:**
- Create: `index.html`
- Create: `css/styles.css`
- Create: `js/main.js`
- Create: `assets/images/.gitkeep`

- [ ] **Step 1: Create the directory structure**

```bash
mkdir -p css js assets/images
```

- [ ] **Step 2: Write `index.html` with HTML comment markers for every section**

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Linen &amp; Loom — Premium Bedsheets</title>
<meta name="description" content="Premium cotton, linen, and silk-blend bedsheets. Order your favorite collection directly on WhatsApp." />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/styles.css" />
</head>
<body>

<!-- NAV -->

<!-- HERO -->

<!-- COLLECTIONS -->

<!-- CATALOG -->

<!-- WHY_US -->

<!-- ABOUT -->

<!-- TESTIMONIALS -->

<!-- FOOTER -->

<!-- FLOATING_WHATSAPP -->

<!-- LIGHTBOX -->

<script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 3: Write `css/styles.css` with reset, base rules, and empty section headers**

```css
/* ===== RESET & BASE ===== */
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-body);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; margin: 0; padding: 0; }
button { font: inherit; cursor: pointer; background: none; border: none; }
h1, h2, h3 { font-family: var(--font-heading); font-weight: 600; line-height: 1.15; margin: 0 0 .5em; }

.container { width: min(1160px, 92%); margin-inline: auto; }

/* ===== VARIABLES ===== */

/* ===== TYPOGRAPHY & BUTTONS ===== */

/* ===== NAV ===== */

/* ===== HERO ===== */

/* ===== COLLECTIONS ===== */

/* ===== CATALOG ===== */

/* ===== LIGHTBOX ===== */

/* ===== WHY_US ===== */

/* ===== ABOUT ===== */

/* ===== TESTIMONIALS ===== */

/* ===== FOOTER ===== */

/* ===== FLOATING_WHATSAPP ===== */

/* ===== NAV_MOBILE ===== */

/* ===== SCROLL_REVEAL ===== */

/* ===== RESPONSIVE ===== */
```

- [ ] **Step 4: Write `js/main.js` with structure comments and an init stub**

```js
// ===== CONFIG =====

// ===== PRODUCTS =====

// ===== HELPERS =====

// ===== CATALOG RENDER =====

// ===== WHATSAPP LINKS =====

// ===== LIGHTBOX =====

// ===== NAV =====

// ===== SCROLL REVEAL =====

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {

});
```

- [ ] **Step 5: Create a placeholder file so the empty images folder is tracked**

```bash
touch assets/images/.gitkeep
```

- [ ] **Step 6: Verify in browser**

Open `index.html` directly in a browser (double-click, or `file://` path).
Expected: a blank ivory-colored page loads with no console errors (DevTools Console tab shows nothing red).

- [ ] **Step 7: Commit**

```bash
git init
git add index.html css/styles.css js/main.js assets/images/.gitkeep
git commit -m "chore: scaffold static site structure"
```

---

### Task 2: Design Tokens, Typography, Buttons, and Nav

**Files:**
- Modify: `css/styles.css` (fill in `VARIABLES`, `TYPOGRAPHY & BUTTONS`, `NAV` sections)
- Modify: `index.html` (replace `<!-- NAV -->`)
- Modify: `js/main.js` (fill in `NAV` section + wire into init)

- [ ] **Step 1: Fill in the `VARIABLES` section of `css/styles.css`**

```css
/* ===== VARIABLES ===== */
:root {
  --color-bg: #FAF7F2;
  --color-bg-alt: #F0EAE0;
  --color-text: #2B2926;
  --color-text-light: #6B655D;
  --color-accent: #C1694F;
  --color-accent-dark: #A85640;
  --color-border: #E4DCCB;
  --font-heading: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --nav-height: 76px;
}
```

- [ ] **Step 2: Fill in the `TYPOGRAPHY & BUTTONS` section**

```css
/* ===== TYPOGRAPHY & BUTTONS ===== */
.section-heading { text-align: center; max-width: 640px; margin: 0 auto 3rem; }
.section-heading h2 { font-size: clamp(1.8rem, 3vw, 2.6rem); }
.section-heading p { color: var(--color-text-light); margin-top: .75rem; }

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .5rem;
  padding: .85rem 1.75rem;
  border-radius: 999px;
  font-weight: 500;
  font-size: .95rem;
  border: 1px solid transparent;
  transition: transform .25s ease, background-color .25s ease, color .25s ease;
}
.btn--primary { background: var(--color-accent); color: #fff; }
.btn--primary:hover { background: var(--color-accent-dark); transform: translateY(-2px); }
.btn--outline { border-color: var(--color-text); color: var(--color-text); }
.btn--outline:hover { background: var(--color-text); color: var(--color-bg); transform: translateY(-2px); }
.btn--whatsapp { background: #25D366; color: #fff; }
.btn--whatsapp:hover { background: #1DA851; transform: translateY(-2px); }
```

- [ ] **Step 3: Fill in the `NAV` section**

```css
/* ===== NAV ===== */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  background: transparent;
  padding: 1.25rem 0;
  transition: background-color .3s ease, box-shadow .3s ease, padding .3s ease;
}
.nav.is-scrolled {
  background: rgba(250, 247, 242, 0.92);
  backdrop-filter: blur(8px);
  box-shadow: 0 1px 0 var(--color-border);
  padding: .85rem 0;
}
.nav__inner {
  width: min(1160px, 92%);
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav__logo { font-family: var(--font-heading); font-size: 1.4rem; font-weight: 600; letter-spacing: .02em; }
.nav__links { display: flex; gap: 2rem; }
.nav__links a { font-size: .9rem; letter-spacing: .03em; text-transform: uppercase; color: var(--color-text); position: relative; }
.nav__links a::after {
  content: ''; position: absolute; left: 0; bottom: -4px; width: 0; height: 1px;
  background: var(--color-accent); transition: width .25s ease;
}
.nav__links a:hover::after { width: 100%; }
.nav__toggle { display: none; flex-direction: column; gap: 5px; padding: .5rem; }
.nav__toggle span { width: 24px; height: 2px; background: var(--color-text); display: block; }
```

- [ ] **Step 4: Replace `<!-- NAV -->` in `index.html` with the nav markup**

```html
<nav id="site-nav" class="nav">
  <div class="nav__inner">
    <a href="#hero" class="nav__logo">Linen &amp; Loom</a>
    <button class="nav__toggle" id="navToggle" aria-label="Toggle menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
    <ul class="nav__links" id="navLinks">
      <li><a href="#collections">Collections</a></li>
      <li><a href="#catalog">Shop</a></li>
      <li><a href="#why-us">Why Us</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </div>
</nav>
```

- [ ] **Step 5: Fill in the `NAV` section of `js/main.js`**

```js
// ===== NAV =====
function initNavScroll() {
  const nav = document.getElementById('site-nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  });
}
```

- [ ] **Step 6: Wire `initNavScroll` into the init block**

```js
// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
});
```

- [ ] **Step 7: Verify in browser**

Reload `index.html`. Expected: nav bar visible at top with "Linen & Loom" logo (serif font) and 5 links (sans-serif, uppercase). Scroll down 40px+ — nav background should fade in to a translucent cream with a bottom border. No console errors.

- [ ] **Step 8: Commit**

```bash
git add index.html css/styles.css js/main.js
git commit -m "feat: add design tokens, buttons, and sticky nav"
```

---

### Task 3: Hero Section

**Files:**
- Modify: `index.html` (replace `<!-- HERO -->`)
- Modify: `css/styles.css` (fill in `HERO` section)

- [ ] **Step 1: Replace `<!-- HERO -->` in `index.html`**

```html
<header id="hero" class="hero">
  <div class="hero__bg"></div>
  <div class="hero__content container">
    <p class="hero__eyebrow reveal">Premium Bedding, Delivered With Care</p>
    <h1 class="reveal">Sleep Wrapped in Everyday Luxury</h1>
    <p class="hero__subtext reveal">Egyptian cotton, pure linen, and silk-blend bedsheets crafted for effortless comfort and quiet elegance.</p>
    <div class="hero__actions reveal">
      <a href="#catalog" class="btn btn--primary">Shop the Collection</a>
      <a id="heroWhatsAppCta" class="btn btn--outline" href="#" target="_blank" rel="noopener">Message Us on WhatsApp</a>
    </div>
  </div>
</header>
```

- [ ] **Step 2: Fill in the `HERO` section of `css/styles.css`**

```css
/* ===== HERO ===== */
.hero { position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden; }
.hero__bg {
  position: absolute; inset: -10% -5% -5% -5%;
  background: radial-gradient(circle at 30% 20%, #F3EEE4, #E4DCCB 45%, #C9BBA0 100%);
  z-index: -1;
}
.hero__content { position: relative; z-index: 1; max-width: 640px; padding-top: var(--nav-height); }
.hero__eyebrow { text-transform: uppercase; letter-spacing: .12em; font-size: .8rem; color: var(--color-accent-dark); margin-bottom: 1rem; }
.hero h1 { font-size: clamp(2.4rem, 5vw, 4rem); margin-bottom: 1.25rem; }
.hero__subtext { color: var(--color-text-light); font-size: 1.05rem; max-width: 480px; margin-bottom: 2rem; }
.hero__actions { display: flex; gap: 1rem; flex-wrap: wrap; }
```

- [ ] **Step 3: Verify in browser**

Reload. Expected: full-viewport-height hero with a warm ivory/tan gradient background, eyebrow text, large serif headline, subtext, and two buttons. Clicking "Shop the Collection" scrolls down (target section is empty for now, that's expected).

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add hero section"
```

---

### Task 4: Collections Section

**Files:**
- Modify: `index.html` (replace `<!-- COLLECTIONS -->`)
- Modify: `css/styles.css` (fill in `COLLECTIONS` section)

- [ ] **Step 1: Replace `<!-- COLLECTIONS -->` in `index.html`**

```html
<section id="collections" class="collections">
  <div class="container">
    <div class="section-heading reveal">
      <h2>Shop by Collection</h2>
      <p>Three signature fabrics, each designed for a different kind of comfort.</p>
    </div>
    <div class="collections__grid">
      <button type="button" class="collection-tile reveal" data-category="cotton" style="--tile-color:#E8C4C0">
        <span class="collection-tile__name">Egyptian Cotton</span>
      </button>
      <button type="button" class="collection-tile reveal" data-category="linen" style="--tile-color:#A8B79A">
        <span class="collection-tile__name">Pure Linen</span>
      </button>
      <button type="button" class="collection-tile reveal" data-category="silk" style="--tile-color:#2E2A2A">
        <span class="collection-tile__name">Silk-Blend</span>
      </button>
      <button type="button" class="collection-tile reveal" data-category="all" style="--tile-color:#C1694F">
        <span class="collection-tile__name">Shop All</span>
      </button>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Fill in the `COLLECTIONS` section of `css/styles.css`**

```css
/* ===== COLLECTIONS ===== */
.collections { padding: 6rem 0; }
.collections__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
.collection-tile {
  aspect-ratio: 1 / 1;
  border-radius: 1rem;
  background: linear-gradient(160deg, var(--tile-color), color-mix(in srgb, var(--tile-color) 60%, black));
  display: flex; align-items: flex-end; padding: 1.25rem;
  position: relative; overflow: hidden;
  transition: transform .3s ease;
}
.collection-tile:hover { transform: translateY(-6px); }
.collection-tile__name { color: #fff; font-family: var(--font-heading); font-size: 1.15rem; text-shadow: 0 1px 6px rgba(0,0,0,.35); }
```

- [ ] **Step 3: Verify in browser**

Reload. Expected: a "Shop by Collection" heading followed by 4 square tiles in a row (Cotton/blush, Linen/sage, Silk-Blend/dark, Shop All/terracotta), each with a colored gradient and label. Hovering lifts a tile slightly. Clicking does nothing yet (expected — wired in Task 5).

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add collections section"
```

---

### Task 5: Product Data & Catalog Grid

**Files:**
- Modify: `index.html` (replace `<!-- CATALOG -->`)
- Modify: `css/styles.css` (fill in `CATALOG` section)
- Modify: `js/main.js` (fill in `PRODUCTS`, `HELPERS`, `CATALOG RENDER` sections + wire into init)

- [ ] **Step 1: Replace `<!-- CATALOG -->` in `index.html`**

```html
<section id="catalog" class="catalog">
  <div class="container">
    <div class="section-heading reveal">
      <h2>The Full Collection</h2>
      <p>Filter by fabric and find your perfect set.</p>
    </div>
    <div class="catalog__filters">
      <button type="button" class="catalog__filter-btn is-active" data-category="all">All</button>
      <button type="button" class="catalog__filter-btn" data-category="cotton">Cotton</button>
      <button type="button" class="catalog__filter-btn" data-category="linen">Linen</button>
      <button type="button" class="catalog__filter-btn" data-category="silk">Silk-Blend</button>
    </div>
    <div class="catalog__grid" id="catalogGrid"></div>
  </div>
</section>
```

- [ ] **Step 2: Fill in the `CATALOG` section of `css/styles.css`**

```css
/* ===== CATALOG ===== */
.catalog { padding: 6rem 0; background: var(--color-bg-alt); }
.catalog__filters { display: flex; justify-content: center; gap: .75rem; margin-bottom: 2.5rem; flex-wrap: wrap; }
.catalog__filter-btn {
  padding: .5rem 1.25rem; border-radius: 999px; border: 1px solid var(--color-border);
  background: transparent; font-size: .85rem; letter-spacing: .02em;
}
.catalog__filter-btn.is-active { background: var(--color-text); color: var(--color-bg); border-color: var(--color-text); }
.catalog__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
.product-card {
  background: #fff; border-radius: 1rem; overflow: hidden;
  box-shadow: 0 8px 24px rgba(43,41,38,.06);
  transition: transform .3s ease, box-shadow .3s ease;
}
.product-card:hover { transform: translateY(-6px); box-shadow: 0 16px 32px rgba(43,41,38,.12); }
.product-card__swatch { height: 220px; background-image: linear-gradient(160deg, rgba(255,255,255,.35), rgba(0,0,0,.1)); }
.product-card__body { padding: 1.5rem; }
.product-card__body h3 { font-size: 1.15rem; }
.product-card__material { color: var(--color-text-light); font-size: .85rem; margin: .35rem 0 .75rem; }
.product-card__price { font-weight: 600; margin-bottom: 1.1rem; }
.product-card__actions { display: flex; gap: .65rem; flex-wrap: wrap; }
.product-card__actions .btn { padding: .6rem 1.1rem; font-size: .82rem; }
```

- [ ] **Step 3: Fill in the `PRODUCTS` section of `js/main.js`**

```js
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
```

- [ ] **Step 4: Fill in the `HELPERS` section**

```js
// ===== HELPERS =====
function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}
```

- [ ] **Step 5: Fill in the `CATALOG RENDER` section**

Note: the order button's `href` is left as `#` here — Task 6 wires it to a real WhatsApp link. The `openLightbox` call is safe to reference now even though it isn't defined until Task 7, because `function` declarations are hoisted for the whole script; it just must not be triggered before Task 7 is done (this task's verification step does not click "View Details").

```js
// ===== CATALOG RENDER =====
function renderProducts(filter) {
  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = '';
  const items = !filter || filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  items.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.id = product.id;
    card.innerHTML = `
      <div class="product-card__swatch" style="background:${product.swatch}"></div>
      <div class="product-card__body">
        <h3>${product.name}</h3>
        <p class="product-card__material">${product.material}</p>
        <p class="product-card__price">${formatPrice(product.price)}</p>
        <div class="product-card__actions">
          <button type="button" class="btn btn--outline product-card__view" data-id="${product.id}">View Details</button>
          <a class="btn btn--whatsapp product-card__order" href="#" data-id="${product.id}">Order on WhatsApp</a>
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
```

- [ ] **Step 6: Wire `initCatalog` into the init block**

```js
// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initCatalog();
});
```

- [ ] **Step 7: Verify in browser**

Reload. Expected: 10 product cards render in a 3-column grid, each with a colored swatch, name, material, price, "View Details" and "Order on WhatsApp" buttons. Click a collection tile (e.g. "Pure Linen") — grid should filter to just the 4 linen products and the page should smooth-scroll to the catalog section. Click a filter pill directly — same filtering behavior, and the active pill should highlight. Do NOT click "View Details" yet (lightbox isn't built until Task 7). No console errors.

- [ ] **Step 8: Commit**

```bash
git add index.html css/styles.css js/main.js
git commit -m "feat: add product data and catalog grid with category filtering"
```

---

### Task 6: WhatsApp Ordering Integration

**Files:**
- Modify: `index.html` (replace `<!-- FLOATING_WHATSAPP -->`)
- Modify: `css/styles.css` (fill in `FLOATING_WHATSAPP` section)
- Modify: `js/main.js` (fill in `CONFIG`, `WHATSAPP LINKS` sections; modify `renderProducts`; wire into init)

- [ ] **Step 1: Fill in the `CONFIG` section of `js/main.js`**

```js
// ===== CONFIG =====
// Placeholder WhatsApp number (digits only, no leading +). Replace with the real business number before going live.
const WHATSAPP_NUMBER = '10000000000';
```

- [ ] **Step 2: Fill in the `WHATSAPP LINKS` section**

```js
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
```

- [ ] **Step 3: Modify `renderProducts` in the `CATALOG RENDER` section to set a real order link**

Replace the `items.forEach(...)` block with this updated version (adds `orderHref` and uses it in the template):

```js
  items.forEach(product => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.id = product.id;
    const orderHref = buildWhatsAppLink(productInquiryMessage(product));
    card.innerHTML = `
      <div class="product-card__swatch" style="background:${product.swatch}"></div>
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
```

- [ ] **Step 4: Replace `<!-- FLOATING_WHATSAPP -->` in `index.html`**

```html
<a id="floatingWhatsApp" class="floating-whatsapp" href="#" target="_blank" rel="noopener" aria-label="Order on WhatsApp">
  <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.386.7 4.61 1.906 6.484L4 29l7.72-1.86A11.93 11.93 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3zm0 21.75c-1.98 0-3.83-.55-5.41-1.5l-.39-.23-4.58 1.1 1.13-4.46-.25-.4A9.7 9.7 0 0 1 5.75 15c0-5.66 4.6-10.25 10.25-10.25S26.25 9.34 26.25 15 21.66 24.75 16.004 24.75zm5.62-7.66c-.31-.15-1.82-.9-2.1-1s-.49-.15-.7.15-.8 1-.98 1.2-.36.23-.67.08a8.2 8.2 0 0 1-2.42-1.5 9.1 9.1 0 0 1-1.68-2.1c-.17-.3 0-.46.13-.6.14-.14.3-.36.45-.54.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.7-1.7-.96-2.32-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.53.08-.8.38s-1.05 1.03-1.05 2.5 1.08 2.9 1.23 3.1c.15.2 2.13 3.26 5.17 4.57.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.82-.74 2.08-1.46.26-.72.26-1.33.18-1.46-.07-.13-.28-.2-.6-.35z"/>
  </svg>
</a>
```

- [ ] **Step 5: Fill in the `FLOATING_WHATSAPP` section of `css/styles.css`**

```css
/* ===== FLOATING_WHATSAPP ===== */
.floating-whatsapp {
  position: fixed; bottom: 1.75rem; right: 1.75rem;
  width: 56px; height: 56px; border-radius: 50%;
  background: #25D366; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 8px 20px rgba(0,0,0,.2);
  z-index: 90; transition: transform .25s ease;
}
.floating-whatsapp:hover { transform: scale(1.08); }
.floating-whatsapp svg { width: 28px; height: 28px; fill: #fff; }
```

- [ ] **Step 6: Wire `initWhatsAppLinks` into the init block**

```js
// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initCatalog();
  initWhatsAppLinks();
});
```

- [ ] **Step 7: Verify in browser**

Reload. Expected: a green circular floating WhatsApp button in the bottom-right corner on every scroll position. Right-click → "Copy link" (or inspect the `href`) on the floating button, the hero's "Message Us on WhatsApp" button, and a product card's "Order on WhatsApp" button — each should be a `https://wa.me/10000000000?text=...` URL with a sensible pre-filled, URL-encoded message (generic for the first two, product-specific for the card one). Switch category filters and re-check an order link still has a correct href.

- [ ] **Step 8: Commit**

```bash
git add index.html css/styles.css js/main.js
git commit -m "feat: wire WhatsApp ordering links and floating button"
```

---

### Task 7: Product Lightbox

**Files:**
- Modify: `index.html` (replace `<!-- LIGHTBOX -->`)
- Modify: `css/styles.css` (fill in `LIGHTBOX` section)
- Modify: `js/main.js` (fill in `LIGHTBOX` section; wire into init)

- [ ] **Step 1: Replace `<!-- LIGHTBOX -->` in `index.html`**

```html
<div id="lightbox" class="lightbox" hidden>
  <div class="lightbox__overlay" id="lightboxOverlay"></div>
  <div class="lightbox__panel">
    <button class="lightbox__close" id="lightboxClose" aria-label="Close">&times;</button>
    <div class="lightbox__swatch" id="lightboxSwatch"></div>
    <div class="lightbox__info">
      <h3 id="lightboxName"></h3>
      <p class="lightbox__material" id="lightboxMaterial"></p>
      <p class="lightbox__description" id="lightboxDescription"></p>
      <p class="lightbox__price" id="lightboxPrice"></p>
      <a id="lightboxWhatsApp" class="btn btn--whatsapp" href="#" target="_blank" rel="noopener">Order on WhatsApp</a>
    </div>
  </div>
</div>
```

- [ ] **Step 2: Fill in the `LIGHTBOX` section of `css/styles.css`**

```css
/* ===== LIGHTBOX ===== */
.lightbox[hidden] { display: none; }
.lightbox { position: fixed; inset: 0; z-index: 200; display: flex; align-items: center; justify-content: center; padding: 1.5rem; }
.lightbox__overlay { position: absolute; inset: 0; background: rgba(43,41,38,.55); backdrop-filter: blur(2px); }
.lightbox__panel {
  position: relative; background: #fff; width: min(720px, 90vw); max-height: 85vh; overflow: auto;
  border-radius: 1.25rem; display: grid; grid-template-columns: 1fr 1fr;
}
.lightbox__swatch { min-height: 280px; }
.lightbox__info { padding: 2rem; }
.lightbox__material { color: var(--color-text-light); font-size: .9rem; margin: .35rem 0; }
.lightbox__description { margin: .75rem 0 1.25rem; }
.lightbox__price { font-weight: 600; font-size: 1.1rem; margin-bottom: 1.5rem; }
.lightbox__close {
  position: absolute; top: 1rem; right: 1rem; width: 36px; height: 36px; border-radius: 50%;
  background: var(--color-bg-alt); font-size: 1.25rem; line-height: 1;
}
body.no-scroll { overflow: hidden; }
```

- [ ] **Step 3: Fill in the `LIGHTBOX` section of `js/main.js`**

```js
// ===== LIGHTBOX =====
function openLightbox(product) {
  document.getElementById('lightboxSwatch').style.background = product.swatch;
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
```

- [ ] **Step 4: Wire `initLightbox` into the init block**

```js
// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initCatalog();
  initWhatsAppLinks();
  initLightbox();
});
```

- [ ] **Step 5: Verify in browser**

Reload. Click "View Details" on any product card. Expected: a modal opens with a dimmed overlay, showing the product's swatch color, name, material, description, price, and an "Order on WhatsApp" button with the correct pre-filled link, and page scroll is locked. Close it three ways to confirm each works: click the × button, click the overlay outside the panel, and press Escape.

- [ ] **Step 6: Commit**

```bash
git add index.html css/styles.css js/main.js
git commit -m "feat: add product detail lightbox"
```

---

### Task 8: Why Us, About, and Testimonials Sections

**Files:**
- Modify: `index.html` (replace `<!-- WHY_US -->`, `<!-- ABOUT -->`, `<!-- TESTIMONIALS -->`)
- Modify: `css/styles.css` (fill in `WHY_US`, `ABOUT`, `TESTIMONIALS` sections)

- [ ] **Step 1: Replace `<!-- WHY_US -->` in `index.html`**

```html
<section id="why-us" class="why-us">
  <div class="container">
    <div class="section-heading reveal">
      <h2>Why Linen &amp; Loom</h2>
      <p>Every set is chosen for how it feels, not just how it looks.</p>
    </div>
    <div class="why-us__grid">
      <div class="why-us__item reveal">
        <svg viewBox="0 0 24 24"><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
        <h3>Fabric Quality</h3>
        <p>Sourced from long-staple cotton, European flax, and genuine silk blends.</p>
      </div>
      <div class="why-us__item reveal">
        <svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20"/></svg>
        <h3>400+ Thread Count</h3>
        <p>Densely woven for softness that lasts wash after wash.</p>
      </div>
      <div class="why-us__item reveal">
        <svg viewBox="0 0 24 24"><path d="M4 12h16M4 6h16M4 18h16"/></svg>
        <h3>Reinforced Stitching</h3>
        <p>Double-stitched seams built to hold up to years of everyday use.</p>
      </div>
      <div class="why-us__item reveal">
        <svg viewBox="0 0 24 24"><path d="M3 7h18l-2 13H5L3 7zM3 7l2-4h14l2 4"/></svg>
        <h3>Gift-Ready Packaging</h3>
        <p>Every order arrives folded in reusable, elegant packaging.</p>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Replace `<!-- ABOUT -->` in `index.html`**

```html
<section id="about" class="about">
  <div class="container about__inner">
    <div class="about__content reveal">
      <h2>Our Story</h2>
      <p>Linen &amp; Loom began with a simple idea: bedsheets should feel as good as they look. We work directly with small mills to source honest, natural fabrics, then finish every set by hand-checking the stitching before it ships. No mass-market shortcuts — just fabric worth sleeping in.</p>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Replace `<!-- TESTIMONIALS -->` in `index.html`**

```html
<section id="testimonials" class="testimonials">
  <div class="container">
    <div class="section-heading reveal">
      <h2>What Customers Say</h2>
    </div>
    <div class="testimonials__grid">
      <blockquote class="testimonial reveal">
        <p>"The linen set softened up beautifully after the first wash. Best sheets I've owned."</p>
        <footer>— Amara K.</footer>
      </blockquote>
      <blockquote class="testimonial reveal">
        <p>"Hotel-quality cotton sateen at home. The packaging alone felt like a gift."</p>
        <footer>— Daniel R.</footer>
      </blockquote>
      <blockquote class="testimonial reveal">
        <p>"Ordered on WhatsApp and had my questions answered in minutes. Great service."</p>
        <footer>— Priya S.</footer>
      </blockquote>
    </div>
  </div>
</section>
```

- [ ] **Step 4: Fill in the `WHY_US`, `ABOUT`, and `TESTIMONIALS` sections of `css/styles.css`**

```css
/* ===== WHY_US ===== */
.why-us { padding: 6rem 0; }
.why-us__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; }
.why-us__item { text-align: center; }
.why-us__item svg {
  width: 40px; height: 40px; margin: 0 auto 1rem;
  fill: none; stroke: var(--color-accent); stroke-width: 1.5;
}
.why-us__item h3 { font-size: 1.1rem; }
.why-us__item p { color: var(--color-text-light); font-size: .9rem; }

/* ===== ABOUT ===== */
.about { padding: 6rem 0; background: var(--color-bg-alt); }
.about__inner { max-width: 720px; text-align: center; margin: 0 auto; }
.about__content p { color: var(--color-text-light); font-size: 1.05rem; line-height: 1.7; }

/* ===== TESTIMONIALS ===== */
.testimonials { padding: 6rem 0; }
.testimonials__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
.testimonial {
  margin: 0; padding: 2rem; background: #fff; border-radius: 1rem;
  box-shadow: 0 8px 24px rgba(43,41,38,.06);
}
.testimonial p { font-style: italic; margin: 0 0 1rem; }
.testimonial footer { color: var(--color-text-light); font-size: .9rem; }
```

- [ ] **Step 5: Verify in browser**

Reload. Expected: "Why Linen & Loom" section with 4 icon+text columns, an "Our Story" section with centered text on a shaded background, and a 3-column testimonials grid with quote cards. No console errors.

- [ ] **Step 6: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add why-us, about, and testimonials sections"
```

---

### Task 9: Footer / Contact Section

**Files:**
- Modify: `index.html` (replace `<!-- FOOTER -->`)
- Modify: `css/styles.css` (fill in `FOOTER` section)

- [ ] **Step 1: Replace `<!-- FOOTER -->` in `index.html`**

```html
<footer id="contact" class="footer">
  <div class="container footer__inner">
    <div class="footer__brand">
      <h3>Linen &amp; Loom</h3>
      <p>Premium bedsheets, delivered with care.</p>
    </div>
    <div class="footer__contact">
      <a href="tel:+10000000000">+1 (000) 000-0000</a>
      <a href="mailto:hello@linenandloom.example">hello@linenandloom.example</a>
      <a href="https://instagram.com/" target="_blank" rel="noopener">Instagram</a>
    </div>
  </div>
  <p class="footer__copy">&copy; 2026 Linen &amp; Loom. All rights reserved.</p>
</footer>
```

- [ ] **Step 2: Fill in the `FOOTER` section of `css/styles.css`**

```css
/* ===== FOOTER ===== */
.footer { padding: 4rem 0 1.5rem; background: var(--color-text); color: var(--color-bg); }
.footer__inner { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 2rem; padding-bottom: 2rem; }
.footer__brand h3 { font-family: var(--font-heading); margin-bottom: .5rem; }
.footer__brand p { color: #C9C4BC; }
.footer__contact { display: flex; flex-direction: column; gap: .6rem; align-items: flex-end; }
.footer__contact a:hover { color: var(--color-accent); }
.footer__copy { text-align: center; font-size: .8rem; color: #9C968D; border-top: 1px solid rgba(255,255,255,.1); padding-top: 1.5rem; margin: 0 auto; width: min(1160px, 92%); }
```

- [ ] **Step 3: Verify in browser**

Reload. Expected: a dark charcoal footer with brand name/tagline on the left, contact links (phone/email/Instagram) on the right, and a copyright line below a subtle divider. Clicking the nav's "Contact" link scrolls to this footer.

- [ ] **Step 4: Commit**

```bash
git add index.html css/styles.css
git commit -m "feat: add footer/contact section"
```

---

### Task 10: Mobile Navigation

**Files:**
- Modify: `css/styles.css` (fill in `NAV_MOBILE` section)
- Modify: `js/main.js` (add `initMobileNav`; wire into init)

- [ ] **Step 1: Fill in the `NAV_MOBILE` section of `css/styles.css`**

```css
/* ===== NAV_MOBILE ===== */
@media (max-width: 780px) {
  .nav__toggle { display: flex; }
  .nav__links {
    position: fixed;
    top: var(--nav-height);
    left: 0; right: 0;
    background: var(--color-bg);
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
    padding: 2rem 0;
    transform: translateY(-120%);
    opacity: 0;
    transition: transform .3s ease, opacity .3s ease;
    box-shadow: 0 1px 0 var(--color-border);
  }
  .nav__links.is-open { transform: translateY(0); opacity: 1; }
}
```

- [ ] **Step 2: Add `initMobileNav` to the `NAV` section of `js/main.js`**

```js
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
```

- [ ] **Step 3: Wire `initMobileNav` into the init block**

```js
// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initCatalog();
  initWhatsAppLinks();
  initLightbox();
  initMobileNav();
});
```

- [ ] **Step 4: Verify in browser**

Open DevTools, toggle device toolbar, set width to 375px. Reload. Expected: nav links are hidden, a hamburger icon (3 bars) shows on the right. Click it — a full-width menu drops down with all 5 links, `aria-expanded` becomes `"true"` (check the Elements panel). Click a link — the menu closes and the page scrolls to that section.

- [ ] **Step 5: Commit**

```bash
git add css/styles.css js/main.js
git commit -m "feat: add mobile hamburger navigation"
```

---

### Task 11: Scroll Reveal Animations & Hero Parallax

**Files:**
- Modify: `css/styles.css` (fill in `SCROLL_REVEAL` section)
- Modify: `js/main.js` (fill in `SCROLL REVEAL` section; wire into init)

- [ ] **Step 1: Fill in the `SCROLL_REVEAL` section of `css/styles.css`**

```css
/* ===== SCROLL_REVEAL ===== */
.reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
.reveal.is-visible { opacity: 1; transform: translateY(0); }
```

- [ ] **Step 2: Fill in the `SCROLL REVEAL` section of `js/main.js`**

```js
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
```

- [ ] **Step 3: Wire both functions into the init block**

```js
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
```

- [ ] **Step 4: Verify in browser**

Reload and scroll from top to bottom slowly. Expected: the hero eyebrow/heading/subtext/buttons fade in on load (they start in view). Each subsequent section heading, collection tile, why-us item, about block, and testimonial card should fade+slide up into place the first time it scrolls into view, and stay visible afterward (no re-triggering on scroll-up). Scroll the hero itself — the background gradient should shift slightly slower than the foreground content (parallax). No jank or layout shift; no console errors.

Note: product cards intentionally do not use `.reveal` (they re-render on filter changes, which would conflict with the one-shot `IntersectionObserver` unobserve behavior) — their only animation is the existing hover lift from Task 5.

- [ ] **Step 5: Commit**

```bash
git add css/styles.css js/main.js
git commit -m "feat: add scroll-reveal animations and hero parallax"
```

---

### Task 12: Responsive Polish & Final Verification

**Files:**
- Modify: `css/styles.css` (fill in `RESPONSIVE` section)

- [ ] **Step 1: Fill in the `RESPONSIVE` section of `css/styles.css`**

```css
/* ===== RESPONSIVE ===== */
@media (max-width: 960px) {
  .catalog__grid { grid-template-columns: repeat(2, 1fr); }
  .collections__grid { grid-template-columns: repeat(2, 1fr); }
  .why-us__grid { grid-template-columns: repeat(2, 1fr); }
  .testimonials__grid { grid-template-columns: 1fr; }
  .lightbox__panel { grid-template-columns: 1fr; }
  .lightbox__swatch { min-height: 180px; }
}

@media (max-width: 600px) {
  .catalog__grid { grid-template-columns: 1fr; }
  .collections__grid { grid-template-columns: 1fr; }
  .why-us__grid { grid-template-columns: 1fr; }
  .hero__actions { flex-direction: column; align-items: flex-start; }
  .footer__inner { flex-direction: column; }
  .footer__contact { align-items: flex-start; }
}
```

- [ ] **Step 2: Verify at three breakpoints in DevTools device toolbar**

- **1440px (desktop):** 3-column catalog grid, 4-column collections/why-us grids, 3-column testimonials, nav links visible (no hamburger).
- **768px (tablet):** 2-column catalog/collections/why-us grids, single-column testimonials, hamburger nav active (per Task 10's 780px breakpoint).
- **375px (mobile):** single-column catalog/collections/why-us grids, stacked hero buttons, stacked footer, lightbox panel stacks image above info instead of side-by-side.

- [ ] **Step 3: Run the full manual checklist from the spec**

- [ ] WhatsApp links (floating button, hero CTA, each product card, lightbox) all generate correct `wa.me` URLs with sensible pre-filled text
- [ ] Lightbox opens from "View Details", closes via ×, overlay click, and Escape
- [ ] Nav anchor links scroll to the correct section on desktop and mobile; mobile menu closes after navigating
- [ ] Category filter tiles and pills correctly filter the catalog grid and keep the active pill in sync
- [ ] Scroll-reveal animations run once per element with no jank; hero parallax is subtle and smooth
- [ ] No errors in the browser console at any breakpoint

- [ ] **Step 4: Commit**

```bash
git add css/styles.css
git commit -m "feat: responsive polish and final verification pass"
```
