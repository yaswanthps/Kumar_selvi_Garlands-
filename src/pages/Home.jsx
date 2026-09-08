import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Flower2, 
  Award, 
  Heart, 
  ShieldCheck, 
  CheckCircle2, 
  Crown, 
  Layers, 
  Clock, 
  Sparkle
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import TiltCard from '../components/TiltCard';
import ParallaxMarquee from '../components/ParallaxMarquee';
import { 
  useParallaxScroll, 
  useMouseParallax, 
  useElementParallax 
} from '../hooks/useParallax';
import './Home.css';

const Home = () => {
  const { scrollY } = useParallaxScroll();
  const { containerRef: heroRef, offset: mouseOffset } = useMouseParallax(24);
  const [collectionsRef, collectionsOffset] = useElementParallax(0.18);
  const [craftRef, craftOffset] = useElementParallax(0.15);
  const [bannerRef, bannerOffset] = useElementParallax(0.25);
  const [aboutImgRef, aboutImgOffset] = useElementParallax(0.18);

  return (
    <div className="home-page">
      {/* Hero Section with Multi-Layer 3D Depth Parallax */}
      <section className="hero" ref={heroRef}>
        {/* Deep background image with scale + scroll parallax */}
        <div 
          className="hero-background" 
          style={{ 
            backgroundImage: `url('/hero-bg.png')`,
            transform: `translate3d(0, ${Math.min(scrollY * 0.42, 280)}px, 0) scale(${1.04 + Math.min(scrollY * 0.0004, 0.12)})`
          }}
        />

        {/* Ambient Vignette & Golden Light Flares */}
        <div className="hero-overlay" />
        <div 
          className="hero-light-flare flare-1"
          style={{
            transform: `translate3d(${mouseOffset.x * -1.5}px, ${mouseOffset.y * -1.5 - scrollY * 0.1}px, 0)`
          }}
        />
        <div 
          className="hero-light-flare flare-2"
          style={{
            transform: `translate3d(${mouseOffset.x * 1.8}px, ${mouseOffset.y * 1.8 - scrollY * 0.2}px, 0)`
          }}
        />

        {/* Framing Layer: Hanging Decorative Floral Strands with Parallax */}
        <div 
          className="hero-hanging-garland garland-left"
          style={{
            transform: `translate3d(${mouseOffset.x * 0.6}px, ${-scrollY * 0.22 + mouseOffset.y * 0.5}px, 0)`
          }}
        >
          <div className="garland-strand">
            <span className="garland-floret floret-rose">🌸</span>
            <span className="garland-floret floret-jasmine">🌼</span>
            <span className="garland-floret floret-marigold">🌺</span>
            <span className="garland-floret floret-jasmine">🌼</span>
            <span className="garland-floret floret-rose">🌸</span>
            <span className="garland-floret floret-marigold">🌺</span>
            <span className="garland-tassel">✨</span>
          </div>
        </div>

        <div 
          className="hero-hanging-garland garland-right"
          style={{
            transform: `translate3d(${mouseOffset.x * -0.6}px, ${-scrollY * 0.26 + mouseOffset.y * -0.5}px, 0)`
          }}
        >
          <div className="garland-strand">
            <span className="garland-floret floret-marigold">🌺</span>
            <span className="garland-floret floret-jasmine">🌼</span>
            <span className="garland-floret floret-rose">🌸</span>
            <span className="garland-floret floret-jasmine">🌼</span>
            <span className="garland-floret floret-marigold">🌺</span>
            <span className="garland-floret floret-rose">🌸</span>
            <span className="garland-tassel">✨</span>
          </div>
        </div>

        {/* Floating 3D Depth Interactive Badges */}
        <div 
          className="hero-floating-badge badge-top-right"
          style={{
            transform: `translate3d(${mouseOffset.x * 1.6}px, ${mouseOffset.y * 1.6 - scrollY * 0.18}px, 0)`
          }}
        >
          <Sparkles className="badge-icon pulse-icon" size={18} />
          <div>
            <strong>100% Fresh Daily</strong>
            <small>Handpicked from local gardens</small>
          </div>
        </div>

        <div 
          className="hero-floating-badge badge-bottom-left"
          style={{
            transform: `translate3d(${mouseOffset.x * -1.4}px, ${mouseOffset.y * -1.4 - scrollY * 0.22}px, 0)`
          }}
        >
          <Award className="badge-icon" size={18} />
          <div>
            <strong>20+ Years Heritage</strong>
            <small>Master Garland Weavers</small>
          </div>
        </div>

        <div 
          className="hero-floating-badge badge-center-right"
          style={{
            transform: `translate3d(${mouseOffset.x * 1.1}px, ${mouseOffset.y * 1.1 - scrollY * 0.12}px, 0)`
          }}
        >
          <Heart className="badge-icon" size={18} />
          <div>
            <strong>Bespoke Bridal Malas</strong>
            <small>Custom colors & fragrances</small>
          </div>
        </div>

        {/* Foreground Hero Centerpiece with Multi-Layer Perspective */}
        <div 
          className="container hero-content animate-slide-up"
          style={{
            transform: `translate3d(${mouseOffset.x * 0.4}px, ${Math.min(scrollY * 0.18, 140) + mouseOffset.y * 0.4}px, 0)`,
            opacity: Math.max(0, 1 - scrollY / 680)
          }}
        >
          <div className="hero-tag">
            <Flower2 size={16} className="spin-slow" />
            <span>Jazz Garlands • Authentic Artistry</span>
          </div>
          
          <h1 className="hero-title">
            Elegance in <span className="text-gradient-gold">Every Bloom</span>
          </h1>
          
          <p className="hero-subtitle">
            Immerse in the timeless tradition of royal wedding garlands, auspicious temple offerings, 
            and breathtaking bespoke floral masterpieces handcrafted fresh each morning.
          </p>
          
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary hero-btn">
              <span>Explore Collections</span>
              <Sparkle size={16} />
            </Link>
            <Link to="/contact" className="btn btn-secondary hero-btn-secondary">
              Custom Order Enquiry
            </Link>
          </div>

          <div className="hero-trust-bar">
            <span>✓ Same-Day Early Morning Delivery</span>
            <span>✓ Pure Unadulterated Fragrance</span>
            <span>✓ Tailored To Your Muhurtham</span>
          </div>
        </div>

        {/* Dynamic Scroll Prompt Indicator */}
        <div 
          className="hero-scroll-indicator" 
          style={{ opacity: Math.max(0, 1 - scrollY / 180) }}
        >
          <div className="scroll-mouse">
            <div className="scroll-wheel" />
          </div>
          <span>Scroll to experience</span>
        </div>
      </section>

      {/* Infinite Parallax Marquee Ticker */}
      <ParallaxMarquee />

      {/* Featured Collections with Staggered Multi-Speed Parallax */}
      <section className="featured-section container" ref={collectionsRef}>
        <div className="section-header text-center animate-slide-up">
          <div className="section-badge">
            <Sparkles size={14} />
            <span>Signature Creations</span>
          </div>
          <h2 className="section-title">Our Master Collections</h2>
          <div className="title-underline" />
          <p className="section-subtitle">
            Explore our most celebrated handcrafted garlands, woven with devotion for sacred moments.
          </p>
        </div>

        {/* Staggered Vertical Parallax Columns */}
        <div className="featured-grid staggered-parallax-grid">
          {/* Column 1 - Slower scroll speed */}
          <div 
            className="parallax-column col-left"
            style={{ transform: `translate3d(0, ${collectionsOffset * 0.35}px, 0)` }}
          >
            <ProductCard 
              title="Royal Muhurtham Garland" 
              category="Wedding Special"
              badge="MOST POPULAR"
              price="₹3,500"
              description="Thick royal rose and fresh jasmine garland woven with golden zari borders, crafted for bride & groom grandeur."
              image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800"
            />
          </div>

          {/* Column 2 - Counter/faster offset creates 3D depth glide */}
          <div 
            className="parallax-column col-center"
            style={{ transform: `translate3d(0, ${collectionsOffset * -0.4}px, 0)` }}
          >
            <ProductCard 
              title="Grand Temple Marigold Mala" 
              category="Temple & Rituals"
              badge="SACRED OFFERING"
              price="₹1,200"
              description="Auspicious, tightly knotted golden marigolds and fresh tulsi sprigs for temple deities and housewarmings."
              image="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=800"
            />
          </div>

          {/* Column 3 - Moderate forward glide */}
          <div 
            className="parallax-column col-right"
            style={{ transform: `translate3d(0, ${collectionsOffset * 0.45}px, 0)` }}
          >
            <ProductCard 
              title="Exotic Orchid & Jasmine Mix" 
              category="Bespoke Luxury"
              badge="ARTISAN CHOICE"
              price="₹4,200"
              description="Vibrant purple Thai orchids harmonized with pristine sambac jasmine for modern reception ceremonies."
              image="https://images.unsplash.com/photo-1546803075-802ba0646c1c?auto=format&fit=crop&q=80&w=800"
            />
          </div>
        </div>

        <div className="section-cta-wrapper text-center">
          <Link to="/products" className="btn btn-secondary view-all-btn">
            View Complete Garland Catalogue &rarr;
          </Link>
        </div>
      </section>

      {/* The Art of Garland Weaving: 3D Layer Showcase with Tilt Cards */}
      <section className="craftsmanship-section" ref={craftRef}>
        <div className="container">
          <div className="section-header text-center">
            <div className="section-badge">
              <Crown size={14} />
              <span>Devotion In Every Strand</span>
            </div>
            <h2 className="section-title text-light">The Anatomy of Our Garlands</h2>
            <div className="title-underline gold-underline" />
            <p className="section-subtitle text-light-dim">
              Every garland is constructed in four delicate layers using ancient South Indian weaving traditions.
            </p>
          </div>

          <div className="craft-cards-grid">
            <TiltCard maxTilt={14} scale={1.04} className="craft-tilt-item" glowColor="rgba(255, 165, 0, 0.3)">
              <div className="craft-card-content">
                <div className="craft-step-number">01</div>
                <div className="craft-icon-box">
                  <Layers size={28} />
                </div>
                <h3>Vetiver & Twine Base</h3>
                <p>
                  Natural aromatic vetiver (Khus) fibers and organic cotton twine provide lasting strength, 
                  cooling fragrance, and flexible drape.
                </p>
                <div className="craft-card-tag">Pure Organic Foundation</div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={14} scale={1.04} className="craft-tilt-item" glowColor="rgba(227, 36, 43, 0.3)">
              <div className="craft-card-content">
                <div className="craft-step-number">02</div>
                <div className="craft-icon-box">
                  <Flower2 size={28} />
                </div>
                <h3>Dawn-Harvested Petals</h3>
                <p>
                  Handpicked at 4:00 AM from Madurai and Bangalore farms to lock in peak moisture, 
                  vibrant color tones, and natural perfumes.
                </p>
                <div className="craft-card-tag">Zero Artificial Color</div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={14} scale={1.04} className="craft-tilt-item" glowColor="rgba(255, 215, 0, 0.3)">
              <div className="craft-card-content">
                <div className="craft-step-number">03</div>
                <div className="craft-icon-box">
                  <Crown size={28} />
                </div>
                <h3>Royal Knotting Symmetry</h3>
                <p>
                  Trained artisans interlock each petal in flawless radial alignment, creating 
                  plump velvet volume that never droops.
                </p>
                <div className="craft-card-tag">1000+ Petals Per Mala</div>
              </div>
            </TiltCard>

            <TiltCard maxTilt={14} scale={1.04} className="craft-tilt-item" glowColor="rgba(34, 139, 34, 0.3)">
              <div className="craft-card-content">
                <div className="craft-step-number">04</div>
                <div className="craft-icon-box">
                  <Clock size={28} />
                </div>
                <h3>Freshness Vault Wrap</h3>
                <p>
                  Shipped in banana leaf insulation with humidity control, ensuring your garland 
                  looks newly strung throughout your event.
                </p>
                <div className="craft-card-tag">24-Hour Freshness Guard</div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Reverse Marquee for Dynamic Section Division */}
      <ParallaxMarquee reverse={true} />

      {/* Full-Width Parallax Experience Banner with Interactive Milestones */}
      <section className="parallax-banner" ref={bannerRef}>
        <div 
          className="parallax-banner-bg" 
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1546803075-802ba0646c1c?auto=format&fit=crop&q=80&w=1600')`,
            transform: `translate3d(0, ${bannerOffset * 1.1}px, 0) scale(1.1)`
          }}
        />
        <div className="parallax-banner-overlay" />
        
        <div className="container parallax-banner-content">
          <TiltCard 
            maxTilt={6} 
            scale={1.015} 
            className="glass-card-tilt" 
            glowColor="rgba(255, 215, 0, 0.25)"
          >
            <div className="glass-card">
              <div className="banner-tag">
                <Crown size={18} />
                <span>Devotion & Royal Heritage</span>
              </div>
              <h2 className="banner-quote">
                "Every petal placed with devotion, every garland woven to royal perfection."
              </h2>
              <p className="banner-quote-sub">
                For over 20 years, Jazz Garlands has adorned South India's grandest weddings, 
                divine temple festivities, and heartwarming family celebrations.
              </p>

              {/* Milestones with 3D Tilt for each item */}
              <div className="milestones-grid">
                <TiltCard maxTilt={15} scale={1.06} className="milestone-tilt" glowColor="rgba(255, 165, 0, 0.4)">
                  <div className="milestone-card">
                    <span className="milestone-number">20+</span>
                    <span className="milestone-label">Years of Master Heritage</span>
                    <span className="milestone-sub">Rooted in tradition</span>
                  </div>
                </TiltCard>

                <TiltCard maxTilt={15} scale={1.06} className="milestone-tilt" glowColor="rgba(227, 36, 43, 0.4)">
                  <div className="milestone-card">
                    <span className="milestone-number">50k+</span>
                    <span className="milestone-label">Weddings & Auspicious Events</span>
                    <span className="milestone-sub">Trusted by families</span>
                  </div>
                </TiltCard>

                <TiltCard maxTilt={15} scale={1.06} className="milestone-tilt" glowColor="rgba(255, 215, 0, 0.4)">
                  <div className="milestone-card">
                    <span className="milestone-number">100%</span>
                    <span className="milestone-label">Natural Daily Blooms</span>
                    <span className="milestone-sub">Zero synthetic fibers</span>
                  </div>
                </TiltCard>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* About Section with Multi-Speed Image & Card Parallax */}
      <section className="about-preview">
        <div className="container about-preview-container">
          <div className="about-preview-content animate-slide-up">
            <div className="about-tag">
              <ShieldCheck size={16} />
              <span>Authentic Tradition</span>
            </div>
            <h2>The Legacy of Jazz Garlands</h2>
            <p>
              Founded on the belief that sacred celebrations deserve divine flowers, 
              <strong> Jazz Garlands</strong> has spent two decades preserving ancient floral 
              craftsmanship while serving modern couples with bespoke designs.
            </p>
            
            <div className="about-features-list">
              <div className="about-feature-item">
                <CheckCircle2 className="feature-check" size={20} />
                <div>
                  <h4>Dawn Fresh Guarantee</h4>
                  <p>Procured in the early hours to retain maximum fragrance and petal crispness.</p>
                </div>
              </div>
              <div className="about-feature-item">
                <CheckCircle2 className="feature-check" size={20} />
                <div>
                  <h4>Customized Muhurtham Sizing</h4>
                  <p>Garlands customized in length, density, and flower tones to match bridal attire.</p>
                </div>
              </div>
            </div>

            <div className="about-actions">
              <Link to="/contact" className="btn btn-primary">Custom Order Consultation</Link>
              <Link to="/products" className="btn btn-secondary">Browse All Designs</Link>
            </div>
          </div>

          <div className="about-preview-image-wrapper" ref={aboutImgRef}>
            <TiltCard maxTilt={12} scale={1.03} className="about-image-tilt" glowColor="rgba(255, 165, 0, 0.25)">
              <div className="about-preview-image">
                <img 
                  src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&q=80&w=900" 
                  alt="Jazz Garlands Floristry" 
                  style={{
                    transform: `translate3d(0, ${aboutImgOffset * 0.8}px, 0) scale(1.08)`
                  }}
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&q=80&w=900";
                  }}
                />
                <div className="image-overlay-glow" />
              </div>
            </TiltCard>

            <TiltCard 
              maxTilt={16} 
              scale={1.05} 
              className="about-floating-accent-tilt" 
              glowColor="rgba(227, 36, 43, 0.35)"
            >
              <div 
                className="about-floating-accent"
                style={{
                  transform: `translate3d(0, ${aboutImgOffset * -1.4}px, 0)`
                }}
              >
                <div className="accent-icon-circle">
                  <Flower2 size={24} />
                </div>
                <div>
                  <strong>Daily Fresh Weaving</strong>
                  <span>Direct from farm to celebration</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
