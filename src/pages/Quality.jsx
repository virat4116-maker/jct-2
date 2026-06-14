import React from 'react';
import { useInView } from 'react-intersection-observer';
import { CERTIFICATIONS } from '../data/siteData';
import './Quality.css';

function FadeSection({ children, delay = 0 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  return (
    <div ref={ref} className={`fade-section ${inView ? 'fade-section--visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const PROCESS = [
  { step: "01", title: "Raw Material Inspection", desc: "Every incoming batch is tested against specification sheets from approved suppliers before acceptance." },
  { step: "02", title: "In-house Lab Testing", desc: "On-site analytical lab conducts particle size, moisture, pH, and purity tests on representative samples." },
  { step: "03", title: "Lot Traceability", desc: "Unique batch codes ensure complete traceability from procurement to final dispatch." },
  { step: "04", title: "Third-party Verification", desc: "Critical shipments are independently verified by accredited NABL-certified laboratories." },
  { step: "05", title: "COA & Documentation", desc: "Every shipment is accompanied by Certificate of Analysis, Safety Data Sheet, and Packing Declaration." },
  { step: "06", title: "Post-delivery Support", desc: "Technical team remains available for application support and any quality concerns post-delivery." },
];

export default function Quality() {
  return (
    <main className="quality-page page-padded">

      <section className="page-hero">
        <div className="container">
          <span className="section-tag">Certifications & Quality</span>
          <h1 className="page-hero__title">Quality<br /><span>Without Compromise</span></h1>
          <p className="page-hero__sub">ISO-certified systems, rigorous testing protocols, and full traceability — at every step, from source to delivery.</p>
        </div>
      </section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-tag">Certifications</span>
              <h2 className="section-title">Certified for <span>Excellence</span></h2>
            </div>
          </FadeSection>
          <div className="quality-certs-grid">
            {CERTIFICATIONS.map((c, i) => (
              <FadeSection key={c.name} delay={i * 80}>
                <div className="quality-cert-card">
                  <div className="quality-cert-badge">{c.name.split(' ')[0]}</div>
                  <div>
                    <h4>{c.name}</h4>
                    <p className="cert-body">{c.body}</p>
                    <p>{c.desc}</p>
                  </div>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

      {/* QA Process */}
      <section className="section carbon-grid">
        <div className="container">
          <FadeSection>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <span className="section-tag">Quality Process</span>
              <h2 className="section-title">Our 6-Step <span>QA Process</span></h2>
            </div>
          </FadeSection>
          <div className="quality-processes">
            {PROCESS.map((p, i) => (
              <FadeSection key={p.step} delay={i * 80}>
                <div className="quality-process">
                  <h4>{p.step}. {p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </FadeSection>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
