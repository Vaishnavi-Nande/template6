import React, { useState } from 'react';
import './Reservation.css';

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    requests: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Reservation Request Submitted!');
  };

  return (
    <div className="reservation-page">
      <div className="page-header" data-aos="fade-down">
        <h1>Book a Table</h1>
        <p>Join us for an unforgettable dining experience.</p>
      </div>

      <div className="container section reservation-container">
        <div className="reservation-info" data-aos="fade-right">
          <h2>Opening Hours</h2>
          <ul className="hours-list">
            <li><span>Monday - Friday</span> <span>10:00 AM - 10:00 PM</span></li>
            <li><span>Saturday - Sunday</span> <span>09:00 AM - 11:00 PM</span></li>
          </ul>
          
          <h2 className="mt-4">Location</h2>
          <p>123 Culinary Avenue, Food District<br/>New York, NY 10001</p>
          
          <div className="contact-details mt-4">
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Email:</strong> reservations@luxebite.com</p>
          </div>
        </div>

        <div className="reservation-form-container glass" data-aos="fade-left">
          <h2>Make a Reservation</h2>
          <form onSubmit={handleSubmit} className="reservation-form">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="John Doe" />
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="john@example.com" />
            </div>

            <div className="form-row">
              <div className="form-group half">
                <label>Date</label>
                <input type="date" name="date" required value={formData.date} onChange={handleChange} />
              </div>
              <div className="form-group half">
                <label>Time</label>
                <input type="time" name="time" required value={formData.time} onChange={handleChange} />
              </div>
            </div>

            <div className="form-group">
              <label>Number of Guests</label>
              <select name="guests" value={formData.guests} onChange={handleChange}>
                {[1,2,3,4,5,6,7,8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Special Requests</label>
              <textarea name="requests" rows="4" value={formData.requests} onChange={handleChange} placeholder="Any dietary requirements or special occasions?"></textarea>
            </div>

            <button type="submit" className="btn-primary submit-btn">Confirm Reservation</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
