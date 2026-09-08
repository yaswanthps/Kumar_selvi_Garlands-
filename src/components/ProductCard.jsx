import React, { useState } from 'react';
import { Sparkles, ArrowRight, Flower } from 'lucide-react';
import { use3DTilt } from '../hooks/useParallax';
import './ProductCard.css';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800';

const ProductCard = ({ 
  title, 
  description, 
  image, 
  price, 
  badge,
  category,
  onEnquire 
}) => {
  const [imgSrc, setImgSrc] = useState(image);
  const { tiltProps, glareStyle, isHovered } = use3DTilt({
    maxTilt: 12,
    perspective: 1100,
    scale: 1.035,
    glare: true,
  });

  const handleImageError = () => {
    if (imgSrc !== FALLBACK_IMAGE) {
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <div 
      className={`product-card-wrapper ${isHovered ? 'is-hovered' : ''}`}
      {...tiltProps}
    >
      <div className="product-card">
        {/* Dynamic Light Sheen Glare */}
        <div className="card-glare-effect" style={glareStyle} />

        {/* Ambient Golden Rim Glow */}
        <div className="card-ambient-glow" />

        {/* Image Container with 3D Depth */}
        <div className="product-image-container">
          <img 
            src={imgSrc} 
            alt={title} 
            className="product-image" 
            loading="lazy"
            onError={handleImageError}
          />
          <div className="product-overlay">
            <button 
              className="btn btn-primary enquire-btn"
              onClick={onEnquire}
            >
              <span>Enquire Now</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Floating Category/Status Badge with depth */}
          <div className="card-badge">
            <Sparkles size={13} className="badge-sparkle" />
            <span>{badge || (category ? category.toUpperCase() : 'FRESH WEAVE')}</span>
          </div>
        </div>

        {/* Content with 3D Transform Layering */}
        <div className="product-info">
          <div className="card-category-tag">
            <Flower size={12} />
            <span>Handcrafted Daily</span>
          </div>
          <h3 className="product-title">{title}</h3>
          <p className="product-description">{description}</p>
          
          <div className="card-footer">
            {price ? (
              <div className="price-container">
                <span className="price-label">Starting at</span>
                <span className="product-price">{price}</span>
              </div>
            ) : (
              <span className="custom-quote-badge">Bespoke Pricing</span>
            )}
            <span className="view-detail-hint">Explore &rarr;</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
