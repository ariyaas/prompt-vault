

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginAPI } from "../api/auth.api";
import useAuthStore from "../store/authStore";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      const res = await loginAPI({ username, password });

      // 🔑 SAVE AUTH STATE
      login(res.data.token, res.data.user);

      // 🚀 REDIRECT
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#faf5f5] to-white font-body">

      {/* LOGO */}
      <header className="absolute top-0 left-0 px-6 py-5">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-heading font-extrabold text-maroon tracking-tight sm:tracking-wide">
          PROMPT VAULT
        </h1>
      </header>

      {/* CENTER CARD */}
      {/* <div className="h-full flex items-center justify-center px-4"> */}
      <div className="min-h-screen flex items-center justify-center px-4 py-10">

        <div
          className="w-full max-w-md bg-white/90 backdrop-blur
                     p-6 sm:p-8 rounded-2xl shadow-lg
                     hover:shadow-2xl transition-shadow duration-300"
        >
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-maroon text-center mb-1">
            Welcome Back
          </h2>
          <p className="text-center text-gray-600 mb-6 text-sm sm:text-base">
            Login to continue
          </p>

          {error && (
            <p className="text-center text-sm mb-4 text-red-600">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-maroon mb-1">
                Username
              </label>
              <input
                placeholder="Enter your username"
                className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300
                           focus:border-maroon focus:ring-2 focus:ring-maroon/30
                           outline-none transition"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-maroon mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2.5 sm:py-3 rounded-lg border border-gray-300
                           focus:border-maroon focus:ring-2 focus:ring-maroon/30
                           outline-none transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-white font-semibold
                         bg-gradient-to-r from-maroon to-[#9b0000]
                         hover:shadow-xl hover:-translate-y-0.5
                         transition-all duration-300
                         disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};


export default Login;
