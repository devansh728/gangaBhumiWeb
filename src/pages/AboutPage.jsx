// src/pages/AboutPage.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './AboutPage.css';

const AboutPage = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <section className="about-content">
          <h1 className="page-title">About Our Club</h1>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Founded in 20XX, our club is dedicated to promoting cultural exchange and understanding on campus. We believe that by celebrating our differences, we can build a stronger, more inclusive community. Our events are designed to be engaging, educational, and fun for all students.
              </p>
            </div>
            <div className="team-section">
              <h2 className="section-title">Meet the Team</h2>
              <div className="team-grid">
                <div className="team-member-card">
                  <img src="https://via.placeholder.com/150" alt="Team Member 1" />
                  <h3>Jane Doe</h3>
                  <p>President</p>
                </div>
                <div className="team-member-card">
                  <img src="https://via.placeholder.com/150" alt="Team Member 2" />
                  <h3>John Smith</h3>
                  <p>Vice President</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;