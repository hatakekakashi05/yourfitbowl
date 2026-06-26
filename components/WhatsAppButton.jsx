import { SITE_CONFIG } from '@/lib/constants';

export default function WhatsAppButton() {
  return (
    <a
      href={SITE_CONFIG.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Order on WhatsApp"
    >
      💬
      <span className="tooltip">Order on WhatsApp</span>
    </a>
  );
}
