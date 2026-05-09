import React from 'react';
import './ProductCard.css';

const ProductCard = ({ title, description, image, price }) => {
  return (
    <div className="product-card animate-slide-up">
      <div className="product-image-container">
        <img src={image} alt={title} className="product-image" />
        <div className="product-overlay">
          <button className="btn btn-primary">Enquire Now</button>
        </div>
      </div>
      <div className="product-info">
        <h3 className="product-title">{title}</h3>
        <p className="product-description">{description}</p>
        {price && <p className="product-price">{price}</p>}
      </div>
    </div>
  );
};

export default ProductCard;
