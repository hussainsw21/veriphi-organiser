const dummyEvents = [
  {
    name: "Music Fest",
    venue: "Phoenix Arena",
    date: "2025-08-12",
    time: "18:00"
  },
  {
    name: "Art Expo",
    venue: "Cultural Club",
    date: "2025-09-05",
    time: "14:00"
  }
];

const EventsPage = () => {
  return (
    <div className="container">
      <h1>Your Registered Events</h1>
      {dummyEvents.map((event, index) => (
        <div className="card" key={index}>
          <h2>{event.name}</h2>
          <p><strong>Venue:</strong> {event.venue}</p>
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Time:</strong> {event.time}</p>
        </div>
      ))}
    </div>
  );
};

export default EventsPage;
