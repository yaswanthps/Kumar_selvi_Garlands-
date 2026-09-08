import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Sparkles, Send, CheckCircle } from 'lucide-react';
import TiltCard from '../components/TiltCard';
import ParallaxMarquee from '../components/ParallaxMarquee';
import { useMouseParallax, useParallaxScroll } from '../hooks/useParallax';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    occasion: 'Wedding / Muhurtham',
    date: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const { scrollY } = useParallaxScroll();
  const { containerRef: headerRef, offset: mouseOffset } = useMouseParallax(18);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      alert(`Thank you, ${formData.name}! Your enquiry for Jazz Garlands has been received. Our master florist will contact you shortly.`);
      setFormData({ name: '', email: '', phone: '', occasion: 'Wedding / Muhurtham', date: '', message: '' });
      setSubmitted(false);
    }, 400);
  };

  return (
    <div className="contact-page">
      {/* Interactive Parallax Header */}
      <div className="contact-parallax-header" ref={headerRef}>
        <div 
          className="contact-bg-parallax"
          style={{
            transform: `translate3d(0, ${Math.min(scrollY * 0.35, 120)}px, 0) scale(${1.02 + Math.min(scrollY * 0.0003, 0.08)})`
          }}
        />
        <div className="contact-header-overlay" />

        <div 
          className="container contact-header-content"
          style={{
            transform: `translate3d(${mouseOffset.x * 0.3}px, ${mouseOffset.y * 0.3}px, 0)`
          }}
        >
          <div className="header-badge">
            <Sparkles size={14} />
            <span>Connect With Our Artisans</span>
          </div>
          <h1 className="header-title">Plan Your Sacred Occasion</h1>
          <p className="header-desc">
            From royal South Indian wedding muhurthams to temple consecrations, 
            our master weavers craft custom garland arrangements tailored to your auspicious timing.
          </p>
        </div>
      </div>

      <ParallaxMarquee />

      <div className="container contact-container">
        {/* Left Side: 3D Tilt Contact Info Cards */}
        <div className="contact-info animate-slide-up">
          <div className="section-badge">
            <Sparkles size={13} />
            <span>Direct Assistance</span>
          </div>
          <h2>We Are Here For You</h2>
          <p className="contact-intro">
            Reach out directly for custom garland lengths, flower selections, morning Muhurtham delivery, 
            or bulk temple pooja floral requirements.
          </p>
          
          <div className="info-cards">
            <TiltCard maxTilt={14} scale={1.04} className="info-tilt-card" glowColor="rgba(255, 165, 0, 0.35)">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <MapPin className="info-icon" size={24} />
                </div>
                <h3>Workshop & Atelier</h3>
                <p>Jazz Garlands<br/>123 Floral Bazaar Lane<br/>Flower Market Hub, India 600001</p>
              </div>
            </TiltCard>

            <TiltCard maxTilt={14} scale={1.04} className="info-tilt-card" glowColor="rgba(227, 36, 43, 0.35)">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Phone className="info-icon" size={24} />
                </div>
                <h3>Call / WhatsApp</h3>
                <p>+91 98765 43210<br/>+91 91234 56789<br/><em>Instant Photo Consultation</em></p>
              </div>
            </TiltCard>

            <TiltCard maxTilt={14} scale={1.04} className="info-tilt-card" glowColor="rgba(255, 215, 0, 0.35)">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Mail className="info-icon" size={24} />
                </div>
                <h3>Email Enquiries</h3>
                <p>orders@jazzgarlands.com<br/>weddings@jazzgarlands.com</p>
              </div>
            </TiltCard>

            <TiltCard maxTilt={14} scale={1.04} className="info-tilt-card" glowColor="rgba(34, 139, 34, 0.35)">
              <div className="info-card">
                <div className="info-icon-wrapper">
                  <Clock className="info-icon" size={24} />
                </div>
                <h3>Weaving Hours</h3>
                <p>Mon - Sat: 5:00 AM - 9:30 PM<br/>Sun: 4:30 AM - 2:00 PM<br/><em>Early Muhurtham Dispatch</em></p>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Right Side: 3D Depth Form Card */}
        <div className="contact-form-wrapper animate-slide-up" style={{ animationDelay: '0.15s' }}>
          <TiltCard maxTilt={5} scale={1.01} className="form-tilt-card" glowColor="rgba(255, 165, 0, 0.2)">
            <div className="contact-form-container">
              <div className="form-header">
                <h2>Custom Garland Order Enquiry</h2>
                <p>Tell us about your event and our artisans will curate the ideal floral designs.</p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      placeholder="e.g. Anandha Kumar" 
                      value={formData.name} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone / WhatsApp Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      placeholder="+91 98765 43210" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      required 
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      placeholder="name@domain.com" 
                      value={formData.email} 
                      onChange={handleChange} 
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="occasion">Occasion Type</label>
                    <select 
                      id="occasion" 
                      name="occasion" 
                      value={formData.occasion} 
                      onChange={handleChange}
                    >
                      <option value="Wedding / Muhurtham">Wedding / Muhurtham</option>
                      <option value="Engagement / Reception">Engagement / Reception</option>
                      <option value="Temple Festival / Pooja">Temple Festival / Pooja</option>
                      <option value="Housewarming (Grihapravesham)">Housewarming (Grihapravesham)</option>
                      <option value="Gifting Bouquet">Gifting Bouquet</option>
                      <option value="Other Bespoke Requirement">Other Bespoke Requirement</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="date">Event Date & Muhurtham Time</label>
                  <input 
                    type="text" 
                    id="date" 
                    name="date" 
                    placeholder="e.g. 24th Oct, Morning 6:00 AM" 
                    value={formData.date} 
                    onChange={handleChange} 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Garland Preferences / Details *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="4" 
                    placeholder="Describe flower preferences (Rose, Jasmine, Lotus, Orchid), desired length, color theme..." 
                    value={formData.message} 
                    onChange={handleChange} 
                    required 
                  />
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  <span>Send Order Enquiry</span>
                  <Send size={18} />
                </button>
              </form>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
  );
};

export default Contact;
