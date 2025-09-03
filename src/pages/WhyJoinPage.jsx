// src/pages/WhyJoinPage.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './WhyJoinPage.css';

const WhyJoinPage = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <section className="why-join-section">
          <h1 className="page-title">Why Join Our Club?</h1>
          <p className="intro-text">
            Joining our club is more than just an activity; it's a journey of discovery, connection, and growth. Here are a few reasons why you'll love being part of our family.
          </p>

          <div className="benefits-grid">
            <div className="benefit-card">
              <h3>Community & Connection</h3>
              <p>Find a home away from home. Connect with students who share your interests and heritage, and build lasting friendships.</p>
            </div>
            <div className="benefit-card">
              <h3>Cultural Enrichment</h3>
              <p>Explore the rich tapestry of Indian culture. Participate in workshops, festivals, and discussions that broaden your perspective.</p>
            </div>
            <div className="benefit-card">
              <h3>Personal Growth</h3>
              <p>Develop valuable leadership, communication, and event management skills by taking on roles within the club. Our members grow both personally and professionally.</p>
            </div>
            <div className="benefit-card">
              <h3>Fun & Events</h3>
              <p>From grand cultural shows to intimate gatherings, we host a variety of events throughout the year. There's always something exciting happening!</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WhyJoinPage;