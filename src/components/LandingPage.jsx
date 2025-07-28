import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Veriphi - Organizers</h1>
      <h2>Manage, Publish, and Sell Your Events with Ease</h2>
      <p>
        Welcome to Veriphi, a cutting-edge ticketing and event management platform designed for organizers like you. Seamlessly list your events, track performance, and get tickets live in just minutes.
      </p>
      <div>
        <button className="btn" onClick={() => navigate('/register')}>📝 Register New Event</button>
        <button className="btn" onClick={() => navigate('/events')}>📋 View My Events</button>
      </div>
    </div>
  );
};

export default LandingPage;
