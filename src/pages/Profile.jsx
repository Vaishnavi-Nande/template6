import React, { useState } from 'react';
import { FiUser, FiSettings, FiShoppingBag, FiHeart, FiLogOut } from 'react-icons/fi';
import './Profile.css';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="profile-page">
      <div className="page-header profile-header">
        <h1>My Account</h1>
        <p>Manage your orders, reservations, and details.</p>
      </div>

      <div className="container section profile-container">
        <aside className="profile-sidebar glass">
          <div className="profile-avatar">
            <div className="avatar-circle">JD</div>
            <h3>John Doe</h3>
            <p>john.doe@example.com</p>
          </div>
          
          <nav className="profile-nav">
            <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
              <FiShoppingBag /> Order History
            </button>
            <button className={activeTab === 'reservations' ? 'active' : ''} onClick={() => setActiveTab('reservations')}>
              <FiHeart /> Reservations
            </button>
            <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>
              <FiSettings /> Account Settings
            </button>
            <button className="logout-btn">
              <FiLogOut /> Logout
            </button>
          </nav>
        </aside>

        <main className="profile-content">
          {activeTab === 'orders' && (
            <div className="tab-pane animate-fade-up">
              <h2>Recent Orders</h2>
              <div className="order-list">
                {[1, 2].map(order => (
                  <div key={order} className="order-card">
                    <div className="order-header">
                      <span>Order #1042{order}</span>
                      <span className="order-status delivered">Delivered</span>
                    </div>
                    <div className="order-details">
                      <p>2x Truffle Egg Toast, 1x Wagyu Burger</p>
                      <strong>$71.00</strong>
                    </div>
                    <p className="order-date">Placed on Oct 12, 2026</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reservations' && (
            <div className="tab-pane animate-fade-up">
              <h2>Upcoming Reservations</h2>
              <div className="reservation-card">
                <div className="res-date">
                  <span className="day">15</span>
                  <span className="month">Oct</span>
                </div>
                <div className="res-details">
                  <h3>Table for 2</h3>
                  <p>Dinner Service • 7:30 PM</p>
                  <p className="res-location">Main Dining Room</p>
                </div>
                <button className="btn-secondary">Modify</button>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="tab-pane animate-fade-up">
              <h2>Account Settings</h2>
              <form className="settings-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" defaultValue="John Doe" />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" defaultValue="john.doe@example.com" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" defaultValue="+1 (555) 000-1234" />
                </div>
                <button type="submit" className="btn-primary mt-4">Save Changes</button>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
