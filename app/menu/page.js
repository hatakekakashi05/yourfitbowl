'use client';

import { useState, useEffect } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/lib/constants';
import MenuCard from '@/components/MenuCard';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/menu')
      .then(res => res.json())
      .then(data => {
        setItems(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setItems(MENU_ITEMS); // Fallback
        setLoading(false);
      });
  }, []);

  const filteredBowls = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.category === activeCategory);

  return (
    <main>
      <section className="menu-hero">
        <div className="container">
          <div className="section-label">🥗 Our Menu</div>
          <h1 className="section-title">Protein-Packed Bowls</h1>
          <p className="section-subtitle">Choose your fuel. Every bowl is macro-balanced and made fresh daily.</p>
          
          <div className="menu-filters">
            {MENU_CATEGORIES.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.emoji} {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="menu-grid">
        <div className="container">
          {filteredBowls.length > 0 ? (
            <div className="bowls-grid">
              {filteredBowls.map(bowl => (
                <MenuCard key={bowl.id} bowl={bowl} />
              ))}
            </div>
          ) : (
            <div className="text-center" style={{ padding: 'var(--space-4xl) 0' }}>
              <span style={{ fontSize: '3rem' }}>😔</span>
              <h3>No bowls found</h3>
              <p>Try selecting a different category.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
