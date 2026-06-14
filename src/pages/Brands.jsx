import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { BRANDS, PRODUCTS, COMPANY } from '../data/siteData';
import './Brands.css';

function FadeSection({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <div ref={ref} className={`fade-section ${inView ? 'fade-section--visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Brands() {
  const [activeBrand, setActiveBrand] = useState(BRANDS[0].id);
  const brand = BRANDS.find(b => b.id === activeBrand);
  const brandProducts = PRODUCTS.filter(p => p.brand === brand.name);

  return (
    <main className="brands-page page-padded">

      <section className="page-hero">
        <div className="container">
          <span className="section-tag">Our Brands</span>
          <h1 className="page-hero__title">Four Brands.<br /><span>One Vision.</span></h1>
          <p className="page-hero__sub">
            Specialized sub-brands built around deep product expertise, each serving distinct industrial
            segments with precision-engineered solutions.
          </p>
        </div>
      </section>

      {/* Brand Tabs */}
      <div className="brand-selector">
        <div className="container">
          <div className="brand-tabs">
            {BRANDS.map(b => (
              <button
                key={b.id}
                className={`brand-tab ${activeBrand === b.id ? 'brand-tab--active' : ''}`}
                onClick={() => setActiveBrand(b.id)}
              >
                <span className="brand-tab__icon">{b.icon}</span>
                <span className="brand-tab__name">{b.name}</span>
                <span className="brand-tab__short">{b.short}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Brand Detail */}
      <section className="section">
        <div className="container">
          <div className="brand-detail-grid">
            <FadeSection>
              <div>
                <span className="brand-detail__badge">{brand.short}</span>
                <h2 className="brand-detail__title">{brand.name}</h2>
                <p className="brand-detail__tagline">{brand.tagline}</p>
                <p className="brand-detail__desc">{brand.description}</p>
                <div className="brand-detail__products">
                  <h4>Products in this range</h4>
                  <ul>
                    {brand.products.map(p => <li key={p}>{p}</li>)}
                  </ul>
                </div>
                <div style={{ marginTop: 24 }}>
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}?text=Inquiry about ${brand.name} products`}
                    target="_blank" rel="noopener noreferrer"
                    className="btn"
                  >
                    Inquire About {brand.short} →
                  </a>
                </div>
              </div>
            </FadeSection>
            <FadeSection delay={100}>
              {brandProducts.length > 0 && (
                <div className="brand-products-grid">
                  {brandProducts.map((p, i) => (
                    <div key={p.id} className="brand-prod-card">
                      <div className="brand-prod-card__cat">{p.category}</div>
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </FadeSection>
          </div>
        </div>
      </section>

      {/* All Brands Overview */}
      <section className="section" style={{ background: 'var(--extra-light)' }}>
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-tag">Brand Overview</span>
              <h2 className="section-title">The JCT <span>Family</span></h2>
            </div>
          </FadeSection>
          <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            {BRANDS.map((b, i) => (
              <FadeSection key={b.id} delay={i * 80}>
                <div
                  className="industry__card"
                  style={{ cursor: 'pointer', borderLeftColor: b.color }}
                  onClick={() => { setActiveBrand(b.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                >
                  <span className="industry__icon">{b.icon}</span>
                  <h4>{b.name}</h4>
                  <p>{b.tagline} — {b.products.length} products</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
