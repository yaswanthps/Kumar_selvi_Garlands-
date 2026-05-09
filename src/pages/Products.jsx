import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import './Products.css';

const Products = () => {
  const [filter, setFilter] = useState('all');

  const products = [
    {
      id: 1,
      title: "Royal Rose Garland",
      category: "wedding",
      price: "₹3,500",
      description: "A premium thick rose garland perfect for the bride and groom.",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Jasmine & Orchid Mix",
      category: "wedding",
      price: "₹4,200",
      description: "Elegant and fragrant jasmine interlaced with exotic purple orchids.",
      image: "https://images.unsplash.com/photo-1546803075-802ba0646c1c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Grand Marigold Mala",
      category: "temple",
      price: "₹1,200",
      description: "Traditional large marigold garland for temple deities.",
      image: "https://images.unsplash.com/photo-1600863071379-66fcceb3f9db?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      title: "Tulsi & Lotus Offering",
      category: "temple",
      price: "₹850",
      description: "Auspicious tulsi leaves paired with fresh pink lotus.",
      image: "https://images.unsplash.com/photo-1596433800255-671bf5eb76db?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      title: "Anniversary Rose Bouquet",
      category: "bouquet",
      price: "₹1,500",
      description: "A stunning hand-tied bouquet of 50 red roses.",
      image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      title: "Pastel Lily Bouquet",
      category: "bouquet",
      price: "₹2,100",
      description: "Soft pastel lilies and baby's breath wrapped in premium paper.",
      image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);

  return (
    <div className="products-page">
      <div className="page-header">
        <div className="container">
          <h1 className="animate-slide-up">Our Floral Collections</h1>
          <p className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Explore our wide range of handcrafted garlands and bouquets.
          </p>
        </div>
      </div>

      <div className="container products-container">
        <div className="filter-buttons animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Collections
          </button>
          <button 
            className={`filter-btn ${filter === 'wedding' ? 'active' : ''}`}
            onClick={() => setFilter('wedding')}
          >
            Wedding Garlands
          </button>
          <button 
            className={`filter-btn ${filter === 'temple' ? 'active' : ''}`}
            onClick={() => setFilter('temple')}
          >
            Temple Offerings
          </button>
          <button 
            className={`filter-btn ${filter === 'bouquet' ? 'active' : ''}`}
            onClick={() => setFilter('bouquet')}
          >
            Bouquets
          </button>
        </div>

        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${0.1 * index}s` }}>
              <ProductCard 
                title={product.title}
                description={product.description}
                price={product.price}
                image={product.image}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
