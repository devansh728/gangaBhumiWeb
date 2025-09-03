// src/pages/ResourcesPage.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './ResourcesPage.css';

const ResourcesPage = () => {
  const links = [
    { title: 'Diversity & Inclusion Office', url: '#', description: 'Link to the university’s diversity office.' },
    { title: 'Cultural Heritage Library', url: '#', description: 'Online repository of articles and books on various cultures.' },
    { title: 'Global News Hub', url: '#', description: 'Curated news articles on cultural events worldwide.' },
  ];

  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <section className="resources-section">
          <h1 className="page-title">Resources</h1>
          <p className="intro-text">
            Here you will find a curated list of articles, links, and documents to help you learn and engage with different cultures.
          </p>
          <div className="resources-list">
            {links.map((link, index) => (
              <a key={index} href={link.url} className="resource-card" target="_blank" rel="noopener noreferrer">
                <h2 className="resource-title">{link.title}</h2>
                <p className="resource-description">{link.description}</p>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ResourcesPage;