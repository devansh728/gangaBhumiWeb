import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1>Welcome to Our Cultural Club</h1>
            <p>Uniting students through a celebration of diversity and heritage.</p>
            <button className="cta-button">Join Us Today</button>
          </div>
        </section>

        {/* New: Thematic Importance Section */}
        <section className="thematic-importance-section">
          <h2>The Soul of North India</h2>
          <p className="thematic-importance-text">
            Our club's heart lies in the vibrant traditions of **Uttar Pradesh, Bihar, and Jharkhand**. These lands are the cradle of ancient spiritual wisdom, folklore, and art that have shaped India's cultural landscape. We celebrate the unique heritage of these regions, from the sacred rivers and ancient festivals to the deep-rooted poetry and folk music.
          </p>
        </section>

        {/* New: Festivals Section */}
        <section className="festivals-section">
          <h2>Famous Festivals</h2>
          <div className="festivals-grid">
            <div className="festival-card">
              <img src="https://via.placeholder.com/400x300" alt="Chhath Puja" />
              <h3>Chhath Puja</h3>
              <p>A four-day festival dedicated to Surya Dev (Sun God), celebrated with devotion and purity, especially in Bihar and Jharkhand.</p>
            </div>
            <div className="festival-card">
              <img src="https://via.placeholder.com/400x300" alt="Holi" />
              <h3>Holi</h3>
              <p>The festival of colors is celebrated with immense joy, marking the victory of good over evil and the arrival of spring.</p>
            </div>
            <div className="festival-card">
              <img src="https://via.placeholder.com/400x300" alt="Durga Puja" />
              <h3>Durga Puja</h3>
              <p>A celebration of Goddess Durga's victory, celebrated with grand processions, beautiful idols, and cultural performances.</p>
            </div>
          </div>
        </section>

        {/* New: Shayaris, Shloks, and Bhajans Section */}
        <section className="spiritual-section">
          <h2>Words of Wisdom</h2>
          <div className="spiritual-content">
            <div className="spiritual-quote">
              <p className="quote-text">
                "जिंदगी का सफर है ये, कैसा सफर है ये। कोई समझ ना पाए, कैसा सफर है ये।"<br />
                <span className="quote-source">A classic Shayari</span>
              </p>
            </div>
            <div className="spiritual-quote">
              <p className="quote-text">
                "सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः।"<br />
                <span className="quote-source">A well-known Shlok from Upanishads</span>
              </p>
            </div>
            <p className="spiritual-note">
              Our gatherings often include traditional Bhajans and religious activities that connect us to the roots of our culture and foster a sense of spiritual belonging.
            </p>
          </div>
        </section>

        {/* Welcome Section */}
        <section className="welcome-section">
          <div className="welcome-content-grid">
            <div className="welcome-image">
              <img src="https://via.placeholder.com/600x400" alt="Club members gathering" />
            </div>
            <div className="welcome-text">
              <h2>A Community for Everyone</h2>
              <p>
                Our club is more than just an organization; it's a home away from home. We provide a space for students to explore their cultural identity, connect with new people, and create lasting memories. Whether you're a native or a newcomer to a culture, you'll find a welcoming place here.
              </p>
            </div>
          </div>
        </section>

        {/* Featured Events Section */}
        <section className="featured-events-section">
          <h2>Featured Events</h2>
          <div className="events-grid">
            {/* Placeholder for featured event cards */}
            <div className="event-card">
              <h3>Diwali Night</h3>
              <p>November 1, 2024</p>
              <p>A grand celebration of lights with music, dance, and delicious food.</p>
            </div>
            <div className="event-card">
              <h3>Annual Cultural Fest</h3>
              <p>December 5, 2024</p>
              <p>Our biggest event of the year, showcasing a variety of cultural performances.</p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <h2>What Our Members Say</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p>"Joining this club was the best decision I made in college. It's like a family."</p>
              <p className="testimonial-author">- Aisha, Senior</p>
            </div>
            <div className="testimonial-card">
              <p>"I've learned so much about different cultures and made amazing friends along the way."</p>
              <p className="testimonial-author">- Rohan, Sophomore</p>
            </div>
          </div>
        </section>

        {/* Meet the Team Section (Teaser) */}
        <section className="team-teaser-section">
          <h2>Meet Our Leaders</h2>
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
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;