import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
const backandUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const EventDetailsPage = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(`${backandUrl}/events/${id}`);
        const data = await res.json();
        if (res.ok) setEvent(data.event);
        else alert(data.message || "Event not found");
      } catch (err) {
        alert("Error loading event: " + err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleBuyTicket = async () => {
    if (!user) return navigate("/login");

    if (user.status !== "approved") {
      alert("Your account must be approved before you can buy tickets.");
      return;
    }

    try {
      setBuying(true);
      const res = await fetch(`${backandUrl}/tickets/buy`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          eventId: event._id,
          paymentMethod: "unipay", // ✅ added
        }),
      });

      const data = await res.json();

      if (res.ok && data.paymentUrl) {
        setBuying(false);
        window.location.replace(data.paymentUrl); // replaces history to prevent back navigation      } else if (res.ok) {
        alert("🎟 Ticket purchased successfully!");
        setTimeout(() => navigate("/profile"), 5000);
      } else {
        alert(data.message || "Purchase failed");
      }
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setBuying(false);
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading event...</p>;

  if (!event)
    return <p className="text-center mt-10 text-gray-500">Event not found.</p>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <img
        src={event.bannerUrl}
        alt={event.title}
        className="w-full h-64 md:h-96 object-cover rounded-lg shadow"
      />

      <div className="mt-6 space-y-3">
  <h1 className="text-3xl font-bold dark:text-white">{event.title}</h1>
  <p className="text-gray-600 dark:text-gray-400">
    📅 {new Date(event.date).toLocaleDateString()} | 📍{" "}
    {event.location || "TBA"}
  </p>

  <p className="text-xl font-semibold text-blue-600">💰 {event.price} ₾</p>

  <p className="text-gray-700 dark:text-gray-300 mt-4 leading-relaxed">
    {event.description}
  </p>

  {/* ✅ Replace your old Buy Ticket block with this */}
  {user && user.status === "approved" && (
    <>
      <button
        onClick={handleBuyTicket}
        disabled={buying}
        className={`mt-6 px-6 py-2 rounded text-white font-semibold ${
          buying
            ? "bg-blue-400 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {buying ? "Processing..." : "Buy Ticket"}
      </button>

      {/* 🔹 Loading message below button */}
      {buying && (
        <p className="mt-2 text-gray-500">Redirecting to payment...</p>
      )}
    </>
  )}

  {/* If user logged in but not approved */}
  {user && user.status !== "approved" && (
    <p className="mt-4 text-yellow-600 font-medium">
      ⚠️ Your account must be approved to buy tickets.
    </p>
  )}

  {/* If not logged in */}
  {!user && (
    <button
      onClick={() => {
        localStorage.removeItem("userInfo");
        navigate("/login", { replace: true });
      }}
      className="mt-6 bg-gray-600 hover:bg-gray-700 text-white font-semibold px-5 py-2 rounded"
    >
      Login to Buy Ticket
    </button>
  )}
</div>

    </div>
  );
};

export default EventDetailsPage;
