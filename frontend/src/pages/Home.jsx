import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  const services = [
    { icon: '🩺', title: 'Healthcare', desc: 'Book doctor consultations', color: 'blue' },
    { icon: '💇', title: 'Beauty & Salon', desc: 'Schedule your self-care', color: 'pink' },
    { icon: '📚', title: 'Education', desc: 'Connect with expert tutors', color: 'purple' },
    { icon: '💪', title: 'Fitness', desc: 'Book personal training', color: 'green' },
  ];

  const steps = [
    { number: '01', title: 'Choose a service', desc: 'Find the service that matches your needs.' },
    { number: '02', title: 'Pick a time', desc: 'Choose a convenient date and available slot.' },
    { number: '03', title: 'Confirm booking', desc: 'Submit your appointment and track its status.' },
  ];

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-left">
          <div className="hero-tag"><span>✦</span> SIMPLE. FAST. CONVENIENT.</div>
          <h1>Your Time,<br />Your Schedule,<br /><span>Your Booking.</span></h1>
          <p className="hero-description">
            Book appointments with doctors, tutors, salons and professionals in just a few clicks. No waiting, no hassle.
          </p>
          <div className="hero-actions">
            <Link to={user ? '/book' : '/signup'} className="hero-primary">
              {user ? 'Book Appointment' : 'Get Started'} →
            </Link>
            <a href="#services" className="hero-secondary">Explore Services</a>
          </div>
          <div className="hero-trust">
            <span>✓ Easy scheduling</span>
            <span>✓ Secure booking</span>
            <span>✓ Track appointments</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="booking-preview">
            <div className="preview-top">
              <div><span className="preview-label">YOUR SCHEDULE</span><h3>Book your time</h3></div>
              <span className="calendar-icon">📅</span>
            </div>
            <div className="preview-date">
              <div><small>MON</small><strong>15</strong></div>
              <div className="selected-date"><small>TUE</small><strong>16</strong></div>
              <div><small>WED</small><strong>17</strong></div>
              <div><small>THU</small><strong>18</strong></div>
            </div>
            <h4>Available time slots</h4>
            <div className="preview-slots">
              <span>09:00 AM</span><span className="slot-selected">10:30 AM</span>
              <span>11:00 AM</span><span>12:30 PM</span><span>02:00 PM</span><span>03:30 PM</span>
            </div>
            <div className="preview-confirm">
              <span className="confirm-check">✓</span>
              <div><strong>Time made simple!</strong><small>Your next appointment starts here.</small></div>
            </div>
          </div>
          <div className="floating-note"><span>⚡</span><div><strong>Quick & Easy</strong><small>Book in a few clicks</small></div></div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <span>EXPLORE SERVICES</span>
          <h2>What would you like to book?</h2>
          <p>Discover convenient appointment options for your everyday needs.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className={`service-icon ${service.color}`}>{service.icon}</div>
              <h3>{service.title}</h3><p>{service.desc}</p>
              <Link to={user ? '/book' : '/signup'}>Book now →</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Three steps. One easy booking.</h2>
          <p>Getting your appointment has never been easier.</p>
        </div>
        <div className="steps-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3><p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to make your next appointment?</h2>
        <p>Save time and book your next appointment online.</p>
        <Link to={user ? '/book' : '/signup'}>Start Booking →</Link>
      </section>

      <footer className="home-footer">
        <h3>BookMySlot</h3>
        <p>Making appointments simple, one slot at a time.</p>
        <span>© {new Date().getFullYear()} BookMySlot. All rights reserved.</span>
      </footer>
    </main>
  );
};

export default Home;
