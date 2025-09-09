// UserDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import { FaLock, FaLockOpen } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const UserDashboard = () => {
  const [isLocked, setIsLocked] = useState(false);
  const [alerts1, setAlerts1] = useState(["system initialized..!"]);
  const [logs, setLogs] = useState([]);
  const currentUser = "User";
  const navigate = useNavigate();

  const addLog = (action) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [{ user: currentUser, action, time }, ...prev]);
  };

  const handleLock = () => {
    setIsLocked(true);
    addLog("locked the door");
  };

  const handleUnlock = () => {
    setIsLocked(false);
    addLog("unlocked the door");
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      toast.success("Logged out successfully!");
      setTimeout(() => navigate("/login"), 1500);
    }
  };

  // Token expiration check (optional)
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (!token || role !== "user") {
      navigate("/login");
    }
  }, [navigate]);

  const batteryData = {
    labels: ["10 AM", "12 PM", "2 PM", "4 PM", "6 PM"],
    datasets: [
      {
        label: "Battery %",
        data: [95, 90, 88, 85, 80],
        borderColor: "#ff0000",
        backgroundColor: "rgba(255, 0, 0, 0.2)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const accessHistoryData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Access Attempts",
        data: [2, 3, 1, 4, 2, 1, 3],
        backgroundColor: "#22c55e",
      },
    ],
  };

  const loginPieData = {
    labels: ["Success", "Failed"],
    datasets: [
      {
        label: "Login Attempts",
        data: [15, 5],
        backgroundColor: ["#10b981", "#ef4444"],
      },
    ],
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 relative">
      <ToastContainer position="top-right" autoClose={1500} />

      {/* Lock Controls & Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg p-4 shadow">
          <h3 className="font-semibold text-lg mb-4">🔐 Lock Controls</h3>
          <div className="flex gap-4">
            <button
              onClick={handleLock}
              disabled={isLocked}
              className={`px-4 py-2 rounded flex items-center gap-2 ${
                isLocked
                  ? "bg-red-300 text-white cursor-not-allowed"
                  : "bg-red-500 text-white hover:bg-red-600"
              }`}
            >
              <FaLock /> Lock
            </button>
            <button
              onClick={handleUnlock}
              disabled={!isLocked}
              className={`px-4 py-2 rounded flex items-center gap-2 ${
                !isLocked
                  ? "bg-green-300 text-white cursor-not-allowed"
                  : "bg-green-500 text-white hover:bg-green-600"
              }`}
            >
              <FaLockOpen /> Unlock
            </button>
          </div>
          <p className="mt-4 text-sm font-semibold">
            Current Status:{" "}
            <span className={isLocked ? "text-red-500" : "text-green-500"}>
              {isLocked ? "Locked" : "Unlocked"}
            </span>
          </p>

          <div className="mt-4">
            <h4 className="font-semibold text-base mb-2">🧾 Recent Logs</h4>
            <div className="max-h-40 overflow-y-auto border rounded p-2 bg-gray-50 text-sm space-y-1">
              {logs.length > 0 ? (
                logs.map((log, index) => (
                  <div key={index} className="border-b py-1">
                    <strong>{log.user}</strong> {log.action} at {log.time}
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No logs available</p>
              )}
            </div>
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-semibold mb-2">⚠️ Alerts</h3>
          <ul className="list-disc list-inside space-y-1 max-h-60 overflow-y-auto">
            {alerts1.map((alert1, i) => (
              <li
                key={i}
                className={alert1.includes("❌") ? "text-red-500" : ""}
              >
                {alert1}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-semibold mb-2">🔋 Battery Level</h3>
          <Line data={batteryData} />
        </div>

        <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold mb-2">📈 Login History</h3>
          <div className="w-40 h-40">
            <Pie data={loginPieData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="text-lg font-semibold mb-2">📊 Lock/Unlock Activity</h3>
          <Bar data={accessHistoryData} />
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
