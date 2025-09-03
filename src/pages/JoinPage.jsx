// src/pages/JoinPage.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './JoinPage.css';

const JoinPage = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <section className="join-section">
          <h1 className="page-title">Join Our Club!</h1>
          <p className="join-intro">
            Ready to be part of a vibrant community that celebrates global culture? Join us to make new friends, explore new traditions, and have fun!
          </p>
          <div className="join-content-grid">
            <div className="join-benefits">
              <h2 className="section-title">Why Join?</h2>
              <ul>
                <li>✨ Connect with like-minded peers</li>
                <li>🌍 Participate in unique cultural events</li>
                <li>🤝 Develop leadership and team skills</li>
                <li>🎉 Enjoy social gatherings and trips</li>
              </ul>
            </div>
            <div className="join-form-container">
              <form className="join-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input type="text" id="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">University Email</label>
                  <input type="email" id="email" required />
                </div>
                <div className="form-group">
                  <label htmlFor="major">Major</label>
                  <input type="text" id="major" />
                </div>
                <button type="submit" className="submit-button">Submit Application</button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default JoinPage;