import React, { useState } from 'react';
import { Sparkles, Flower2, ShieldCheck, HeartHandshake } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import ParallaxMarquee from '../components/ParallaxMarquee';
import { useMouseParallax, useParallaxScroll } from '../hooks/useParallax';
import './Products.css';

const productsData = [
  {
    id: 1,
    title: "Royal Muhurtham Rose Garland",
    category: "wedding",
    badge: "BEST SELLER",
    price: "₹3,500",
    description: "Lavish dual-tier red rose garland embellished with gold zari and pearl border trims for bride and groom.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Madurai Jasmine & Purple Orchid",
    category: "wedding",
    badge: "FRAGRANT LUXURY",
    price: "₹4,200",
    description: "Aromatic first-cut Madurai jasmine interlaced with vibrant purple Thai orchids and subtle silver zari tassels.",
    image: "https://images.unsplash.com/photo-1546803075-802ba0646c1c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Grand Temple Marigold Mala",
    category: "temple",
    badge: "AUSPICIOUS RITUAL",
    price: "₹1,200",
    description: "Tightly knitted deep orange and golden yellow marigold mala crafted for temple festivals and puja ceremonies.",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Sacred Tulsi & Pink Lotus Garland",
    category: "temple",
    badge: "DEVOTIONAL",
    price: "₹1,450",
    description: "Auspicious holy basil (Tulsi) leaves interlaced with tender pink lotus buds, radiating divine serenity.",
    image: "https://images.unsplash.com/photo-1598971861713-54ad16a7e72e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "Royal Crimson Rose Bouquet",
    category: "bouquet",
    badge: "SIGNATURE GIFT",
    price: "₹1,800",
    description: "Grand hand-tied arrangement of 50 velvety crimson Dutch roses wrapped in matte burgundy paper with gold ribbon.",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    title: "Pastel Lily & Carnation Cascade",
    category: "bouquet",
    badge: "CONTEMPORARY",
    price: "₹2,400",
    description: "Soft pink Oriental lilies, white carnations, and baby's breath arranged with eucalyptus greenery.",
    image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 7,
    title: "South Indian Bridal Jasmine Veni",
    category: "wedding",
    badge: "BRIDAL HAIR ADORNMENT",
    price: "₹1,600",
    description: "Intricately woven fresh jasmine and rose petal hair garland (Poola Jada veni) tailored for traditional South Indian brides.",
    image: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 8,
    title: "Auspicious Housewarming Floral Toran",
    category: "temple",
    badge: "FESTIVE ESSENTIAL",
    price: "₹2,100",
    description: "Doorway arch toran hand-woven with mango leaves, golden marigold clusters, and white chrysanthemums.",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=800"
  }
];

const Products = () => {
  const [filter, setFilter] = useState('all');
  const { scrollY } = useParallaxScroll();
  const { containerRef: headerRef, offset: mouseOffset } = useMouseParallax(18);

  const filteredProducts = filter === 'all' 
    ? productsData 
    : productsData.filter(p => p.category === filter);

  return (
    <div className="products-page">
      {/* Interactive Parallax Header */}
      <div className="products-parallax-header" ref={headerRef}>
        <div 
          className="header-bg-parallax"
          style={{
            transform: `translate3d(0, ${Math.min(scrollY * 0.35, 120)}px, 0) scale(${1.02 + Math.min(scrollY * 0.0003, 0.08)})`
          }}
        />
        <div className="header-overlay" />

        <div 
          className="container header-content"
          style={{
            transform: `translate3d(${mouseOffset.x * 0.3}px, ${mouseOffset.y * 0.3}px, 0)`
          }}
        >
          <div className="header-badge">
            <Sparkles size={14} />
            <span>Jazz Garlands Artisan Catalogue</span>
          </div>
          <h1 className="header-title">Our Sacred Floral Collections</h1>
          <p className="header-desc">
            Handcrafted with freshly plucked blossoms at dawn, our garlands and bouquets carry 
            the purity, fragrance, and blessing of South Indian artisan traditions.
          </p>
          <div className="header-highlights">
            <span><ShieldCheck size={16} /> 100% Fresh Daily Weave</span>
            <span><HeartHandshake size={16} /> Custom Muhurtham Lengths</span>
            <span><Flower2 size={16} /> Sacred Organic Vetiver Base</span>
          </div>
        </div>
      </div>

      <ParallaxMarquee />

      <div className="container products-container">
        {/* Category Filters */}
        <div className="filter-buttons animate-slide-up">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Collections ({productsData.length})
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
            Temple & Deity Malas
          </button>
          <button 
            className={`filter-btn ${filter === 'bouquet' ? 'active' : ''}`}
            onClick={() => setFilter('bouquet')}
          >
            Bouquets & Gifting
          </button>
        </div>

        {/* 3D Tilt Cards Grid */}
        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <div 
              key={product.id} 
              className="product-grid-cell animate-slide-up"
              style={{ animationDelay: `${0.06 * index}s` }}
            >
              <ProductCard 
                title={product.title}
                description={product.description}
                price={product.price}
                image={product.image}
                badge={product.badge}
                category={product.category}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
