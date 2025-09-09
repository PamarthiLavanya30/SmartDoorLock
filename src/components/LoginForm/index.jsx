import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../auth";
import toast, { Toaster } from "react-hot-toast";

const LoginForm = () => {
  const [role, setRole] = useState("admin");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [suspendedUntil, setSuspendedUntil] = useState(null);
  const [cooldownRemaining, setCooldownRemaining] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const lockTime = localStorage.getItem("lockTime");
    if (lockTime) {
      const now = new Date().getTime();
      const lockTimestamp = parseInt(lockTime, 10);
      if (now < lockTimestamp) {
        setSuspendedUntil(lockTimestamp);
        updateCooldown(lockTimestamp);
      } else {
        localStorage.removeItem("lockTime");
        localStorage.removeItem("loginAttempts");
      }
    }
  }, []);

  const updateCooldown = (lockTimestamp) => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const remaining = Math.max(0, lockTimestamp - now);
      setCooldownRemaining(Math.ceil(remaining / 1000));
      if (remaining <= 0) {
        clearInterval(interval);
        setSuspendedUntil(null);
        setCooldownRemaining(null);
        localStorage.removeItem("lockTime");
        localStorage.removeItem("loginAttempts");
      }
    }, 1000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const lockTime = localStorage.getItem("lockTime");
    const now = new Date().getTime();

    if (lockTime && now < parseInt(lockTime, 10)) {
      toast.error("Account temporarily locked. Try again later.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      await login(username, password, role);
      setIsLoading(false);
      localStorage.removeItem("loginAttempts");

      setTimeout(() => {
        const storedRole = localStorage.getItem("role");
        if (storedRole === "admin") {
          navigate("/admin/dashboard");
        } else if (storedRole === "user") {
          navigate("/user/dashboard");
        } else {
          navigate("/login");
        }
      }, 100);
    } catch (err) {
      setIsLoading(false);
      const attempts = parseInt(localStorage.getItem("loginAttempts") || "0", 10) + 1;

      if (attempts >= 3) {
        const lockUntil = now + 1 * 60 * 1000; // 5 minutes
        localStorage.setItem("lockTime", lockUntil.toString());
        setSuspendedUntil(lockUntil);
        updateCooldown(lockUntil);
        toast.error("Too many attempts. Try again in 5 minutes.");
      } else {
        localStorage.setItem("loginAttempts", attempts.toString());
        setError(`Invalid credentials. Attempt ${attempts} of 3.`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center p-4 relative">
      <Toaster position="top-center" />
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">

        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Smart Lock</h1>
          <p className="text-gray-500 mt-1">Secure Access Control System</p>
        </div>

        {/* Lockout Notice */}
        {suspendedUntil && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 text-yellow-600 rounded-lg text-center">
            Too many login attempts. Please try again in {cooldownRemaining} seconds.
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg flex items-center">
            <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Role Selector */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-black-700">Access Level</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
            >
              <option value="admin">Administrator</option>
              <option value="user">Standard User</option>
            </select>
          </div>

          {/* Username */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-orange-500"
              placeholder="Enter your username"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-orange-500"
              placeholder="Enter your password"
              required
            />
            <div className="text-right mt-1">
              <Link
                to="/ForgotPassword"
                className="text-sm text-orange-600 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading || suspendedUntil}
            className={`w-full py-3 px-4 rounded-lg text-white bg-orange-500 hover:bg-orange-600 transition ${
              isLoading || suspendedUntil ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {isLoading ? "Authenticating..." : "Login"}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            Having trouble?{" "}
            <Link to="/support" className="font-medium text-orange-600 hover:text-orange-500">
              Contact support
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
