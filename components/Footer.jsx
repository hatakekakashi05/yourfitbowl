import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="navbar-logo">
              <Image src="/images/logo.jpg" alt="YourFitBowl Logo" width={44} height={44} style={{ borderRadius: '50%', border: '2px solid #95D5B2' }} />
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '800', fontSize: '1.4rem' }}>YourFitBowl</span>
            </Link>
            <p>{SITE_CONFIG.description}</p>
            <div className="footer-social">
              <a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                📸
              </a>
              <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                💬
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4 style={{ marginBottom: '1rem', color: '#fff' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}><Link href="/" style={{ color: 'var(--color-accent)' }}>Home</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link href="/menu" style={{ color: 'var(--color-accent)' }}>Menu</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link href="/subscriptions" style={{ color: 'var(--color-accent)' }}>Subscriptions</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link href="/about" style={{ color: 'var(--color-accent)' }}>About</Link></li>
              <li style={{ marginBottom: '0.5rem' }}><Link href="/contact" style={{ color: 'var(--color-accent)' }}>Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4>Legal</h4>
            <div className="footer-links">
              <Link href="#">Privacy Policy</Link>
              <Link href="#">Terms of Service</Link>
              <Link href="#">Refund Policy</Link>
            </div>
          </div>

          <div>
            <h4>Contact Us</h4>
            <div className="footer-links">
              <p>📍 {SITE_CONFIG.address}</p>
              <p>📞 {SITE_CONFIG.phone[0]}</p>
              <p>📞 {SITE_CONFIG.phone[1]}</p>
              <p>📧 hello@yourfitbowl.co</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} YourFitBowl. All rights reserved.</p>
          <p>Made with ❤️ in Pune</p>
        </div>
      </div>
    </footer>
  );
}
