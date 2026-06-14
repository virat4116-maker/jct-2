import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { PRODUCTS, PRODUCT_CATEGORIES, COMPANY, MEDIA } from '../data/siteData';
import './Products.css';

function FadeSection({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <div ref={ref} className={`fade-section ${inView ? 'fade-section--visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const categories = ['All', ...PRODUCT_CATEGORIES];

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="products-page page-padded">

      <section
        className="page-hero"
        style={MEDIA.productsBg ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.72),rgba(0,0,0,0.72)), url(${MEDIA.productsBg})` } : {}}
      >
        <div className="container">
          <span className="section-tag">Product Catalogue</span>
          <h1 className="page-hero__title">Our Complete<br /><span>Product Range</span></h1>
          <p className="page-hero__sub">
            500+ industrial materials across Carbon Black, Graphite, Zinc Oxide, Mineral Powders,
            and Polymer Compounds — all ISO certified and ready for dispatch.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">

          {/* Filters */}
          <div className="products-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="products-search">
            <span className="products-search__icon">🔍</span>
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="products-empty">
              <p>No products found. Try adjusting your search or filter.</p>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map((prod, i) => (
                <FadeSection key={prod.id} delay={i * 50}>
                  <div className="prod-card">
                    <div className="prod-card__inner">
                      {prod.badge && <span className="prod-card__badge">{prod.badge}</span>}
                      <div className="prod-card__cat-bar">{prod.category}</div>
                      <div className="prod-card__brand">{prod.brand}</div>
                      <h3 className="prod-card__name">{prod.name}</h3>
                      <p className="prod-card__desc">{prod.description}</p>
                      <div className="prod-card__specs">
                        {prod.specs.slice(0, 2).map(s => <span key={s}>{s}</span>)}
                      </div>
                      <div className="prod-card__foot">
                        <a
                          href={`https://wa.me/${COMPANY.whatsapp}?text=Inquiry for ${prod.name}`}
                          target="_blank" rel="noopener noreferrer"
                          className="prod-card__btn--fire"
                        >
                          Inquire Now
                        </a>
                        <button className="prod-card__btn--line">⬇ Brochure</button>
                      </div>
                    </div>
                  </div>
                </FadeSection>
              ))}
            </div>
          )}

          {/* CTA */}
          <div className="products-cta">
            <div>
              <h3>Can't find what you need?</h3>
              <p>We source custom grades and specialty products on request.</p>
            </div>
            <div className="products-cta__btns">
              <a
                href={`https://wa.me/${COMPANY.whatsapp}?text=Custom product inquiry`}
                target="_blank" rel="noopener noreferrer"
                className="btn"
              >
                📲 WhatsApp Us
              </a>
            </div>
          </div>

        </div>
      </section>

    </main>
  );
}
