import React from 'react';
import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <h2 className="footer-logo"><span>Luxe</span>Bite</h2>
          <p>Redefining fine dining with exquisite flavors and unparalleled service.</p>
          <div className="social-links">
            <a href="#"><FiInstagram /></a>
            <a href="#"><FiFacebook /></a>
            <a href="#"><FiTwitter /></a>
          </div>
        </div>
        
        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/reservation">Reservation</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
          </ul>
        </div>
        
        <div className="footer-col">
          <h3>Contact</h3>
          <ul>
            <li>123 Culinary Ave, NY 10001</li>
            <li>+1 (555) 123-4567</li>
            <li>info@luxebite.com</li>
          </ul>
        </div>
        
        <div className="footer-col newsletter">
          <h3>Newsletter</h3>
          <p>Subscribe for exclusive offers and updates.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" required />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} LuxeBite. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
