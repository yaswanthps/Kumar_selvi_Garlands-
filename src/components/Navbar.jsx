import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Flower2, Sparkles } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <div className="logo-icon-wrap">
            <Flower2 className="logo-icon" size={26} />
          </div>
          <div className="logo-text-group">
            <span className="logo-text">JAZZ</span>
            <span className="logo-subtext">GARLANDS & FLORALS</span>
          </div>
        </Link>

        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </div>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className={`nav-links ${location.pathname === '/' ? 'active-link' : ''}`}>
              <span>Home</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className={`nav-links ${location.pathname === '/products' ? 'active-link' : ''}`}>
              <span>Collections</span>
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className={`nav-links ${location.pathname === '/contact' ? 'active-link' : ''}`}>
              <span>Custom Order</span>
            </Link>
          </li>
          <li className="nav-item nav-action">
            <Link to="/contact" className="btn btn-primary nav-order-btn">
              <Sparkles size={14} />
              <span>Enquire</span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
