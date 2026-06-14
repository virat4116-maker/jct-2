import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY, NAV_LINKS, BRANDS } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="section__container footer__container">
        {/* About Col */}
        <div className="footer__col">
          <h4>About JCT</h4>
          <p>
            Founded in {COMPANY.founded}, Jai Chanda Traders is a nationally recognized distributor
            of carbon, graphite, and industrial chemicals — serving 1,200+ clients across 18+ Indian states
            with ISO-certified quality and technical expertise.
          </p>
          <Link to="/contact" className="btn">Contact Us</Link>
        </div>

        {/* Quick Links */}
        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul className="footer__links">
            {NAV_LINKS.map(l => (
              <li key={l.path}><Link to={l.path}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className="footer__col">
          <h4>Get In Touch</h4>
          <div className="footer__contact-info">
            <p className="footer__contact-row">
              <span>📍</span> {COMPANY.address}
            </p>
            <a href={`tel:${COMPANY.phone}`} className="footer__contact-row">
              <span>📞</span> {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="footer__contact-row">
              <span>✉</span> {COMPANY.email}
            </a>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="footer__contact-row footer__whatsapp"
            >
              <span>📲</span> WhatsApp Us
            </a>
          </div>
          <div className="footer__socials">
            <a href="#" aria-label="LinkedIn"><i className="ri-linkedin-fill" /></a>
            <a href="#" aria-label="Twitter"><i className="ri-twitter-fill" /></a>
            <a href="#" aria-label="YouTube"><i className="ri-youtube-fill" /></a>
            <a href="#" aria-label="Instagram"><i className="ri-instagram-line" /></a>
          </div>
        </div>
      </div>

      <div className="footer__bar">
        <p>Copyright © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
        <p className="footer__gst">GST: {COMPANY.gst}</p>
      </div>
    </footer>
  );
}
