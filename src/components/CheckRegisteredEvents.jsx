import React, { useEffect, useState } from "react";
import axios from "axios";
import ScheduleEventModal from "./ScheduleEventModal";
import ViewScheduleModal from "./ViewScheduleModal"; {/* NEW */}
import { getOrganiser } from "../auth/authStorage";
import { venues } from "../data/venueData";

const API_BASE = "https://veriphi-backend.onrender.com/event";
const SCHEDULE_API_BASE = "https://veriphi-backend.onrender.com/eventSchedule";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [viewingEvent, setViewingEvent] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      console.log("Fetching events for organiser...");
      try {
        const organiser = getOrganiser();
        console.log("Logged in organiser:", organiser);
        if (!organiser) return;

        const res = await axios.get(`${API_BASE}/list`);
        console.log("All events fetched:", res.data);

        const myEvents = res.data.filter(ev => ev.organiser?.email === organiser.email);
        console.log("Events filtered for organiser:", myEvents);

        const eventsWithSchedule = await Promise.all(myEvents.map(async (ev) => {
          const scheduleRes = await axios.get(`${SCHEDULE_API_BASE}/getByEvent?eventId=${ev.eventId}`);
          if (scheduleRes.data.length > 0) {
            const s = scheduleRes.data[0];
            return {
              ...ev,
              ...s,
              scheduled: true,
              venueName: venues.find(v => v.id === s.venue?.id)?.name || "Unknown"
            };
          }
          return { ...ev, scheduled: false };
        }));

        console.log("Events with schedule info:", eventsWithSchedule);
        setEvents(eventsWithSchedule);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };

    fetchEvents();
  }, []);

  // Schedule or edit schedule
  const onSchedule = async (payload) => {
    try {
      console.log("Saving schedule:", payload);
      await axios.post(`${SCHEDULE_API_BASE}/add`, payload);

      setEvents(prev => prev.map(ev =>
        ev.eventId === payload.event.eventId
          ? {
              ...ev,
              scheduled: true,
              date: payload.date,
              time: payload.startTime,
              saleStart: payload.saleStart,
              crowd: payload.crowd,
              price: payload.price,
              venueId: payload.venue.id,
              venueName: venues.find(v => v.id === payload.venue.id)?.name || "Unknown",
              state: payload.state,
              city: payload.city
            }
          : ev
      ));

      console.log("Schedule saved, closing modal and updating frontend");
      setSelectedEvent(null); // Close modal after saving
    } catch (err) {
      console.error("Error scheduling event:", err);
      alert("Error saving schedule. Please try again.");
    }
  };

  return (
    <div className="events-container">
      <h1 className="checkHead">Registered Events</h1>

      <div className="events-grid">
        {events.map((ev) => (
          <div key={ev.eventId} className="event-card">
            <h2>{ev.name}</h2>
            <p><strong>Description:</strong> {ev.description}</p>
            <p><strong>Artist:</strong> {ev.artist}</p>
            <p><strong>Category:</strong> {ev.category}</p>
            <p><strong>Status:</strong> {ev.approved ? "approved" : "pending"}</p>

            {/* Schedule button if not scheduled yet */}
            {ev.approved && !ev.scheduled && (
              <button onClick={() => setSelectedEvent(ev)}>Schedule Event</button>
            )}

            {/* Show scheduled info */}
            {ev.scheduled && (
              <>
                <p><strong>Scheduled on:</strong> {ev.date} at {ev.time}</p>
                <p><strong>Venue:</strong> {ev.venueName || "Unknown"}</p>
                <button onClick={() => setSelectedEvent(ev)}>Edit Schedule</button>
                <button onClick={() => setViewingEvent(ev)}>View Schedule</button> {/* NEW */}
              </>
            )}
          </div>
        ))}

        {/* Popup modal */}
        {selectedEvent && (
          <div
            className="modal-overlay"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="modal-wrapper"
              onClick={(e) => e.stopPropagation()}
            >
              <ScheduleEventModal
                event={selectedEvent}
                onClose={() => setSelectedEvent(null)}
                onSave={onSchedule}
              />
            </div>
          </div>
        )}

        {/* View Schedule Modal NEW */}
        {viewingEvent && (
          <div
            className="modal-overlay"
            onClick={() => setViewingEvent(null)}
          >
            <div
              className="modal-wrapper"
              onClick={(e) => e.stopPropagation()}
            >
              <ViewScheduleModal
                event={viewingEvent}
                onClose={() => setViewingEvent(null)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;
