// src/pages/Register.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [referral, setReferral] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Load referral code from localStorage if exists
  useEffect(() => {
    const storedReferral = localStorage.getItem("referralCode");
    if (storedReferral) setReferral(storedReferral);
  }, []);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username) {
      setError("Username is required");
      return;
    }

    // Check for duplicate username
    const users = JSON.parse(localStorage.getItem("registeredUsers") || "[]");
    const duplicate = users.find((u) => u.username === username);

    if (duplicate) {
      setError("Username already exists. Choose another one.");
      return;
    }

    // Save user to localStorage
    const newUser = { username, referral };
    users.push(newUser);
    localStorage.setItem("registeredUsers", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    // Optionally clear form
    setUsername("");
    setError("");

    // Navigate to dashboard or next step
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>

        <div className="mb-4">
          <label className="block mb-2 font-semibold">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Enter a unique username"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 font-semibold">Referral Code</label>
          <input
            type="text"
            value={referral}
            onChange={(e) => setReferral(e.target.value)}
            className="w-full p-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Optional referral code"
          />
        </div>

        {error && (
          <div className="mb-4 text-red-400 font-semibold">{error}</div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
