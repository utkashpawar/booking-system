import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Book Your Appointment <span>in Seconds</span></h1>
        <p>Simple, fast, and reliable scheduling for doctors, tutors, salons, and more — no back-and-forth calls needed.</p>
        <div className="hero-buttons">
          {user ? (
            <Link to="/book" className="btn-primary">Book Now</Link>
          ) : (
            <>
              <Link to="/signup" className="btn-primary">Get Started</Link>
              <Link to="/login" className="btn-secondary">Login</Link>
            </>
          )}
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">📅</div>
          <h3>Easy Scheduling</h3>
          <p>Pick a service, date, and time in just a few clicks.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔒</div>
          <h3>Secure & Private</h3>
          <p>Your data is protected with encrypted authentication.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Real-Time Status</h3>
          <p>Track whether your booking is pending or confirmed instantly.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;