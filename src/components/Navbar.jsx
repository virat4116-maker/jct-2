import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS, COMPANY } from '../data/siteData';
import './Navbar.css';

function JCTLogoMark({ size = 36, color = '#ffffff' }) {
  return (
    <svg
      className="logo-mark"
      width={size}
      height={Math.round(size * 0.78)}
      viewBox="0 0 260 203"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 68 18 C 38 30, 18 58, 20 95 C 21 118, 32 140, 50 155"
        stroke={color} strokeWidth="11" strokeLinecap="round" fill="none" />
      <path d="M 192 185 C 222 173, 242 145, 240 108 C 239 85, 228 63, 210 48"
        stroke={color} strokeWidth="11" strokeLinecap="round" fill="none" />
      <text x="30" y="158" fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="900" fontSize="138" fill={color} letterSpacing="-4">J</text>
      <text x="118" y="148" fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="900" fontSize="82" fill={color}>c</text>
      <text x="152" y="158" fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="900" fontSize="138" fill={color} letterSpacing="-4">T</text>
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Is this the home page? (affects navbar transparency)
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navbarClass = [
    'navbar',
    scrolled ? 'navbar--scrolled' : '',
    !isHome && !scrolled ? 'navbar--solid' : '',
  ].filter(Boolean).join(' ');

  return (
    <header className={navbarClass}>
      <div className="navbar-desktop-inner">
        {/* Logo */}
        <div className="nav__header">
          <Link to="/" className="navbar__logo">
            <JCTLogoMark size={38} color="#ffffff" />
            <div className="logo-text">
              <span className="logo-text__brand">Jai Chanda Traders</span>
              <span className="logo-text__full">Carbon · Graphite · Chemicals</span>
            </div>
          </Link>
          <button
            className="nav__menu__btn"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <i className={open ? 'ri-close-line' : 'ri-menu-line'} />
          </button>
        </div>

        {/* Nav Links */}
        <ul className={`nav__links ${open ? 'open' : ''}`}>
          {NAV_LINKS.map(link => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={location.pathname === link.path ? 'active' : ''}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="nav__btns">
          <a
            href={`https://wa.me/${COMPANY.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Get A Quote
          </a>
        </div>
      </div>
    </header>
  );
}
