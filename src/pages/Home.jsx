import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content" data-aos="fade-right">
            <h1>Experience the Taste of Luxury</h1>
            <p>Indulge in our exquisite culinary creations crafted by world-class chefs.</p>
            <div className="hero-buttons">
              <Link to="/reservation" className="btn-primary">Book a Table</Link>
              <Link to="/menu" className="btn-secondary">Explore Menu</Link>
            </div>
          </div>
          <div className="hero-image-wrapper" data-aos="fade-left">
            <div className="hero-badge" data-aos="zoom-in" data-aos-delay="400">
              <span>5-Star Rated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="section container categories-section">
        <h2 className="section-title" data-aos="fade-up">Discover Our Menu</h2>
        <div className="categories-grid">
          {[
            { name: 'Breakfast', image: '/assets/toast.png' },
            { name: 'Main Course', image: '/assets/burger.png' },
            { name: 'Desserts', image: '/assets/cake.png' },
            { name: 'Beverages', image: '/assets/matcha.png' }
          ].map((cat, idx) => (
            <Link to="/menu" key={idx} className="category-card" data-aos="fade-up" data-aos-delay={idx * 100}>
              <img src={cat.image} alt={cat.name} />
              <h3>{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-us bg-light">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature">
              <h3>Fresh Ingredients</h3>
              <p>We source only the freshest organic ingredients from local farms.</p>
            </div>
            <div className="feature">
              <h3>Master Chefs</h3>
              <p>Our culinary team brings decades of fine dining experience.</p>
            </div>
            <div className="feature">
              <h3>Premium Ambience</h3>
              <p>Enjoy your meal in a carefully curated, luxurious environment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation CTA */}
      <section className="reservation-cta">
        <div className="container glass" data-aos="zoom-in">
          <h2>Experience Culinary Excellence</h2>
          <p>Reserve your table today and embark on a gastronomic journey like no other.</p>
          <Link to="/reservation" className="btn-primary">Book a Table</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
