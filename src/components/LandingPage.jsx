import React from "react";
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  let organiser = {};
  try {
    const stored = localStorage.getItem("organiser");
    organiser = stored ? JSON.parse(stored) : {};
  } catch {
    organiser = {};
  }

  const handleRegisterNewEvent = () => {
    navigate("/register-event");
  };

  const handleCheckRegisteredEvents = () => {
    navigate("/check-registered-events");
  };

  return (
    <div className="landing-container">
      <h1>Veriphi - Organizers</h1>
      <h2>Manage, Publish, and Sell Your Events with Ease</h2>
      <p>
        Welcome {organiser?.name ? <b>{organiser.name}</b> : "Organiser"} 👋
        <br />
        Seamlessly list your events, track performance, and get tickets live
        in just minutes.
      </p>
      <div>
        <button className="btn" onClick={() => navigate('/register-event')}>Register New Event</button>
        <button className="btn" onClick={() => navigate('/check-registered-events')}>View My Events</button>
        <button className="btn" onClick={() => { localStorage.removeItem("organiser"); navigate('/'); }}>Logout</button>
      </div>
    </div>
  );
};

export default LandingPage;
