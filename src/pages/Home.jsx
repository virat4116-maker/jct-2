import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { STATS, WHY_JCT, BRANDS, PRODUCTS, INDUSTRIES, COMPANY, MEDIA } from '../data/siteData';
import './Home.css';

/* ── Scroll Reveal ── */
function Reveal({ children, className = '', delay = 0, direction = 'up' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  return (
    <div
      ref={ref}
      className={`reveal reveal--${direction} ${inView ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ── Testimonials data ── */
const TESTIMONIALS = [
  {
    quote: "Partnering with JCT has been a game-changer for our tyre manufacturing operations. Their carbon black quality is unmatched and the delivery is always on time. Truly a reliable industrial partner.",
    name: "Rajesh Mehta",
    title: "Production Director, Apex Tyre Industries",
  },
  {
    quote: "JCT Chem's Zinc Oxide grades have significantly improved our rubber compound performance. Their technical support team understands our requirements and always delivers solutions, not just products.",
    name: "Sunita Sharma",
    title: "R&D Head, National Rubber Works",
  },
  {
    quote: "We've worked with JCT for over a decade across multiple product lines. Their consistency, pricing, and pan-India logistics make them our first and only call for industrial materials.",
    name: "Vijay Kapoor",
    title: "Procurement Manager, ColorCoat Paints",
  },
];

/* ── FAQ/Accordion item ── */
function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq__card ${open ? 'active' : ''}`}>
      <div className="faq__header" onClick={() => setOpen(o => !o)}>
        <h4>{question}</h4>
        <span><i className="ri-arrow-down-s-line" /></span>
      </div>
      <div className="faq__description">{answer}</div>
    </div>
  );
}

const WHY_FAQ = [
  { q: "What types of industrial products do you offer?", a: "JCT supplies a diverse range including Carbon Black (powder & granule grades), Activated Carbon, Flake & Expanded Graphite, Zinc Oxide (multiple grades), Precipitated Calcium Carbonate, Talc Powder, China Clay, and Polymer Masterbatches — covering tyre, rubber, paint, plastics, and energy sectors." },
  { q: "Which industries do you serve across India?", a: "We serve the Tyre & Rubber, Paint & Coatings, Plastics & Polymers, Energy & Batteries, Water Treatment, Automotive, Paper & Packaging, and Ceramics industries — with distribution across 18+ states via our pan-India logistics network." },
  { q: "Do you provide technical support for product selection?", a: "Yes. Our dedicated application engineers work closely with your R&D and procurement teams to recommend the right grades, assist with formulation, and ensure the material meets your specific performance requirements." },
  { q: "What quality certifications do you hold?", a: "JCT holds ISO 9001:2015 (Quality Management) and ISO 14001:2015 (Environmental Management) certifications. Our export-grade products are REACH compliant, and our domestic range is BIS registered for applicable categories." },
];

/* ── Simple testimonial carousel ── */
function ClientCarousel() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % TESTIMONIALS.length), 4500);
    return () => clearInterval(t);
  }, []);
  const t = TESTIMONIALS[active];
  return (
    <div className="client__carousel">
      <div className="client__card">
        <span><i className="ri-double-quotes-l" /></span>
        <p key={active} className="client__quote">{t.quote}</p>
        <div className="client__details">
          <div className="client__avatar">{t.name.charAt(0)}</div>
          <div>
            <h4>{t.name}</h4>
            <h5>{t.title}</h5>
          </div>
        </div>
      </div>
      <div className="client__dots">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            className={`client__dot ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Featured products (3 article-style cards) ── */
const FEATURED_IDS = ['cb-asp', 'zno-diamond', 'gph-flake'];

export default function Home() {
  const featuredProducts = FEATURED_IDS
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter(Boolean);

  return (
    <main className="home">

      {/* ══════════════════════════════
          HERO — Dark full-bleed image
          (Secttre header style)
      ══════════════════════════════ */}
      <header
        className="header"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.76),rgba(0,0,0,0.76)), url(${MEDIA.heroBgImage || '/images/backgrounds/hero-bg.jpg'})` }}
      >
        <div className="section__container header__container" id="home">
          <Reveal direction="up">
            <p className="header__eyebrow">INDUSTRIAL MANUFACTURING</p>
          </Reveal>
          <Reveal direction="up" delay={120}>
            <h1>India's Trusted Carbon &amp; Industrial Supplier</h1>
          </Reveal>
          <Reveal direction="up" delay={260}>
            <div className="header__flex">
              <div className="header__card">
                <span><i className="ri-store-2-fill" /></span>
                <div>
                  <h5>25+ Years</h5>
                  <h4>Of Excellence</h4>
                </div>
              </div>
              <div className="header__card">
                <span><i className="ri-building-fill" /></span>
                <div>
                  <h5>500+ Products</h5>
                  <h4>In Portfolio</h4>
                </div>
              </div>
              <div className="header__card">
                <span><i className="ri-stackshare-line" /></span>
                <div>
                  <h5>1,200+ Clients</h5>
                  <h4>Nationwide</h4>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal direction="up" delay={380}>
            <div className="header__actions">
              <Link to="/products" className="btn">Explore Products</Link>
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank" rel="noopener noreferrer"
                className="btn header__btn-ghost"
              >
                📲 WhatsApp Quote
              </a>
            </div>
          </Reveal>
        </div>
      </header>

      {/* ══════════════════════════════
          STATS STRIP
      ══════════════════════════════ */}
      <div className="stats__strip">
        {STATS.map((s, i) => (
          <div key={i} className="stats__item">
            <span className="stats__val">{s.value}{s.suffix}</span>
            <span className="stats__label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ══════════════════════════════
          ABOUT — 2-col header + 3 image cards
          (Secttre about style)
      ══════════════════════════════ */}
      <section className="section__container about__container" id="about">
        <div className="about__header">
          <Reveal direction="left">
            <div>
              <h3 className="section__subheader">About JCT</h3>
              <h2 className="section__header">
                One Company.<br />Infinite Industrial Materials.
              </h2>
            </div>
          </Reveal>
          <Reveal direction="right" delay={100}>
            <p className="section__description">
              Jai Chanda Traders (JCT) is a nationally recognized distributor and specialty manufacturer
              of carbon-based industrial products. Founded in {COMPANY.founded}, we have built an
              unrivalled portfolio spanning Carbon Black, Graphite, Rubber Chemicals, and Polymer Compounds
              — delivered with technical precision across 18+ Indian states.
            </p>
          </Reveal>
        </div>
        <div className="about__grid">
          {[
            { label: 'CARBON', title: 'Premium Carbon Black & Activated Carbon', bg: MEDIA.productsBg || '/images/backgrounds/products-bg.jpg' },
            { label: 'GRAPHITE', title: 'High-Purity Graphite & Specialty Products', bg: MEDIA.factoryBg || '/images/backgrounds/factory-bg.jpg' },
            { label: 'CHEMICALS', title: 'Zinc Oxide, PCC, Talc & Mineral Powders', bg: MEDIA.industriesBg || '/images/backgrounds/industries-bg.jpg' },
          ].map((card, i) => (
            <Reveal key={i} delay={i * 100}>
              <div
                className="about__card"
                style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.68)), url(${card.bg})` }}
              >
                <p>{card.label}</p>
                <h4>{card.title}</h4>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          WHY JCT — Image + FAQ accordion
          (Secttre faq style)
      ══════════════════════════════ */}
      <section className="section__container faq__container" id="why">
        <Reveal direction="left" className="faq__image">
          <img
            src={MEDIA.aboutBg || '/images/backgrounds/about-bg.jpg'}
            alt="JCT Factory"
          />
        </Reveal>
        <Reveal direction="right" delay={100} className="faq__content">
          <h3 className="section__subheader">Why Choose JCT</h3>
          <h2 className="section__header">Frequently Asked Questions</h2>
          <p className="section__description">
            Over 25 years of expertise, ISO-certified quality, and pan-India distribution
            make JCT the trusted choice for India's most demanding industries.
          </p>
          <div className="faq__grid">
            {WHY_FAQ.map((item, i) => (
              <FAQItem key={i} index={i} question={item.q} answer={item.a} />
            ))}
          </div>
        </Reveal>
      </section>

      {/* ══════════════════════════════
          PRODUCTS — Article-style grid
          (Secttre articles style)
      ══════════════════════════════ */}
      <section className="section__container article__container" id="products">
        <Reveal>
          <h3 className="section__subheader">Our Products</h3>
          <h2 className="section__header">Featured Products</h2>
        </Reveal>
        <div className="article__grid">
          {featuredProducts.map((prod, i) => (
            <Reveal key={prod.id} delay={i * 120} className="article__card">
              <div
                className="article__card-img"
                style={{ backgroundImage: prod.image ? `url(${prod.image})` : undefined }}
              >
                {!prod.image && (
                  <div className="article__card-icon">
                    {prod.category === 'Carbon Black' ? '◼' : prod.category === 'Graphite' ? '◈' : '◆'}
                  </div>
                )}
              </div>
              <div className="article__card-meta">
                <span className="article__card-brand">{prod.brand}</span>
                <Link to="/products" className="article__card-tag">{prod.category}</Link>
              </div>
              <h4>{prod.name}</h4>
              <p className="article__card-desc">{prod.description.slice(0, 100)}…</p>
              <Link to="/products" className="article__card-link">View All Products →</Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          INDUSTRIES — 4-column grid
      ══════════════════════════════ */}
      <section
        className="section__container industries__container"
        id="industries"
        style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.93)), url(${MEDIA.productsBg || '/images/backgrounds/products-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <Reveal>
          <h3 className="section__subheader">Industries We Serve</h3>
          <h2 className="section__header">Powering Every Sector</h2>
        </Reveal>
        <div className="industries__grid">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={i} delay={i * 60} className="industry__card">
              <span className="industry__icon">{ind.icon}</span>
              <h4>{ind.name}</h4>
              <p>{ind.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          CLIENT TESTIMONIALS
          (Secttre client style)
      ══════════════════════════════ */}
      <section
        className="section__container client__container"
        id="testimonials"
        style={{ backgroundImage: `linear-gradient(rgba(17,24,39,0.88), rgba(17,24,39,0.88)), url(${MEDIA.factoryBg || '/images/backgrounds/factory-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <Reveal>
          <h3 className="section__subheader">Testimonials</h3>
          <h2 className="section__header">Client's Testimonials</h2>
        </Reveal>
        <ClientCarousel />
      </section>

      {/* ══════════════════════════════
          CTA BANNER
          (Secttre banner style)
      ══════════════════════════════ */}
      <section
        className="banner"
        style={{ backgroundImage: `linear-gradient(rgba(30,10,5,0.88), rgba(30,10,5,0.88)), url(${MEDIA.ctaBg || '/images/backgrounds/cta-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <div className="section__container banner__container">
          <Reveal direction="left" className="banner__content">
            <h3 className="section__subheader">Contact Us</h3>
            <h2 className="section__header">Ready to Source Smarter?</h2>
            <p className="section__description">
              Get pricing, technical datasheets, and sample requests within 24 hours.
              Our team is ready to support your material requirements.
            </p>
          </Reveal>
          <Reveal direction="right" delay={150} className="banner__actions">
            <Link to="/contact" className="btn">Send Enquiry</Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="btn-outline"
            >
              📲 WhatsApp Us
            </a>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
