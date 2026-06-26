'use client';

import { useState, useEffect } from 'react';
import { MENU_ITEMS, MENU_CATEGORIES } from '@/lib/constants';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [menuItems, setMenuItems] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: 'chicken', protein: '', calories: '', carbs: '', isAvailable: true, isPopular: false
  });

  const [activeTab, setActiveTab] = useState('menu'); // 'menu' or 'subscribers'
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    // Fetch menu from DB
    const fetchMenu = async () => {
      try {
        const res = await fetch('/api/menu');
        const data = await res.json();
        setMenuItems(data);
      } catch (err) {
        console.error('Failed to fetch menu', err);
        setMenuItems(MENU_ITEMS); // fallback
      }
    };
    
    // Fetch subscribers from DB
    const fetchSubscribers = async () => {
      try {
        const res = await fetch('/api/subscriptions');
        const data = await res.json();
        setSubscribers(data);
      } catch (err) {
        console.error('Failed to fetch subscribers', err);
      }
    };
    
    fetchMenu();
    fetchSubscribers();
    
    // Check if previously authenticated
    if (localStorage.getItem('yfb_auth') === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple hardcoded password for MVP
      setIsAuthenticated(true);
      localStorage.setItem('yfb_auth', 'true');
    } else {
      alert('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('yfb_auth');
  };

  const handleFormChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        setMenuItems([data.item, ...menuItems]);
        setIsAdding(false);
        setFormData({ name: '', description: '', price: '', category: 'chicken', protein: '', calories: '', carbs: '', isAvailable: true, isPopular: false });
      }
    } catch (err) {
      alert('Failed to add item');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this item?')) {
      try {
        const res = await fetch(`/api/menu?id=${id}`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          setMenuItems(menuItems.filter(item => item.id !== id));
        }
      } catch (err) {
        alert('Failed to delete item');
      }
    }
  };

  const toggleAvailability = async (id) => {
    const item = menuItems.find(i => i.id === id);
    if (!item) return;
    
    try {
      const res = await fetch('/api/menu', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, isAvailable: !item.isAvailable })
      });
      const data = await res.json();
      
      if (data.success) {
        setMenuItems(menuItems.map(i => i.id === id ? { ...i, isAvailable: !i.isAvailable } : i));
      }
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="admin-layout" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="admin-card" style={{ width: '100%', maxWidth: '400px' }}>
          <h2 className="section-title text-center" style={{ marginBottom: 'var(--space-md)' }}>Admin Login</h2>
          <form onSubmit={handleLogin} className="form-group">
            <input 
              type="password" 
              placeholder="Enter password (admin123)" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
            <button type="submit" className="btn btn-primary" style={{ marginTop: 'var(--space-sm)' }}>Login</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-layout">
      <div className="admin-header">
        <h2>Dashboard</h2>
        <button onClick={handleLogout} className="btn btn-secondary btn-sm">Logout</button>
      </div>

      <div className="admin-grid container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-md)' }}>
          <div className="admin-card text-center" style={{ cursor: 'pointer', border: activeTab === 'menu' ? '2px solid var(--color-primary)' : 'none' }} onClick={() => setActiveTab('menu')}>
            <h3>{menuItems.length}</h3>
            <p className="section-subtitle" style={{ fontSize: '0.9rem' }}>Menu Items</p>
          </div>
          <div className="admin-card text-center" style={{ cursor: 'pointer', border: activeTab === 'subscribers' ? '2px solid var(--color-primary)' : 'none' }} onClick={() => setActiveTab('subscribers')}>
            <h3>{subscribers.length}</h3>
            <p className="section-subtitle" style={{ fontSize: '0.9rem' }}>Subscribers</p>
          </div>
        </div>

        {activeTab === 'menu' ? (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <h3>Menu Management</h3>
              <button onClick={() => setIsAdding(!isAdding)} className="btn btn-primary btn-sm">
                {isAdding ? 'Cancel' : '+ Add New Bowl'}
              </button>
            </div>

            {isAdding && (
              <div style={{ background: 'var(--color-bg-alt)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-xl)' }}>
                <h4 style={{ marginBottom: 'var(--space-md)' }}>Add New Menu Item</h4>
                <form onSubmit={handleAddItem} className="admin-form">
                  <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="name" required value={formData.name} onChange={handleFormChange} />
                  </div>
                  <div className="form-group">
                    <label>Price (₹)</label>
                    <input type="number" name="price" required value={formData.price} onChange={handleFormChange} />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select name="category" value={formData.category} onChange={handleFormChange} style={{ padding: 'var(--space-md)', borderRadius: 'var(--radius-md)', border: '1.5px solid var(--color-border)' }}>
                      {MENU_CATEGORIES.filter(c => c.id !== 'all').map(c => (
                        <option key={c.id} value={c.id}>{c.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Protein (g)</label>
                    <input type="number" name="protein" required value={formData.protein} onChange={handleFormChange} />
                  </div>
                  <div className="form-group">
                    <label>Calories</label>
                    <input type="number" name="calories" required value={formData.calories} onChange={handleFormChange} />
                  </div>
                  <div className="form-group">
                    <label>Carbs (g)</label>
                    <input type="number" name="carbs" required value={formData.carbs} onChange={handleFormChange} />
                  </div>
                  <div className="form-group full-width">
                    <label>Description</label>
                    <textarea name="description" required value={formData.description} onChange={handleFormChange} style={{ minHeight: '80px' }}></textarea>
                  </div>
                  <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
                    <input type="checkbox" name="isPopular" checked={formData.isPopular} onChange={handleFormChange} style={{ width: 'auto' }} />
                    <label>Mark as Popular</label>
                  </div>
                  <div className="form-group full-width">
                    <button type="submit" className="btn btn-primary">Save Item</button>
                  </div>
                </form>
              </div>
            )}

            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Macros</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItems.map(item => (
                    <tr key={item.id}>
                      <td><strong>{item.name}</strong> {item.isPopular && '🔥'}</td>
                      <td style={{ textTransform: 'capitalize' }}>{item.category}</td>
                      <td>₹{item.price}</td>
                      <td><span style={{ fontSize: '0.85rem' }}>{item.protein}g / {item.calories}c</span></td>
                      <td>
                        <span style={{ 
                          padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold',
                          background: item.isAvailable ? 'rgba(56, 161, 105, 0.1)' : 'rgba(231, 111, 81, 0.1)',
                          color: item.isAvailable ? 'var(--color-success)' : 'var(--color-calories)'
                        }}>
                          {item.isAvailable ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td>
                        <button onClick={() => toggleAvailability(item.id)} style={{ marginRight: '8px', cursor: 'pointer', background: 'none', border: 'none', color: 'var(--color-primary)' }}>
                          {item.isAvailable ? 'Disable' : 'Enable'}
                        </button>
                        <button onClick={() => handleDelete(item.id)} style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'var(--color-calories)' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="admin-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <h3>Subscription Leads</h3>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Customer Info</th>
                    <th>Plan</th>
                    <th>Delivery Details</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.length === 0 ? (
                    <tr><td colSpan="5" className="text-center">No subscriptions yet.</td></tr>
                  ) : subscribers.map(sub => (
                    <tr key={sub.id}>
                      <td>{new Date(sub.createdAt).toLocaleDateString()}</td>
                      <td>
                        <strong>{sub.name}</strong><br/>
                        <a href={`https://wa.me/${sub.phone.replace(/[^0-9]/g, '')}`} target="_blank" style={{ color: 'var(--color-whatsapp)', fontSize: '0.85rem' }}>{sub.phone}</a>
                      </td>
                      <td><strong>{sub.planTier}</strong></td>
                      <td>
                        <div style={{ fontSize: '0.85rem', maxWidth: '200px' }}>
                          <div><strong>Time:</strong> {sub.timePref}</div>
                          <div><strong>Address:</strong> {sub.address}</div>
                        </div>
                      </td>
                      <td>
                        <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', background: 'rgba(244, 162, 97, 0.1)', color: 'var(--color-warm-dark)' }}>
                          {sub.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
