import React from 'react';
import './Gallery.css';

const GALLERY_ITEMS = [
  { label: 'Manufacturing Facility', bg: '/images/backgrounds/factory-bg.jpg' },
  { label: 'Product Range', bg: '/images/backgrounds/products-bg.jpg' },
  { label: 'Our Team', bg: '/images/backgrounds/about-bg.jpg' },
  { label: 'Industries Served', bg: '/images/backgrounds/industries-bg.jpg' },
  { label: 'Quality Lab', bg: '/images/backgrounds/hero-bg.jpg' },
  { label: 'Dispatch & Logistics', bg: '/images/backgrounds/cta-bg.jpg' },
];

export default function Gallery() {
  return (
    <main className="gallery-page page-padded">

      <section className="page-hero">
        <div className="container">
          <span className="section-tag">Gallery</span>
          <h1 className="page-hero__title">Our <span>Facilities</span></h1>
          <p className="page-hero__sub">
            A glimpse into JCT's warehousing, quality labs, and operations across India.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item, i) => (
              <div
                key={i}
                className="gallery-item"
                style={{
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4)), url(${item.bg})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  color: '#fff',
                  fontWeight: 600,
                  fontSize: '1rem',
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
