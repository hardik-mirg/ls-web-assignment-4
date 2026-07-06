import React from 'react';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3>CityCare Hospital</h3>
          <p>Providing state-of-the-art medical services with compassion and care.</p>
          <div className="emergency-badge">
            <Phone className="pulse-icon" />
            <div>
              <span className="label">24/7 EMERGENCY</span>
              <span className="number">+91 1234512345</span>
            </div>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/doctors">Our Doctors</a></li>
            <li><a href="/booking">Book Appointment</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact Info</h3>
          <ul className="contact-list">
            <li>
              <MapPin size={16} />
              <span>101 city care road, best city, india</span>
            </li>
            <li>
              <Mail size={16} />
              <span>info@citycarehospital.com</span>
            </li>
            <li>
              <Clock size={16} />
              <span>OPD Hours: Mon - Sat (8 AM - 8 PM)</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} CityCare Hospital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
