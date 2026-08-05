# Bedsheets Business Website — Design Spec

Date: 2026-08-06

## Purpose

A lead-generation/catalog website for a bedsheets business. Visitors browse a product catalog and place orders via WhatsApp — there is no online checkout/payment. The site should present a premium/luxury bedding brand feel.

## Brand

- **Placeholder name:** "Linen & Loom" (swap for real brand name later)
- **Positioning:** Premium/luxury bedding — editorial, tactile, minimal-but-warm rather than stark minimalism
- **Palette:** Warm ivory/cream base, deep charcoal text, one muted accent color (terracotta or sage) for CTAs and highlights
- **Typography:** Elegant serif for headings (craft/luxury feel), clean sans-serif for body copy

## Site Structure

Single scroll page with a sticky nav (anchor links to each section) and a persistent floating WhatsApp button.

1. **Hero** — full-bleed lifestyle image/texture, tagline, "Shop the Collection" scroll CTA + WhatsApp CTA
2. **Collections** — 3-4 category tiles (Cotton, Linen, Silk-Blend, Kids) that scroll/filter to the product grid
3. **Product Grid** — ~10 placeholder products across the above categories, each with image, name, price, material; click opens a lightbox/detail view; each product (grid card and lightbox) has an "Order on WhatsApp" button
4. **Why Us / Craft** — 3-4 value props (fabric quality, thread count, stitching, packaging) with icons
5. **About** — short brand story blurb
6. **Testimonials** — 2-3 placeholder customer quotes
7. **Contact/Footer** — WhatsApp, phone, Instagram, email, address

## Ordering Flow

No backend, no checkout. Each "Order on WhatsApp" button builds a `https://wa.me/<placeholder-number>?text=<url-encoded message>` link, pre-filled with the product name and price. Phone number is a placeholder constant to be swapped in later.

## Tech Architecture

Static site, no framework, no build step. Built for visual polish using the `cinematic-landing-page` skill conventions (scroll-triggered reveals, subtle hero parallax, smooth product-card hover states, mobile-first responsive layout).

```
bedsheets-site/
  index.html
  css/styles.css
  js/main.js          # nav behavior, lightbox, WhatsApp link builder, scroll animations
  assets/images/       # placeholder product + hero imagery
  docs/superpowers/specs/   # this spec
```

Deployable by dropping the static files onto any static host (Netlify, Vercel, GitHub Pages, etc.) — no server required.

## Content

Placeholder catalog (~10 products) across 3 categories, e.g.:
- Egyptian Cotton Sateen — Ivory / Blush / Slate
- Pure Linen — Sage / Oat / Charcoal
- Silk-Blend — Charcoal / Ivory

Each with a placeholder price, short material description, and placeholder imagery (elegant gradient/texture placeholders since real product photography isn't available yet). Real content (names, prices, photos, WhatsApp number, business name) is swapped in later by the user.

## Testing / Verification

- Open in browser and manually verify layout at mobile, tablet, and desktop breakpoints
- Verify WhatsApp order links generate correct pre-filled messages per product
- Verify lightbox open/close and nav-anchor scrolling work
- Verify animations perform smoothly (no jank) on scroll

## Out of Scope (this iteration)

- Online payments/checkout
- CMS or backend of any kind
- Real product photography/content (placeholders only)
- Multi-page architecture (single page only, per approved approach)
