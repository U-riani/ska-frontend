import React from "react";
import { Link } from "react-router-dom";

const EventCard = ({ event }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition overflow-hidden">
    <img
       src={event.bannerUrl || "/images/default-banner.jpg"}
      alt={event.title}
      className="w-full h-48 object-cover"
    />
    <div className="p-4">
      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
        {event.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 mt-1">
        {new Date(event.date).toLocaleDateString()}
      </p>
      <Link
        to={`/events/${event._id}`}
        className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        {event.lang === "ge" ? "მეტის ნახვა" : "See more"}
      </Link>
    </div>
  </div>
);

export default EventCard;
