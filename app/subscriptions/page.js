'use client';

import { useState } from 'react';
import { SITE_CONFIG } from '@/lib/constants';

const SUBSCRIPTION_PLANS = [
  {
    id: 'weekly',
    name: 'Weekly Grind',
    duration: '6 Meals',
    description: 'Perfect for trying it out. Get 1 bowl every day from Monday to Saturday.',
    pricePerMeal: '₹189',
    totalPrice: '₹1,134',
    features: ['1 Meal/Day (Mon-Sat)', 'Standard Delivery', 'Cancel Anytime'],
    popular: false
  },
  {
    id: 'biweekly',
    name: 'Bi-Weekly Builder',
    duration: '12 Meals',
    description: 'Commit to your goals. A solid two weeks of clean, macro-balanced eating.',
    pricePerMeal: '₹179',
    totalPrice: '₹2,148',
    features: ['1 Meal/Day (Mon-Sat)', '5% Discount Applied', 'Priority Support'],
    popular: true
  },
  {
    id: 'monthly',
    name: 'Monthly Monster',
    duration: '24 Meals',
    description: 'For the dedicated. Lock in your nutrition for the entire month.',
    pricePerMeal: '₹169',
    totalPrice: '₹4,056',
    features: ['1 Meal/Day (Mon-Sat)', '10% Discount Applied', 'FREE Delivery'],
    popular: false
  }
];

export default function SubscriptionsPage() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', timePref: 'Lunch (12 PM - 2 PM)' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan);
    setSuccess(false);
  };

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, planTier: selectedPlan.name })
      });
      
      const data = await res.json();
      
      if (data.success) {
        setIsSubmitting(false);
        setSuccess(true);
        
        // Construct WhatsApp message
        const text = `Hi YourFitBowl! 🥗\n\nI'd like to subscribe to the *${selectedPlan.name}* plan.\n\n*Name:* ${formData.name}\n*Delivery Address:* ${formData.address}\n*Preferred Time:* ${formData.timePref}\n\nPlease let me know the payment details!`;
        const encodedText = encodeURIComponent(text);
        
        // Open WhatsApp in new tab
        const whatsappNumber = SITE_CONFIG.phone[0].replace(/[^0-9]/g, '');
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedText}`, '_blank');
      } else {
        throw new Error(data.error);
      }
    } catch (error) {
      alert('Something went wrong. Please try again or contact us directly on WhatsApp.');
      setIsSubmitting(false);
    }
  };

  return (
    <main>
      <section className="menu-hero" style={{ background: 'var(--color-primary-dark)' }}>
        <div className="container text-center">
          <div className="section-label" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}>📅 Meal Plans</div>
          <h1 className="section-title" style={{ color: '#fff' }}>Lock In Your Macros</h1>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto' }}>
            Stop worrying about what to eat every day. Subscribe to our plans and get a fresh, protein-packed bowl delivered to your door.
          </p>
        </div>
      </section>

      <section style={{ padding: 'var(--space-3xl) 0', backgroundColor: 'var(--color-bg-alt)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)', alignItems: 'start' }}>
            
            {/* Pricing Cards */}
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div 
                key={plan.id} 
                className="admin-card" 
                style={{ 
                  border: selectedPlan?.id === plan.id ? '2px solid var(--color-primary)' : '2px solid transparent',
                  transform: plan.popular ? 'translateY(-10px)' : 'none',
                  boxShadow: plan.popular ? '0 20px 40px rgba(0,0,0,0.08)' : '0 10px 30px rgba(0,0,0,0.05)',
                  cursor: 'pointer',
                  position: 'relative'
                }}
                onClick={() => handleSelectPlan(plan)}
              >
                {plan.popular && (
                  <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-warm-dark)', color: '#fff', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    MOST POPULAR
                  </div>
                )}
                <div style={{ marginBottom: 'var(--space-md)' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-xs)' }}>{plan.name}</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{plan.duration}</p>
                </div>
                
                <div style={{ margin: 'var(--space-lg) 0', padding: 'var(--space-md) 0', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                    {plan.totalPrice}
                  </div>
                  <div style={{ color: 'var(--color-success)', fontWeight: '600', fontSize: '0.9rem' }}>
                    Works out to {plan.pricePerMeal} / meal
                  </div>
                </div>
                
                <p style={{ fontSize: '0.95rem', marginBottom: 'var(--space-md)', minHeight: '60px' }}>
                  {plan.description}
                </p>
                
                <ul style={{ listStyle: 'none', padding: 0, marginBottom: 'var(--space-xl)' }}>
                  {plan.features.map((feature, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--color-success)' }}>✓</span> {feature}
                    </li>
                  ))}
                </ul>
                
                <button 
                  className={`btn full-width ${selectedPlan?.id === plan.id ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ width: '100%' }}
                >
                  {selectedPlan?.id === plan.id ? 'Selected' : 'Select Plan'}
                </button>
              </div>
            ))}
            
          </div>
          
          {/* Subscription Form Modal / Section */}
          {selectedPlan && (
            <div id="subscribe-form" style={{ marginTop: 'var(--space-4xl)', background: 'var(--color-surface)', padding: 'var(--space-2xl)', borderRadius: 'var(--radius-lg)', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', maxWidth: '800px', margin: 'var(--space-4xl) auto 0' }}>
              <div className="text-center" style={{ marginBottom: 'var(--space-xl)' }}>
                <h2 className="section-title">Complete Your Request</h2>
                <p>You've selected the <strong>{selectedPlan.name}</strong>. Fill out your delivery details, and we'll finalize the payment over WhatsApp.</p>
              </div>
              
              {success ? (
                <div className="text-center" style={{ padding: 'var(--space-2xl) 0' }}>
                  <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>✅</div>
                  <h3>Request Sent!</h3>
                  <p>Your subscription request has been recorded. If WhatsApp didn't open automatically, <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noreferrer" style={{ color: 'var(--color-primary)', fontWeight: 'bold', textDecoration: 'underline' }}>click here</a> to chat with us.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="admin-form" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleFormChange} placeholder="John Doe" />
                  </div>
                  <div className="form-group">
                    <label>WhatsApp Number</label>
                    <input type="tel" name="phone" required value={formData.phone} onChange={handleFormChange} placeholder="+91 9876543210" />
                  </div>
                  <div className="form-group full-width">
                    <label>Complete Delivery Address (Hadapsar & nearby areas only)</label>
                    <textarea name="address" required value={formData.address} onChange={handleFormChange} rows="3" placeholder="Flat No, Building, Landmark..."></textarea>
                  </div>
                  <div className="form-group full-width">
                    <label>Preferred Delivery Time</label>
                    <select name="timePref" value={formData.timePref} onChange={handleFormChange} style={{ padding: '12px', borderRadius: '8px', border: '1.5px solid var(--color-border)' }}>
                      <option>Lunch (12:30 PM - 2:00 PM)</option>
                      <option>Dinner (7:30 PM - 9:00 PM)</option>
                      <option>Both (Requires custom plan)</option>
                    </select>
                  </div>
                  <div className="form-group full-width" style={{ marginTop: 'var(--space-md)' }}>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem' }} disabled={isSubmitting}>
                      {isSubmitting ? 'Processing...' : `Request ${selectedPlan.name} via WhatsApp`}
                    </button>
                    <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '12px' }}>No payment required right now. We will send you a UPI link on WhatsApp.</p>
                  </div>
                </form>
              )}
            </div>
          )}
          
        </div>
      </section>
    </main>
  );
}
