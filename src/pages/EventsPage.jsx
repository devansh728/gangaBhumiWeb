// src/pages/EventsPage.jsx
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './EventsPage.css';

const events = [
  { title: 'Cultural Showcase 2024', date: 'October 26, 2024', location: 'Student Union Hall', description: 'Our annual showcase featuring dance, music, and art from various cultures.', upcoming: true },
  { title: 'Diwali Celebration', date: 'November 1, 2024', location: 'Campus Courtyard', description: 'Join us for a celebration of lights with food, music, and fireworks.', upcoming: true },
  { title: 'End-of-Semester Potluck', date: 'December 15, 2023', location: 'Club Room 201', description: 'A fun potluck to celebrate the end of the semester and a successful year.', upcoming: false },
];

const EventsPage = () => {
  const upcomingEvents = events.filter(event => event.upcoming);
  const pastEvents = events.filter(event => !event.upcoming);

  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        <section className="events-section">
          <h1 className="page-title">Events</h1>
          <h2 className="section-subtitle">Upcoming Events</h2>
          <div className="events-grid">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="event-card">
                <div className="event-info">
                  <h3>{event.title}</h3>
                  <p className="event-date">{event.date} at {event.location}</p>
                  <p className="event-description">{event.description}</p>
                </div>
                <button className="rsvp-button">RSVP Now</button>
              </div>
            ))}
          </div>

          <h2 className="section-subtitle mt-12">Past Events</h2>
          <div className="past-events-grid">
            {pastEvents.map((event, index) => (
              <div key={index} className="past-event-card">
                <h3>{event.title}</h3>
                <p>{event.date}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default EventsPage;