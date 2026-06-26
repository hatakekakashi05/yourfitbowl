'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/lib/constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1000);
  };

  return (
    <main>
      <section className="contact-hero">
        <div className="container">
          <div className="section-label">📞 Get in Touch</div>
          <h1 className="section-title">Contact Us</h1>
          <p className="section-subtitle">Have a question or a bulk order? We'd love to hear from you.</p>
        </div>
      </section>

      <section className="container">
        <div className="contact-grid">
          <div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" required value={formData.message} onChange={handleChange} placeholder="How can we help you?"></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary" disabled={status === 'submitting'}>
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
              
              {status === 'success' && (
                <div style={{ padding: 'var(--space-md)', background: 'rgba(56, 161, 105, 0.1)', color: 'var(--color-success)', borderRadius: 'var(--radius-md)' }}>
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
          
          <div className="contact-info">
            <div className="contact-info-card">
              <div className="contact-info-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>{SITE_CONFIG.address}</p>
                <p style={{ marginTop: '4px', fontSize: '0.8rem' }}>Delivery areas: {SITE_CONFIG.deliveryAreas.join(', ')}</p>
              </div>
            </div>
            
            <div className="contact-info-card">
              <div className="contact-info-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>{SITE_CONFIG.phone[0]}</p>
                <p>{SITE_CONFIG.phone[1]}</p>
              </div>
            </div>
            
            <div className="contact-info-card">
              <div className="contact-info-icon">📧</div>
              <div>
                <h4>Email & Social</h4>
                <p>hello@yourfitbowl.co</p>
                <p><a href={SITE_CONFIG.instagram} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-primary)' }}>@yourfitbowl.co</a></p>
              </div>
            </div>
            
            <div className="contact-info-card">
              <div className="contact-info-icon">⏰</div>
              <div>
                <h4>Operating Hours</h4>
                <p>{SITE_CONFIG.operatingHours}</p>
              </div>
            </div>
            
            <div style={{ marginTop: 'var(--space-md)' }}>
              <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ width: '100%', justifyContent: 'center' }}>
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
        
        <div className="contact-map" style={{ marginBottom: 'var(--space-4xl)' }}>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.56515220078!2d73.92886731535492!3d18.503378574526685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c18e2ffeeb09%3A0x8e8334800b467e2a!2sHadapsar%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1689123456789!5m2!1sen!2sin" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="YourFitBowl Location"
          ></iframe>
        </div>
      </section>
    </main>
  );
}
