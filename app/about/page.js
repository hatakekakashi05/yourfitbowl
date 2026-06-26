import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';

export const metadata = {
  title: 'About Us | YourFitBowl',
  description: 'The story behind YourFitBowl. Built by gym bros for gym bros.',
};

export default function AboutPage() {
  return (
    <main>
      <section className="about-hero">
        <div className="container">
          <div className="section-label">🏋️ Our Story</div>
          <h1 className="section-title">The YourFitBowl Story</h1>
        </div>
      </section>

      <section className="about-story">
        <div className="container">
          <div className="about-grid">
            <div className="about-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem' }}>
              🏋️‍♂️
            </div>
            <div className="about-text">
              <blockquote className="founders-quote">
                "We were two gym bros frustrated with the lack of affordable, protein-rich meal options in Pune."
              </blockquote>
              <p>
                We know the struggle. You finish a heavy lifting session and need a solid meal. But your options are limited: either spend hours cooking and cleaning, or spend a fortune on "healthy" cafes that skimp on the actual protein.
              </p>
              <p>
                That's why we started <strong>YourFitBowl</strong>. We began by cooking for ourselves and our gym buddies. When more people started asking for our meals, we knew we had to turn it into a business.
              </p>
              <p>
                Our mission is simple: provide clean, affordable, and delicious high-protein meals. We measure the macros, we source the freshest ingredients, and we deliver it to your door so you can focus on your gains.
              </p>
            </div>
          </div>

          <div style={{ marginTop: 'var(--space-4xl)' }}>
            <h2 className="section-title text-center">What We Stand For</h2>
            <div className="values-grid">
              <div className="value-card">
                <span className="value-icon">🌿</span>
                <h3>Fresh Ingredients</h3>
                <p>No preservatives. We use locally sourced, fresh ingredients daily.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">💪</span>
                <h3>Macro-Balanced</h3>
                <p>Every bowl is designed to hit your protein and calorie goals.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">💰</span>
                <h3>Affordable</h3>
                <p>Premium nutrition shouldn't come with a premium price tag.</p>
              </div>
              <div className="value-card">
                <span className="value-icon">❤️</span>
                <h3>Made with Love</h3>
                <p>Cooked with passion, packed with care, and served hot.</p>
              </div>
            </div>
          </div>
          
          <div className="text-center" style={{ marginTop: 'var(--space-4xl)' }}>
            <p className="section-subtitle" style={{ marginBottom: 'var(--space-md)' }}>Ready to try the best protein bowls in Hadapsar?</p>
            <div className="hero-cta-group" style={{ justifyContent: 'center' }}>
              <Link href="/contact" className="btn btn-secondary">Contact Us</Link>
              <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
