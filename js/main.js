// ===== CONFIG =====

// ===== PRODUCTS =====

// ===== HELPERS =====

// ===== CATALOG RENDER =====

// ===== WHATSAPP LINKS =====

// ===== LIGHTBOX =====

// ===== NAV =====
function initNavScroll() {
  const nav = document.getElementById('site-nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
  });
}

// ===== SCROLL REVEAL =====

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
});
