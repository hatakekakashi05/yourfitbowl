'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link href="/" className="navbar-logo" onClick={closeMobileMenu}>
          <Image src="/images/logo.jpg" alt="YourFitBowl Logo" width={44} height={44} />
          <span>YourFitBowl</span>
        </Link>

        <nav className="navbar-links">
          <Link href="/">Home</Link>
          <Link href="/menu">Menu</Link>
          <Link href="/subscriptions">Subscriptions</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a
            href={SITE_CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary navbar-cta"
          >
            Order Now
          </a>
        </nav>

        <button
          className={`mobile-toggle ${mobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <Link href="/" onClick={closeMobileMenu}>Home</Link>
          <Link href="/menu" onClick={closeMobileMenu}>Menu</Link>
          <Link href="/subscriptions" onClick={closeMobileMenu}>Subscriptions</Link>
          <Link href="/about" onClick={closeMobileMenu}>About</Link>
          <Link href="/contact" onClick={closeMobileMenu}>Contact</Link>
          <a
            href={SITE_CONFIG.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={closeMobileMenu}
          >
            Order Now
          </a>
        </div>
      </div>
    </header>
  );
}
