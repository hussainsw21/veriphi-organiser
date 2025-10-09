// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import CheckRegisteredEvents from "./components/CheckRegisteredEvents";
import RegisterEventPage from "./components/RegisterEvents"; // corrected name
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./App.css";

function App() {
  // 🔹 Centralized events state (shared across Register + Check pages)
  const [events, setEvents] = useState([]);

  // Register new event
  const handleRegister = (newEvent) => {
    setEvents([...events, newEvent]);
  };

  // Schedule or edit event
  const handleSchedule = (updatedEvent) => {
    setEvents(
      events.map((ev) =>
        ev.eventName === updatedEvent.eventName ? updatedEvent : ev
      )
    );
  };

  // (Optional) Simulate admin approval
  const handleApprove = (eventName) => {
    setEvents(
      events.map((ev) =>
        ev.eventName === eventName ? { ...ev, status: "approved" } : ev
      )
    );
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/signup" element={<Signup />} />

        {/* Pass state + handlers down */}
        <Route
          path="/register-event"
          element={<RegisterEventPage onRegister={handleRegister} />}
        />
        <Route
          path="/check-registered-events"
          element={
            <CheckRegisteredEvents
              events={events}
              onSchedule={handleSchedule}
              onApprove={handleApprove} // optional admin simulation
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
