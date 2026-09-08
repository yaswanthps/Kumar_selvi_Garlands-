import React from 'react';
import { Link } from 'react-router-dom';
import { Flower2, MapPin, Phone, Mail, Sparkles, Heart } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section brand-col">
          <Link to="/" className="footer-logo">
            <div className="footer-logo-icon-wrap">
              <Flower2 className="footer-logo-icon" size={24} />
            </div>
            <div className="footer-logo-text-group">
              <span className="footer-logo-text">Jazz</span>
              <span className="footer-logo-sub">GARLANDS & FLORALS</span>
            </div>
          </Link>
          <p className="footer-description">
            Weaving devotion, fragrance, and sacred heritage into wedding garlands, 
            temple malas, and bespoke floral decor for South India's grandest moments.
          </p>
          <div className="footer-badge">
            <Sparkles size={14} />
            <span>20+ Years Heritage of Trust</span>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Sacred Collections</h3>
          <ul className="footer-links">
            <li><Link to="/products">Royal Muhurtham Garlands</Link></li>
            <li><Link to="/products">Temple & Pooja Malas</Link></li>
            <li><Link to="/products">Jasmine & Orchid Venis</Link></li>
            <li><Link to="/products">Hand-Tied Rose Bouquets</Link></li>
            <li><Link to="/contact">Custom Bridal Orders</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">Contact & Dispatch</h3>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>123 Floral Bazaar Lane, Flower Market Hub, India 600001</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <span>+91 98765 43210 / +91 91234 56789</span>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <span>orders@jazzgarlands.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} Jazz Garlands. Handcrafted with devotion.</p>
          <div className="footer-made-with">
            <span>Freshly Plucked at Dawn</span>
            <Heart size={14} className="heart-icon" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
