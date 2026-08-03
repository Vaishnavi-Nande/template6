import React from 'react';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="page-header contact-header" data-aos="fade-down">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you.</p>
      </div>

      <div className="container section contact-container">
        <div className="contact-details" data-aos="fade-right">
          <h2>Get in Touch</h2>
          <p>Whether you have a question about our menu, reservations, or special events, our team is ready to answer all your questions.</p>
          
          <div className="contact-info-list">
            <div className="info-item">
              <FiMapPin className="info-icon" />
              <div>
                <h3>Location</h3>
                <p>123 Culinary Avenue, Food District<br/>New York, NY 10001</p>
              </div>
            </div>
            
            <div className="info-item">
              <FiPhone className="info-icon" />
              <div>
                <h3>Phone</h3>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="info-item">
              <FiMail className="info-icon" />
              <div>
                <h3>Email</h3>
                <p>info@luxebite.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper glass" data-aos="fade-left">
          <h2>Send a Message</h2>
          <form className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Subject" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" className="btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
