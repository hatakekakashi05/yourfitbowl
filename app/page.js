import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG, TESTIMONIALS } from '@/lib/constants';
import MenuCard from '@/components/MenuCard';
import prisma from '@/lib/prisma';

export default async function Home() {
  const allItems = await prisma.menuItem.findMany({
    orderBy: { createdAt: 'desc' }
  });
  
  // Get top 4 popular items, or just first 4 if none marked popular
  const popularBowls = allItems.filter(i => i.isPopular).slice(0, 4);
  const displayBowls = popularBowls.length > 0 ? popularBowls : allItems.slice(0, 4);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-floating-shapes">
          <div className="shape"></div>
          <div className="shape"></div>
          <div className="shape"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">🥗 Protein-Packed Bowls</div>
            <h1 className="hero-title">
              Fuel Your <span className="highlight">Grind.</span><br/>
              <span className="gradient-text">Eat Clean. Stay Lean.</span>
            </h1>
            <p className="hero-description">
              High-protein, macro-balanced bowls made fresh daily. Affordable meals for busy professionals & gym-goers in Pune.
            </p>
            <div className="hero-cta-group">
              <Link href="/menu" className="btn btn-primary btn-lg">Explore Menu</Link>
              <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">Order on WhatsApp</a>
            </div>
            
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="hero-stat-value">40g+</span>
                <span className="hero-stat-label">Avg. Protein</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">₹149</span>
                <span className="hero-stat-label">Starting Price</span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat-value">500+</span>
                <span className="hero-stat-label">Happy Customers</span>
              </div>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="hero-image-wrapper">
              <Image src="/images/logo.jpg" alt="YourFitBowl" width={400} height={400} />
            </div>
            <div className="hero-floating-badge protein">
              <span className="badge-icon">💪</span> 40g+ Protein
            </div>
            <div className="hero-floating-badge calories">
              <span className="badge-icon">🔥</span> 500 Cal
            </div>
            <div className="hero-floating-badge fresh">
              <span className="badge-icon">🌿</span> Fresh Daily
            </div>
          </div>
        </div>
      </section>

      {/* USP Strip */}
      <section className="usp-strip">
        <div className="container usp-grid">
          <div className="usp-card">
            <span className="usp-icon">💪</span>
            <h3>High Protein</h3>
            <p>40g+ protein per bowl to hit your daily macros.</p>
          </div>
          <div className="usp-card">
            <span className="usp-icon">💰</span>
            <h3>Affordable</h3>
            <p>Premium nutrition starting at just ₹149.</p>
          </div>
          <div className="usp-card">
            <span className="usp-icon">🕐</span>
            <h3>Daily Fresh</h3>
            <p>Cooked fresh every morning with quality ingredients.</p>
          </div>
        </div>
      </section>

      {/* Featured Bowls */}
      <section className="featured-section">
        <div className="container">
          <div className="text-center">
            <div className="section-label">🔥 Fan Favorites</div>
            <h2 className="section-title">Most Loved Bowls</h2>
            <p className="section-subtitle">Our bestsellers that keep customers coming back.</p>
          </div>
          
          <div className="bowls-grid">
            {displayBowls.map(bowl => (
              <MenuCard key={bowl.id} bowl={bowl} />
            ))}
          </div>
          
          <div className="text-center" style={{ marginTop: 'var(--space-2xl)' }}>
            <Link href="/menu" className="btn btn-secondary btn-lg">View Full Menu →</Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container text-center">
          <div className="section-label">📋 How It Works</div>
          <h2 className="section-title">Order in 3 Simple Steps</h2>
          
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <span className="step-icon">📱</span>
              <h3>Pick Your Bowl</h3>
              <p>Browse our macro-balanced menu.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <span className="step-icon">💬</span>
              <h3>Order on WhatsApp</h3>
              <p>Quick & easy ordering process.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <span className="step-icon">🛵</span>
              <h3>Fresh Delivery</h3>
              <p>Delivered fresh to your door in Hadapsar.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Story */}
      <section className="founders-section">
        <div className="container">
          <div className="founders-content">
            <div className="founders-text">
              <div className="section-label">🏋️ Our Story</div>
              <h2 className="section-title">Built by Gym Bros, for Gym Bros</h2>
              <blockquote className="founders-quote">
                "We were tired of choosing between taste and protein. So we built YourFitBowl — where every meal is a macro-friendly masterpiece."
              </blockquote>
              <p>
                Founded by two fitness enthusiasts in Pune who understand the struggle of getting quality protein on a busy schedule.
              </p>
              <div>
                <Link href="/about" className="btn btn-secondary">Read Our Story →</Link>
              </div>
            </div>
            <div className="founders-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '6rem' }}>
              🏋️‍♂️🥗
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container text-center" style={{ paddingBottom: 'var(--space-2xl)' }}>
          <div className="section-label">⭐ What Customers Say</div>
          <h2 className="section-title">Loved by Fitness Enthusiasts</h2>
        </div>
        
        <div className="testimonials-track">
          {TESTIMONIALS.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-stars">
                {'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="testimonial-author-name">{testimonial.name}</div>
                  <div className="testimonial-author-detail">{testimonial.detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Eat Clean?</h2>
          <p>Order your first protein bowl today. Your gains will thank you.</p>
          <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
            Order Now via WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
