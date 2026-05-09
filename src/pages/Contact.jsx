import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1 className="animate-slide-up">Contact Us</h1>
          <p className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            We'd love to hear from you and help make your occasion special.
          </p>
        </div>
      </div>

      <div className="container contact-container">
        <div className="contact-info animate-slide-up">
          <h2>Get in Touch</h2>
          <p className="contact-intro">
            Whether you need a custom wedding garland, a bulk order for a temple festival, 
            or a quick bouquet, our team is here to assist you.
          </p>
          
          <div className="info-cards">
            <div className="info-card">
              <MapPin className="info-icon" size={28} />
              <h3>Visit Us</h3>
              <p>123 Floral Avenue<br/>City Center, India 600001</p>
            </div>
            <div className="info-card">
              <Phone className="info-icon" size={28} />
              <h3>Call Us</h3>
              <p>+91 98765 43210<br/>+91 91234 56789</p>
            </div>
            <div className="info-card">
              <Mail className="info-icon" size={28} />
              <h3>Email Us</h3>
              <p>hello@kumarselvi.com<br/>orders@kumarselvi.com</p>
            </div>
            <div className="info-card">
              <Clock className="info-icon" size={28} />
              <h3>Hours</h3>
              <p>Mon - Sat: 7:00 AM - 9:00 PM<br/>Sun: 6:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h2>Send an Enquiry</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message / Enquiry</label>
              <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
