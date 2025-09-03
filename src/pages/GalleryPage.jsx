// src/pages/GalleryPage.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './GalleryPage.css';

const GalleryPage = () => {
  const images = [
    'https://via.placeholder.com/800x600',
    'https://via.placeholder.com/800x600',
    'https://via.placeholder.com/800x600',
    'https://via.placeholder.com/800x600',
    'https://via.placeholder.com/800x600',
    'https://via.placeholder.com/800x600',
  ];

  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <section className="gallery-content">
          <h1 className="page-title">Event Gallery</h1>
          <div className="gallery-grid">
            {images.map((img, index) => (
              <div key={index} className="gallery-item">
                <img src={img} alt={`Event image ${index + 1}`} />
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GalleryPage;