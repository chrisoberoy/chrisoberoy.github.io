import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import portraitImg from '../assets/krishna-portrait.jpg';
import { profile } from '../data/resumeData';

const navLinks = [
  { href: '#work', label: 'Projects' },
  { href: '#journey', label: 'Journey' },
  { href: '#stack', label: 'Stack' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap nav-inner">
        <a className="brand" href="#home" aria-label="Krishna Sharma Home">
          <span className="brand-avatar-wrap" aria-hidden="true">
            <img
              src={portraitImg}
              alt=""
              width={38}
              height={38}
              className="brand-avatar"
            />
            <span className="brand-online-dot" />
          </span>
          <span className="brand-text">
            <strong>Krishna Sharma</strong>
            <small>android · ai · full-stack</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="nav-resume"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
          <a className="nav-cta" href={`mailto:${profile.email}`}>
            <span>Hire / Connect</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="mobile-nav wrap" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            View Resume PDF
          </a>
        </nav>
      )}
    </header>
  );
}
