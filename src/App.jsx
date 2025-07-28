import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import EventsPage from './components/CheckRegisteredEvents';
import RegisterEventPage from './components/RegisterEvents';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/register" element={<RegisterEventPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
