import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="club-branding">
          <img src="path/to/ganga-bhumi-logo.png" alt="Ganga Bhumi Club Logo" className="club-logo-img" />
          <img src="path/to/vit-bhopal-logo.png" alt="VIT Bhopal Logo" className="club-logo-img" />
          <div className="club-names">
            <span className="club-name">Ganga Bhumi Club</span>
            <span className="university-name">VIT Bhopal</span>
          </div>
        </Link>
        <nav className="header-nav">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/updates">Updates</Link></li>
            <li><Link to="/events">Events</Link></li> 
            <li><Link to="/resources">Resources</Link></li> 
            <li><Link to="/why-join">Why Join Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
        <button className="hamburger-menu" onClick={toggleMenu}>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
          <div className="hamburger-line"></div>
        </button>
      </div>

      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-header">
            <span className="mobile-menu-title">Menu</span>
            <button className="close-button" onClick={toggleMenu}>&times;</button>
          </div>
          <ul className="mobile-nav-links">
            <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
            <li><Link to="/about" onClick={toggleMenu}>About Us</Link></li>
            <li><Link to="/gallery" onClick={toggleMenu}>Gallery</Link></li>
            <li><Link to="/updates" onClick={toggleMenu}>Updates</Link></li>
            <li><Link to="/events" onClick={toggleMenu}>Events</Link></li> 
            <li><Link to="/resources" onClick={toggleMenu}>Resources</Link></li> 
            <li><Link to="/why-join" onClick={toggleMenu}>Why Join Us</Link></li>
            <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
};
export default Header;