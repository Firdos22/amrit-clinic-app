import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import flower from "../assets/flower.png";

export default function LoginPage() {
  const navigate = useNavigate(); // fixed
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000";

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || data.message || "Login failed");
        setLoading(false);
        return;
      }

      const { token, refreshToken, user } = data;
      if (!token || !refreshToken) {
        setError("No tokens received from server");
        setLoading(false);
        return;
      }

      // Store both tokens and user data
      localStorage.setItem("amrit_token", token);
      localStorage.setItem("amrit_refresh_token", refreshToken); // store refresh token
      localStorage.setItem("amrit_user", JSON.stringify(user || {}));

      window.AMRT = window.AMRT || {};
      window.AMRT.token = token;

      navigate("/dashboard");
    } catch (err) {
      console.error("Login error", err);
      setError("Network error — try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* LEFT: illustration */}
        <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-teal-50 to-indigo-50 p-8">
          <div className="w-full max-w-md">
            <img src={flower} alt="doctor" className="w-full " />
            <h2 className="mt-4 text-2xl font-semibold text-gray-700">
              Hello!
            </h2>
            <p className="text-gray-500 mt-2">
              Please enter your details to continue
            </p>
          </div>
        </div>

        {/* RIGHT: form */}
        <div className="p-8">
          <div className="max-w-md mx-auto">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">
                  AMRIT CLINIC
                </h3>
                <p className="text-sm text-gray-500">Sign in to your account</p>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
                {error}
              </div>
            )}

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600">
                  Username or E-mail
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="doctor@example.com"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-gray-600">
                  <input type="checkbox" className="mr-2" /> Remember me
                </label>
                <a className="text-indigo-600 hover:underline" href="#">
                  Forgot?
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium disabled:opacity-60"
              >
                {loading ? "Signing in..." : "Log in"}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Do Not Have Account?{" "}
              <a className="text-indigo-600 hover:underline" href="#">
                Sign Up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
