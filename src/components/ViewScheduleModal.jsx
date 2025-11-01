import React from "react";
import { venues } from "../data/venueData";

const ViewScheduleModal = ({ event, onClose }) => {
  const venueName = venues.find(v => v.id === event.venueId)?.name || "Unknown";

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Schedule Details - {event.name}</h2>
        <p><strong>State:</strong> {event.state || "-"}</p>
        <p><strong>City:</strong> {event.city || "-"}</p>
        <p><strong>Venue:</strong> {venueName}</p>
        <p><strong>Date:</strong> {event.date || "-"}</p>
        <p><strong>Time:</strong> {event.time || "-"}</p>
        <p><strong>Sale Start:</strong> {event.saleStart || "-"}</p>
        <p><strong>Expected Crowd:</strong> {event.crowd || "-"}</p>
        <p><strong>Ticket Price:</strong> {event.price || "-"}</p>

        <div className="actions">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default ViewScheduleModal;
