import React from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { COMPANY, STATS, CERTIFICATIONS, MEDIA } from '../data/siteData';
import './About.css';

function FadeSection({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });
  return (
    <div ref={ref} className={`fade-section ${inView ? 'fade-section--visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const TIMELINE = [
  { year: "1998", title: "Founded", desc: "Jai Chanda Traders established in Delhi with a focus on carbon black distribution to the local rubber industry." },
  { year: "2003", title: "Regional Expansion", desc: "Expanded operations to cover North and West India, adding graphite and rubber chemicals to the portfolio." },
  { year: "2009", title: "ISO 9001 Certified", desc: "Achieved ISO 9001 quality management certification, underscoring commitment to consistent excellence." },
  { year: "2014", title: "Pan-India Network", desc: "Launched distribution hubs across 12 states; introduced the JCT Chem division for rubber chemicals." },
  { year: "2019", title: "JCT Poly Launch", desc: "Entered the masterbatch and polymer compounds segment with the JCT Poly brand." },
  { year: "2024", title: "Export Ready", desc: "Achieved REACH compliance and began export of specialty carbon products to South-East Asian markets." },
];

const VALUES = [
  { icon: "◉", title: "Quality First", body: "Every batch is tested. Every product certified. Zero compromise on material specifications." },
  { icon: "▦", title: "Transparency", body: "Honest pricing, clear documentation, and traceable supply chains at every step." },
  { icon: "⬡", title: "Technical Depth", body: "Our team holds expertise across polymer science, carbon chemistry, and industrial applications." },
  { icon: "◎", title: "Customer Centricity", body: "We solve problems, not just process orders. Long-term partnerships are our measure of success." },
];

export default function About() {
  return (
    <main className="about page-padded">

      {/* ── Page Hero ── */}
      <section
        className="page-hero"
        style={MEDIA.aboutBg ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.72),rgba(0,0,0,0.72)), url(${MEDIA.aboutBg})` } : {}}
      >
        <div className="container">
          <span className="section-tag">About Us</span>
          <h1 className="page-hero__title">
            25 Years of<br /><span>Industrial Excellence</span>
          </h1>
          <p className="page-hero__sub">
            From a single-product distributor to India's most trusted multi-brand
            carbon and industrial manufacturing partner.
          </p>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section
        className="section"
        style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.93), rgba(255,255,255,0.93)), url(${MEDIA.productsBg || '/images/backgrounds/products-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <div className="container">
          <div className="about-story">
            <FadeSection>
              <div className="about-story__left">
                <span className="section-tag">Our Story</span>
                <h2 className="section-title">Rooted in<br /><span>Carbon.</span><br />Growing with India.</h2>
              </div>
            </FadeSection>
            <FadeSection delay={100}>
              <div className="about-story__right">
                <p className="section-sub">
                  Founded in {COMPANY.founded} by a team of material science professionals, Jai Chanda Traders
                  began as a specialized distributor of carbon black to the Delhi-NCR rubber industry. Over two
                  and a half decades, we transformed into a nationally recognized multi-brand industrial supplier
                  trusted by over 1,200 manufacturers across India.
                </p>
                <p className="section-sub" style={{ marginTop: 16 }}>
                  Our growth has been driven not by compromise, but by specialization. We built four distinct
                  sub-brands — JCT Carbon, JCT Graphite, JCT Chem, and JCT Poly — each with its own technical
                  team, product range, and quality benchmark. Today, JCT is synonymous with reliability, depth
                  of product knowledge, and the relentless pursuit of industrial excellence.
                </p>
                <div style={{ marginTop: 28 }}>
                  <Link to="/contact" className="btn">Partner With Us →</Link>
                </div>
              </div>
            </FadeSection>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section
        className="section carbon-grid"
        style={{ backgroundImage: `linear-gradient(rgba(17,24,39,0.94), rgba(17,24,39,0.94)), url(${MEDIA.factoryBg || '/images/backgrounds/factory-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-tag">Our Journey</span>
              <h2 className="section-title">Milestones That<br /><span>Define Us</span></h2>
            </div>
          </FadeSection>
          <div className="timeline">
            {TIMELINE.map((item, i) => (
              <FadeSection key={item.year} delay={i * 80}>
                <div className="timeline__item">
                  <div className="timeline__year">{item.year}</div>
                  <div className="timeline__dot-col">
                    <div className="timeline__dot" />
                  </div>
                  <div className="timeline__content">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section
        className="section"
        style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.92), rgba(255,255,255,0.92)), url(${MEDIA.industriesBg || '/images/backgrounds/industries-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-tag">Core Values</span>
              <h2 className="section-title">What Drives <span>JCT</span></h2>
            </div>
          </FadeSection>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <FadeSection key={v.title} delay={i * 80}>
                <div className="value-card">
                  <div className="value-card__icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        className="section"
        style={{ backgroundImage: `linear-gradient(rgba(212,42,10,0.92), rgba(180,20,5,0.92)), url(${MEDIA.heroBgImage || '/images/backgrounds/hero-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <div className="container">
          <div className="about-stats">
            {STATS.slice(0, 6).map((s, i) => (
              <FadeSection key={s.label} delay={i * 60}>
                <div className="about-stat">
                  <div className="about-stat__num">{s.value}{s.suffix}</div>
                  <div className="about-stat__label">{s.label}</div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section
        className="section"
        style={{ backgroundImage: `linear-gradient(rgba(255,255,255,0.94), rgba(255,255,255,0.94)), url(${MEDIA.aboutBg || '/images/backgrounds/about-bg.jpg'})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
      >
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-tag">Certifications</span>
              <h2 className="section-title">Quality <span>Assured</span></h2>
            </div>
          </FadeSection>
          <div className="certs-grid">
            {CERTIFICATIONS.map((c, i) => (
              <FadeSection key={c.name} delay={i * 80}>
                <div className="cert-card">
                  <div className="cert-card__badge">{c.name.split(' ')[0]}</div>
                  <div>
                    <h4>{c.name}</h4>
                    <p>{c.body}</p>
                    <span>{c.desc}</span>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
