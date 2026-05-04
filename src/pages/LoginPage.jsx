import React, { useState } from "react";
const backandUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${backandUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // for cookies
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem("userInfo", JSON.stringify(data));
        alert(`Welcome back, ${data.firstName}!`);
        window.location.href = "/profile";
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (err) {
      alert("Server unreachable: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold text-center mb-4 text-gray-900 dark:text-gray-100">
        User Login
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-2 border border-gray-300 dark:border-gray-700 bg-transparent rounded"
          required
        />
        <input
          id="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
          className="w-full p-2 border border-gray-300 dark:border-gray-700 bg-transparent rounded"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded font-medium"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="text-center mt-4 text-sm">
        <a href="/forgot-password" className="text-blue-400 hover:underline">
          Forgot your password?
        </a>
      </p>
    </div>
  );
};

export default LoginPage;
