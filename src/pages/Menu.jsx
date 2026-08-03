import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Drinks'];
  
  const menuItems = [
    { id: 1, name: 'Truffle Egg Toast', category: 'Breakfast', price: 18, image: '/assets/toast.png' },
    { id: 2, name: 'Avocado Benedict', category: 'Breakfast', price: 22, image: '/assets/benedict.png' },
    { id: 3, name: 'Wagyu Burger', category: 'Lunch', price: 35, image: '/assets/burger.png' },
    { id: 4, name: 'Lobster Ravioli', category: 'Dinner', price: 45, image: '/assets/ravioli.png' },
    { id: 5, name: 'Chocolate Lava Cake', category: 'Desserts', price: 15, image: '/assets/cake.png' },
    { id: 6, name: 'Signature Matcha', category: 'Drinks', price: 9, image: '/assets/matcha.png' },
  ];

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <div className="menu-page">
      <div className="page-header" data-aos="fade-down">
        <h1>Our Menu</h1>
        <p>A symphony of flavors waiting to be explored.</p>
      </div>

      <div className="container section">
        <div className="menu-filters" data-aos="fade-up">
          {categories.map((cat) => (
            <button 
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {filteredItems.map((item, index) => (
            <div key={item.id} className="menu-item-card" data-aos="fade-up" data-aos-delay={(index % 3) * 100}>
              <div className="menu-item-img">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="menu-item-details">
                <h3>{item.name}</h3>
                <span className="price">${item.price}</span>
                <button className="btn-secondary add-to-cart">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Menu;
