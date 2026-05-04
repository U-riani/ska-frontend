import React, { useEffect, useState } from "react";
import EventCard from "../components/EventCard";
const backandUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${backandUrl}/events`);
        const data = await res.json();
        if (res.ok) setEvents(data.events || []);
        else alert(data.message || "Failed to load events");
      } catch (err) {
        alert("Error loading events: " + err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading events...</p>;

  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.date) >= now);
  const past = events.filter((e) => new Date(e.date) < now);

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-10 dark:text-white">
        Events
      </h1>

      {/* Upcoming Events */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 dark:text-white">
          Upcoming Events
        </h2>
        {upcoming.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {upcoming.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-400">No upcoming events.</p>
        )}
      </section>

      {/* Past Events */}
      <section>
        <h2 className="text-2xl font-semibold mb-6 dark:text-white">
          Past Events
        </h2>
        {past.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {past.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-400">No past events.</p>
        )}
      </section>
    </div>
  );
};

export default EventsPage;
