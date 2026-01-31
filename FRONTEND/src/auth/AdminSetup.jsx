

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { setupAdminAPI } from "../api/auth.api";

const AdminSetup = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSetup = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setMessage("All fields are required");
      return;
    }

    try {
      setLoading(true);
      await setupAdminAPI({ username, password });
      setMessage("Admin created successfully. Redirecting...");
      setTimeout(() => navigate("/login", { replace: true }), 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || "Setup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
  // <div className="relative h-screen bg-gradient-to-br from-[#faf5f5] to-white font-body">
  <div className="relative min-h-screen bg-gradient-to-br from-[#faf5f5] to-white font-body">


    {/* LOGO – TOP LEFT */}
    <header className="absolute top-0 left-0 px-6 py-5">
     <h1 className="text-xl sm:text-2xl md:text-3xl font-heading font-extrabold text-maroon tracking-wide">
 PROMPT VAULT
</h1>

    </header>

    {/* PERFECT CENTER */}
    {/* <div className="h-full flex items-center justify-center px-4"> */}
    <div className="min-h-screen flex items-center justify-center px-4 py-10">

      <div
  className="w-full max-w-md bg-white/90 backdrop-blur
             p-6 sm:p-8 rounded-2xl shadow-lg
             hover:shadow-2xl transition-shadow duration-300"
>
  <h2 className="text-xl sm:text-2xl font-heading font-bold text-maroon text-center mb-1">
    Welcome Admin
  </h2>

  <p className="text-center text-gray-600 mb-5 sm:mb-6 text-sm sm:text-base">
    Create your admin account to get started
  </p>

  <form onSubmit={handleSetup}>
    <div className="mb-4">
      <label className="block text-sm font-medium text-maroon mb-1">
        Username
      </label>
      <input
        className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300
                   focus:border-maroon focus:ring-2 focus:ring-maroon/30"
        placeholder="Enter admin username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
    </div>

    <div className="mb-6">
      <label className="block text-sm font-medium text-maroon mb-1">
        Password
      </label>
      <input
        type="password"
        className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300
                   focus:border-maroon focus:ring-2 focus:ring-maroon/30"
        placeholder="Enter secure password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>

    <button
      type="submit"
      disabled={loading}
      className="w-full py-3 rounded-lg text-white font-semibold
                 bg-gradient-to-r from-maroon to-[#9b0000]
                 hover:shadow-xl transition-all duration-300"
    >
      {loading ? "Creating Admin..." : "Create Admin"}
    </button>
  </form>
</div>

    </div>
  </div>
);

};

export default AdminSetup;
