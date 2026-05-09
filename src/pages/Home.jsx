import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background" style={{ backgroundImage: `url('/hero-bg.png')` }}></div>
        <div className="hero-overlay"></div>
        <div className="container hero-content animate-slide-up">
          <h1 className="hero-title">Elegance in Every Bloom</h1>
          <p className="hero-subtitle">
            Premium garlands, bespoke bouquets, and beautiful floral arrangements for your special moments.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">Explore Products</Link>
            <Link to="/contact" className="btn btn-secondary" style={{ borderColor: '#fff', color: '#fff' }}>Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="featured-section container">
        <div className="section-header text-center animate-slide-up">
          <h2 className="section-title">Our Collections</h2>
          <div className="title-underline"></div>
          <p className="section-subtitle">Discover our handcrafted floral creations</p>
        </div>

        <div className="featured-grid">
          <ProductCard 
            title="Wedding Garlands" 
            description="Intricately designed traditional and modern wedding garlands featuring fresh roses, jasmines, and orchids."
            image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800"
          />
          <ProductCard 
            title="Temple Offerings" 
            description="Auspicious and grand marigold and tulsi garlands crafted specifically for temple deities and rituals."
            image="https://images.unsplash.com/photo-1600863071379-66fcceb3f9db?auto=format&fit=crop&q=80&w=800"
          />
          <ProductCard 
            title="Bespoke Bouquets" 
            description="Elegant hand-tied bouquets perfect for gifting, anniversaries, and special celebrations."
            image="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&q=80&w=800"
          />
        </div>
      </section>

      {/* About Preview */}
      <section className="about-preview">
        <div className="container about-preview-container">
          <div className="about-preview-content animate-slide-up">
            <h2>The Legacy of Kumar Selvi</h2>
            <p>
              For over two decades, Kumar Selvi Garlands has been a part of countless celebrations, 
              weaving love and tradition into every floral arrangement. Our master artisans source the 
              freshest blooms daily to ensure your moments are beautifully adorned.
            </p>
            <Link to="/about" className="btn btn-secondary">Read Our Story</Link>
          </div>
          <div className="about-preview-image">
             <img src="https://images.unsplash.com/photo-1596433800255-671bf5eb76db?auto=format&fit=crop&q=80&w=800" alt="Floral Arrangement" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
