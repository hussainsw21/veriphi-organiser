import { useEffect, useState } from "react";
import { states, cities, venues } from "../data/venueData";

const ScheduleEventModal = ({ event, onClose, onSave }) => {
  const [schedule, setSchedule] = useState({
    state: "",
    city: "",
    venueId: "",
    date: "",
    time: "",
    saleStart: "",
    crowd: "",
    price: ""
  });

  useEffect(() => {
    console.log("ScheduleEventModal mounted for event:", event);
    if (event.scheduled) {
      console.log("Prefilling schedule for editing:", event);
      setSchedule({
        state: event.state || "",
        city: event.city || "",
        venueId: event.venueId || "",
        date: event.date || "",
        time: event.startTime || "",
        saleStart: event.saleStart || "",
        crowd: event.crowd || "",
        price: event.price || ""
      });
    }
  }, [event]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSchedule(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting schedule:", schedule);

    const payload = {
      event: {eventId: event.eventId},
      venue: {id: Number(schedule.venueId)},
      date: schedule.date,
      startTime: schedule.time,
      saleStart: schedule.saleStart,
      crowd: Number(schedule.crowd),
      price: Number(schedule.price),
      state: schedule.state,
      city: schedule.city
    };

    console.log("Payload sent to backend:", payload);
    await onSave(payload);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Schedule Event - {event.name}</h2>
        <form onSubmit={handleSubmit}>
          <label>State</label>
          <select name="state" value={schedule.state} onChange={handleChange} required>
            <option value="">--Select--</option>
            {states.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>

          <label>City</label>
          <select name="city" value={schedule.city} onChange={handleChange} required>
            <option value="">--Select--</option>
            {(cities[schedule.state] || []).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <label>Venue</label>
          <select name="venueId" value={schedule.venueId} onChange={handleChange} required>
            <option value="">--Select--</option>
            {venues.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
          </select>

          <label>Date</label>
          <input type="date" name="date" value={schedule.date} onChange={handleChange} required />

          <label>Time</label>
          <input type="time" name="time" value={schedule.time} onChange={handleChange} required />

          <label>Sale Start Date & Time</label>
          <input type="datetime-local" name="saleStart" value={schedule.saleStart} onChange={handleChange} required />

          <label>Expected Crowd</label>
          <input type="number" name="crowd" value={schedule.crowd} onChange={handleChange} required />

          <label>Ticket Price (₹)</label>
          <input type="number" name="price" value={schedule.price} onChange={handleChange} required />

          <div className="actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScheduleEventModal;
