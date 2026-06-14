# JCT Website — Secttre Design

This is the Jai Chanda Traders website redesigned with the **Secttre** visual style:
- **Font**: Poppins (clean, modern)
- **Primary color**: JCT Red `#D42A0A`
- **Navbar**: Solid red mobile bar + transparent desktop overlay
- **Hero**: Full-bleed dark image with white text + service cards
- **About**: 2-col header + 3 background-image overlay cards
- **FAQ/Why JCT**: Image left + accordion questions right
- **Products**: Article-style 3-col card grid
- **Industries**: 4-col hover grid
- **Testimonials**: Auto-rotating carousel
- **CTA Banner**: Light background strip with action buttons
- **Footer**: 3-col with links, contact info, social icons

## Setup

```bash
npm install
npm start
```

## Background Images

Drop your images into `public/images/backgrounds/`:
- `hero-bg.jpg` — home hero section
- `about-bg.jpg` — about page hero + FAQ section
- `products-bg.jpg` — products page hero + about card 1
- `factory-bg.jpg` — about card 2
- `industries-bg.jpg` — industries page hero + about card 3
- `contact-bg.jpg` — contact page hero
- `cta-bg.jpg` — gallery card

All images already present from the previous version will work automatically.

## Product Images

Drop product images into `public/images/products/` and set the path in `src/data/siteData.js`.

## Content

All content is managed in `src/data/siteData.js`. Update company details, products, brands, industries, etc. from there.
