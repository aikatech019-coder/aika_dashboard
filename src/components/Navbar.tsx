'use client';

import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#" className="navbar-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            AIKA
          </a>
          <ul className="navbar-links">
            <li><a href="#collections" onClick={(e) => { e.preventDefault(); handleNav('collections'); }}>Collections</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); handleNav('about'); }}>About</a></li>
            <li><a href="#inquiries" onClick={(e) => { e.preventDefault(); handleNav('inquiries'); }}>Inquiries</a></li>
            {/* <li><a href="/api/inquiries" download className="export-link" style={{ fontWeight: 600, color: 'var(--primary)' }}>Export Data</a></li> */}
          </ul>
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a href="#collections" onClick={(e) => { e.preventDefault(); handleNav('collections'); }}>Collections</a>
        <a href="#about" onClick={(e) => { e.preventDefault(); handleNav('about'); }}>About</a>
        <a href="#inquiries" onClick={(e) => { e.preventDefault(); handleNav('inquiries'); }}>Inquiries</a>
        <a href="/api/inquiries" download style={{ padding: '0.5rem 1rem', background: 'var(--primary)', color: 'white', borderRadius: '4px', textAlign: 'center', marginTop: '1rem' }}>Export Data</a>
      </div>
    </>
  );
}
