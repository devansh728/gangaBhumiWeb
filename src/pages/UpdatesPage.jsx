// src/pages/UpdatesPage.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './UpdatesPage.css';

const UpdatesPage = () => {
  const updates = [
    { title: 'Upcoming Cultural Showcase', date: 'October 26, 2024', content: 'Join us for our annual cultural showcase featuring performances, food, and fun!' },
    { title: 'New Member Welcome Event', date: 'October 10, 2024', content: 'A special event to welcome all our new members. Come and meet the team!' },
    { title: 'Volunteers Needed!', date: 'September 20, 2024', content: 'We are looking for volunteers to help with our upcoming events. Sign up today!' },
  ];

  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <section className="updates-content">
          <h1 className="page-title">Latest Updates</h1>
          <div className="updates-list">
            {updates.map((update, index) => (
              <div key={index} className="update-card">
                <h2 className="update-title">{update.title}</h2>
                <p className="update-date">{update.date}</p>
                <p className="update-content">{update.content}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default UpdatesPage;