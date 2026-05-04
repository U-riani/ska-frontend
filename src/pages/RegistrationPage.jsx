import React, { useState } from "react";
const backandUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    idNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
    facebookUrl: "",
    instagramUrl: "",
    file: null,
  });

  const [selectedCode, setSelectedCode] = useState("+995");
  const [preview, setPreview] = useState(null);

  const handleChange = (e) => {
    const { id, value, files } = e.target;

    if (files && files[0]) {
      const file = files[0];
      setFormData((prev) => ({ ...prev, [id]: file }));
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);
    } else {
      setFormData((prev) => ({ ...prev, [id]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullPhone = `${selectedCode} ${formData.phone}`;

    // Client-side password check
    if (formData.password !== formData.confirmPassword) {
      alert("❌ Passwords do not match!");
      return;
    }

    try {
      const form = new FormData();
      form.append("firstName", formData.firstName);
      form.append("lastName", formData.lastName);
      form.append("email", formData.email);
      form.append("password", formData.password);
      form.append("phone", fullPhone);
      form.append("idNumber", formData.idNumber);
      form.append("facebookUrl", formData.facebookUrl || "");
      form.append("instagramUrl", formData.instagramUrl || "");
      if (formData.file) form.append("file", formData.file);

      const response = await fetch(`${backandUrl}/users`, {
        method: "POST",
        body: form,
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Registered successfully!");
        console.log("User saved:", data);
      } else {
        alert(`❌ Error: ${data.message || "Something went wrong"}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("❌ Server not reachable.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mt-1 md:mt-5 lg:mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
        Registration Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="block mb-2 text-sm font-medium">
              First Name
            </label>
            <input
              type="text"
              id="firstName"
              value={formData.firstName}
              onChange={handleChange}
              required
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block mb-2 text-sm font-medium">
              Last Name
            </label>
            <input
              type="text"
              id="lastName"
              value={formData.lastName}
              onChange={handleChange}
              required
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block mb-2 text-sm font-medium">
              Phone Number
            </label>
            <div className="flex gap-2">
              <select
                value={selectedCode}
                onChange={(e) => setSelectedCode(e.target.value)}
                className="bg-gray-50 border border-gray-300 rounded-lg p-2.5 w-32 text-xs"
              >
                <option value="+995">Georgia (+995)</option>
                <option value="+1">USA (+1)</option>
                <option value="+44">UK (+44)</option>
                <option value="+49">Germany (+49)</option>
              </select>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full flex-1 bg-gray-50 border border-gray-300 rounded-lg p-2.5"
              />
            </div>
          </div>

          <div>
            <label htmlFor="idNumber" className="block mb-2 text-sm font-medium">
              ID Number
            </label>
            <input
              type="text"
              id="idNumber"
              value={formData.idNumber}
              onChange={handleChange}
              required
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>
        </div>

        {/* Email + Passwords */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              required
              minLength="6"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block mb-2 text-sm font-medium"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              minLength="6"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>
        </div>

        {/* Social media + image */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="facebookUrl" className="block mb-2 text-sm font-medium">
              Facebook Profile URL
            </label>
            <input
              type="url"
              id="facebookUrl"
              value={formData.facebookUrl}
              onChange={handleChange}
              placeholder="https://facebook.com/yourprofile"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div>
            <label htmlFor="instagramUrl" className="block mb-2 text-sm font-medium">
              Instagram Profile URL
            </label>
            <input
              type="url"
              id="instagramUrl"
              value={formData.instagramUrl}
              onChange={handleChange}
              placeholder="https://instagram.com/yourprofile"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
          </div>

          <div>
            <label htmlFor="file" className="block mb-2 text-sm font-medium">
              Profile Image
            </label>
            <input
              id="file"
              type="file"
              accept="image/*"
              onChange={handleChange}
              required
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5"
            />
            {preview && (
              <div className="mt-3">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-40 h-40 rounded-lg object-cover"
                />
              </div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full md:w-auto px-6 py-2.5 text-white bg-blue-700 hover:bg-blue-800 rounded-lg"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default RegistrationPage;
