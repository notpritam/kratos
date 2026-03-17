import React, { useState } from 'react';
import { X } from 'lucide-react';
import './PromoBar.css';

const PromoBar: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="promo-bar">
      <div className="promo-bar-content">
        <span className="promo-bar-text">
          FREE SHIPPING ON ORDERS OVER $75
          <span className="promo-bar-divider">|</span>
          USE CODE: <span className="promo-bar-code">VELORA20</span>
        </span>
      </div>
      <button className="promo-bar-close" onClick={() => setVisible(false)} aria-label="Dismiss">
        <X size={14} />
      </button>
    </div>
  );
};

export default PromoBar;
