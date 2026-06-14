import React, { useState } from 'react';
import { COMPANY, MEDIA } from '../data/siteData';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', product: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page page-padded">

      <section
        className="page-hero"
        style={MEDIA.contactBg ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.72),rgba(0,0,0,0.72)), url(${MEDIA.contactBg})` } : {}}
      >
        <div className="container">
          <span className="section-tag">Contact Us</span>
          <h1 className="page-hero__title">Let's Build<br /><span>Together</span></h1>
          <p className="page-hero__sub">
            Reach out for product inquiries, technical specifications, pricing, or partnership discussions.
            Our team responds within 24 hours.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">

          {/* Info Side */}
          <div className="contact-info">
            <span className="section-tag">Get In Touch</span>
            <h2 className="section-title">We'd Love to<br /><span>Hear From You</span></h2>
            <p className="section-sub" style={{ marginTop: 16, marginBottom: 32 }}>
              Whether you need a product quote, technical datasheet, or a long-term supply partner — we're here.
            </p>

            <div className="contact-info-item">
              <div className="contact-info-icon">📍</div>
              <div>
                <h4>Office Address</h4>
                <p>{COMPANY.address}</p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <a href={`tel:${COMPANY.phone}`}>{COMPANY.phone}</a>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon">✉</div>
              <div>
                <h4>Email</h4>
                <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-info-icon">📲</div>
              <div>
                <h4>WhatsApp</h4>
                <a
                  href={`https://wa.me/${COMPANY.whatsapp}`}
                  target="_blank" rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="contact-map" style={{ marginTop: 24 }}>
              <iframe
                src={COMPANY.mapEmbed}
                width="100%" height="220"
                style={{ border: 0, borderRadius: 8 }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JCT Office Location"
              />
            </div>
          </div>

          {/* Form Side */}
          <div className="contact-form">
            {submitted ? (
              <div className="form-success">
                <div className="form-success__icon">✅</div>
                <h3>Thank You!</h3>
                <p>Your enquiry has been received. Our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h3>Send an Enquiry</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name *</label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                    </div>
                    <div className="form-group">
                      <label>Company Name</label>
                      <input name="company" value={form.company} onChange={handleChange} placeholder="Your company" />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone *</label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@company.com" />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Product of Interest</label>
                    <select name="product" value={form.product} onChange={handleChange}>
                      <option value="">Select a product category</option>
                      <option>Carbon Black</option>
                      <option>Graphite Products</option>
                      <option>Zinc Oxide</option>
                      <option>Mineral Products (PCC / Talc / China Clay)</option>
                      <option>Masterbatch & Polymers</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Message *</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      placeholder="Describe your requirement, quantity, and any specific grades needed..."
                      rows={5} required
                    />
                  </div>
                  <button type="submit" className="btn">Submit Enquiry →</button>
                </form>
              </>
            )}
          </div>

        </div>
      </section>

    </main>
  );
}
