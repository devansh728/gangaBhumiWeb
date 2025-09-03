// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import UpdatesPage from './pages/UpdatesPage';
import ContactPage from './pages/ContactUsPage';
import EventsPage from './pages/EventsPage'; // New Import
import ResourcesPage from './pages/ResourcesPage'; // New Import
import JoinPage from './pages/JoinPage'; 
import WhyJoinPage from './pages/WhyJoinPage';
import './index.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/updates" element={<UpdatesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/events" element={<EventsPage />} /> {/* New Route */}
        <Route path="/resources" element={<ResourcesPage />} /> {/* New Route */}
        <Route path="/join" element={<JoinPage />} /> {/* New Route */}
        <Route path="/why-join" element={<WhyJoinPage />} />
      </Routes>
    </Router>
  );
}

export default App;