import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const images = [
    '/assets/toast.png',
    '/assets/hero_bg.png',
    '/assets/benedict.png',
    '/assets/menu_bg.png',
    '/assets/burger.png',
    '/assets/ravioli.png',
    '/assets/cake.png',
    '/assets/matcha.png'
  ];

  return (
    <div className="gallery-page">
      <div className="page-header" data-aos="fade-down">
        <h1>Our Gallery</h1>
        <p>A visual taste of our culinary world.</p>
      </div>

      <div className="container section">
        <div className="gallery-grid">
          {images.map((img, index) => (
            <div key={index} className="gallery-item" data-aos="fade-up" data-aos-delay={(index % 3) * 100}>
              <img src={img} alt={`Gallery image ${index + 1}`} />
              <div className="gallery-overlay">
                <span className="zoom-icon">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
