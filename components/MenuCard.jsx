import { SITE_CONFIG } from '@/lib/constants';

export default function MenuCard({ bowl }) {
  const whatsappMsg = `Hi! I'd like to order ${bowl.name} from YourFitBowl`;
  const encodedMsg = encodeURIComponent(whatsappMsg);
  const orderLink = `https://wa.me/${SITE_CONFIG.phone[0].replace(/[^0-9]/g, '')}?text=${encodedMsg}`;

  // Mapping category to emoji for placeholder image
  const getCategoryEmoji = (cat) => {
    switch (cat) {
      case 'chicken': return '🍗';
      case 'veg': return '🥗';
      case 'egg': return '🥚';
      case 'addon': return '➕';
      default: return '🍽️';
    }
  };

  return (
    <div className="bowl-card">
      <div className="bowl-card-image">
        {bowl.isPopular && <span className="bowl-card-badge">Bestseller</span>}
        {/* Placeholder image area */}
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '5rem',
          background: 'linear-gradient(135deg, rgba(149, 213, 178, 0.2), rgba(244, 162, 97, 0.1))'
        }}>
          {getCategoryEmoji(bowl.category)}
        </div>
      </div>
      
      <div className="bowl-card-body">
        <h3 className="bowl-card-name">{bowl.name}</h3>
        <p className="bowl-card-desc">{bowl.description}</p>
        
        <div className="bowl-card-macros">
          <span className="macro-tag protein">
            <span>💪</span> {bowl.protein}g Protein
          </span>
          <span className="macro-tag calories">
            <span>🔥</span> {bowl.calories} Cal
          </span>
          <span className="macro-tag carbs">
            <span>🌾</span> {bowl.carbs}g Carbs
          </span>
        </div>
        
        <div className="bowl-card-footer">
          <div className="bowl-card-price">
            ₹{bowl.price}
          </div>
          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-sm ${bowl.isAvailable ? 'btn-whatsapp' : 'btn-secondary'}`}
            style={{ pointerEvents: bowl.isAvailable ? 'auto' : 'none', opacity: bowl.isAvailable ? 1 : 0.6 }}
          >
            {bowl.isAvailable ? 'Order on WhatsApp' : 'Out of Stock'}
          </a>
        </div>
      </div>
    </div>
  );
}
