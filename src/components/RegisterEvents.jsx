import { useState } from 'react';
import { states, cities, venues } from '../data/venueData';

const RegisterEventPage = () => {
  const [form, setForm] = useState({
    eventName: '',
    eventDesc: '',
    artist: '',
    state: '',
    city: '',
    venue: '',
    date: '',
    time: '',
    saleStart: '',
    crowd: '',
    price: ''
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h1>Register New Event</h1>
      <form onSubmit={(e) => {
        e.preventDefault();
        alert("Event Registered!\n" + JSON.stringify(form, null, 2));
      }}>
        <label>Event Name</label>
        <input name="eventName" onChange={handleChange} required />

        <label>Event Description</label>
        <textarea name="eventDesc" onChange={handleChange} required />

        <label>Artist (Optional)</label>
        <input name="artist" onChange={handleChange} />

        <label>Select State</label>
        <select name="state" onChange={handleChange} required>
          <option value="">--Select--</option>
          {states.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <label>Select City</label>
        <select name="city" onChange={handleChange} required>
          <option value="">--Select--</option>
          {(cities[form.state] || []).map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <label>Select Venue</label>
        <select name="venue" onChange={handleChange} required>
          <option value="">--Select--</option>
          {venues.map(v => <option key={v} value={v}>{v}</option>)}
        </select>

        <label>Date</label>
        <input type="date" name="date" onChange={handleChange} required />

        <label>Time</label>
        <input type="time" name="time" onChange={handleChange} required />

        <label>Sale Start Date & Time</label>
        <input type="datetime-local" name="saleStart" onChange={handleChange} required />

        <label>Expected Crowd</label>
        <input type="number" name="crowd" onChange={handleChange} required />

        <label>Ticket Price (₹)</label>
        <input type="number" name="price" onChange={handleChange} required />

        <button type="submit" className="btn">Submit</button>
      </form>
    </div>
  );
};

export default RegisterEventPage;
