import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect user back after login
  const from = location.state?.from?.pathname || "/";

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const success = login(form.email, form.password);

    if (success) {
      navigate(from);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-white to-purple-100 px-4">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/80 backdrop-blur-lg border border-gray-200 rounded-2xl shadow-xl p-6 sm:p-8 space-y-6"
      >

        {/* Title */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Welcome Back 👋
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Login to your admin account
          </p>
        </div>

        {/* Email Input */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            required
          />
        </div>

        {/* Password Input */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
            required
          />
        </div>

        {/* Forgot Password */}
        <div className="text-right">
          <span
            onClick={() => navigate("/forgot-password")}
            className="text-sm text-blue-600 cursor-pointer hover:underline"
          >
            Reset password?
          </span>
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:opacity-90 text-white py-3 rounded-xl font-semibold text-lg transition"
        >
          Login
        </button>

        {/* Signup Link */}
        <p className="text-center text-sm text-gray-600">
          No account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-blue-600 font-medium cursor-pointer hover:underline"
          >
            Signup
          </span>
        </p>

      </form>
    </div>
  );
};

export default Login;