import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">
      <div className="page-header" data-aos="fade-down">
        <h1>Our Story</h1>
        <p>A legacy of culinary passion and excellence.</p>
      </div>

      <div className="container section about-content">
        <section className="section container about-section">
          <div className="about-content" data-aos="fade-right">
            <h2>A Journey of Taste</h2>
            <p>Founded in 1998, our restaurant began with a simple vision: to bring the authentic flavors of world-class dining to our local community. Over the years, we've evolved, but our core philosophy remains unchanged.</p>
            <p>Every dish is a carefully crafted masterpiece, using only the finest, freshest ingredients sourced from local farmers and trusted artisans who share our commitment to quality.</p>
          </div>
          <div className="about-image" data-aos="fade-left">
            <img src="/assets/about_bg_1785739077793.png" alt="Our Chef in Action" />
          </div>
        </section>
      </div>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid" data-aos="fade-up">
            <div className="stat-item" data-aos="zoom-in" data-aos-delay="0">
              <span className="stat-number">25</span>
              <span className="stat-label">Years of Experience</span>
            </div>
            <div className="stat-item" data-aos="zoom-in" data-aos-delay="100">
              <span className="stat-number">50+</span>
              <span className="stat-label">Master Chefs</span>
            </div>
            <div className="stat-item" data-aos="zoom-in" data-aos-delay="200">
              <span className="stat-number">10k+</span>
              <span className="stat-label">Happy Guests</span>
            </div>
            <div className="stat-item" data-aos="zoom-in" data-aos-delay="300">
              <span className="stat-number">15</span>
              <span className="stat-label">Awards Won</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
