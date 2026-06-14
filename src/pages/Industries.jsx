import React from 'react';
import { useInView } from 'react-intersection-observer';
import { INDUSTRIES, COMPANY, MEDIA } from '../data/siteData';
import './Industries.css';

function FadeSection({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <div ref={ref} className={`fade-section ${inView ? 'fade-section--visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Industries() {
  return (
    <main className="industries-page page-padded">

      <section
        className="page-hero"
        style={MEDIA.industriesBg ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.72),rgba(0,0,0,0.72)), url(${MEDIA.industriesBg})` } : {}}
      >
        <div className="container">
          <span className="section-tag">Industries We Serve</span>
          <h1 className="page-hero__title">Powering<br /><span>Every Sector</span></h1>
          <p className="page-hero__sub">From tyre giants to water treatment plants — JCT's industrial portfolio serves the full spectrum of India's manufacturing economy.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="ind-full-grid">
            {INDUSTRIES.map((ind, i) => (
              <FadeSection key={ind.name} delay={i * 80}>
                <div className="ind-full-card">
                  <div className="ind-full-card__num">{String(i + 1).padStart(2, '0')}</div>
                  <div className="ind-full-card__icon">{ind.icon}</div>
                  <h3 className="ind-full-card__name">{ind.name}</h3>
                  <p className="ind-full-card__desc">{ind.description}</p>
                  <a
                    href={`https://wa.me/${COMPANY.whatsapp}?text=Inquiry for ${ind.name} sector`}
                    target="_blank" rel="noopener noreferrer"
                    className="ind-full-card__cta"
                  >
                    Inquire →
                  </a>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
