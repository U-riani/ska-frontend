import React, { useEffect, useState } from "react";
const backandUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ticketLoading, setTicketLoading] = useState(true);
  const [qrPreview, setQrPreview] = useState(null); // 👈 for enlarged QR modal

  // Safely get token
  const getToken = () => {
    try {
      const stored = localStorage.getItem("userInfo");
      if (!stored) return null;
      const parsed = JSON.parse(stored);
      return parsed.token || null;
    } catch {
      return null;
    }
  };

  // Fetch profile
  const fetchProfile = async () => {
    const token = getToken();
    if (!token) {
      alert("Session expired. Please log in again.");
      window.location.href = "/login";
      return;
    }

    try {
      const res = await fetch(`${backandUrl}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok) setUser(data);
      else {
        alert(data.message || "Failed to load profile");
        localStorage.removeItem("userInfo");
        window.location.href = "/login";
      }
    } catch (err) {
      alert("Server error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user's tickets
  const fetchTickets = async () => {
    const token = getToken();
    if (!token) return;

    try {
      const res = await fetch(`${backandUrl}/tickets/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setTickets(data.tickets || []);
      else console.warn(data.message || "Failed to load tickets");
    } catch (err) {
      console.error("Ticket load error:", err);
    } finally {
      setTicketLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchTickets();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading profile...</p>;

  if (!user)
    return (
      <p className="text-center mt-10 text-red-500">
        Profile not found. Please re-login.
      </p>
    );

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "text-green-600";
      case "blocked":
        return "text-yellow-600";
      case "rejected":
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <img
            src={user.imageUrl || "/images/default-avatar.png"}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border shadow"
          />

          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Email:</strong> {user.email}
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              <strong>Status:</strong>{" "}
              <span
                className={`capitalize font-semibold ${getStatusColor(user.status)}`}
              >
                {user.status}
              </span>
            </p>

            <div className="mt-3 space-x-4">
              {user.facebookUrl && (
                <a
                  href={user.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 underline"
                >
                  Facebook
                </a>
              )}
              {user.instagramUrl && (
                <a
                  href={user.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-pink-500 underline"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* My Tickets */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold dark:text-white mb-4">
          My Tickets
        </h2>

        {ticketLoading ? (
          <p className="text-gray-500">Loading tickets...</p>
        ) : tickets.length === 0 ? (
          <p className="text-gray-500">You haven’t purchased any tickets yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tickets.map((t) => (
              <div
                key={t._id}
                className="border dark:border-gray-700 rounded-lg overflow-hidden shadow-sm bg-gray-50 dark:bg-gray-900"
              >
                <img
                  src={t.event.bannerUrl}
                  alt={t.event.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-4 space-y-2">
                  <h3 className="text-lg font-semibold dark:text-white">
                    {t.event.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    📅 {new Date(t.event.date).toLocaleDateString()} | 📍{" "}
                    {t.event.location}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Purchased: {new Date(t.purchaseDate).toLocaleDateString()}
                  </p>
                  <div className="flex justify-center">
                    <img
                      src={t.qrCodeUrl}
                      alt="QR Code"
                      className="w-32 h-32 mt-3 border bg-white p-2 rounded cursor-pointer hover:scale-105 transition-transform"
                      onClick={() => setQrPreview(t.qrCodeUrl)} // 👈 open modal
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* QR Preview Modal */}
      {qrPreview && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
          onClick={() => setQrPreview(null)}
        >
          <img
            src={qrPreview}
            alt="QR Enlarged"
            className="w-80 h-80 sm:w-96 sm:h-96 border-4 border-white rounded-lg shadow-lg"
          />
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
