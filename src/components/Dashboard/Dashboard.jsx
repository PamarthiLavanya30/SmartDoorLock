import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Common/Navbar";
import { FaUsers, FaKey } from "react-icons/fa";
import { MdSecurity } from "react-icons/md";
import { IoMdPeople } from "react-icons/io";
import { users, roles, permissions } from "../Api/MockDatas";
import { Line, Pie, Bar } from "react-chartjs-2";
import Confetti from "react-confetti";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalRoles, setTotalRoles] = useState(0);
  const [totalPermissions, setTotalPermissions] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [alerts, setAlerts] = useState(["System initialized."]);
  const [logs, setLogs] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const currentUser = "Admin";

  useEffect(() => {
    setTotalUsers(users.length);
    setTotalRoles(roles.length);
    setTotalPermissions(permissions.length);
  }, []);

  const addAlert = (message) => {
    setAlerts((prev) => [message, ...prev]);
  };

  const addLog = (action) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [{ user: currentUser, action, time }, ...prev]);
  };

  const handleLock = () => {
    const time = new Date().toLocaleTimeString();
    setIsLocked(true);
    addLog("locked the door");
  };

  const handleUnlock = () => {
    const time = new Date().toLocaleTimeString();
    setIsLocked(false);
    addLog("unlocked the door");
    //addAlert(`Unauthorized access check needed at ${time}`);
    //toast.success("Door Unlocked Successfully!");
    //setShowConfetti(true);
    //setTimeout(() => setShowConfetti(false), 3000);
  };

  const batteryData = {
    labels: ["10 AM", "12 PM", "2 PM", "4 PM", "6 PM"],
    datasets: [
      {
        label: "Battery %",
        data: [95, 90, 88, 84, 80],
        fill: false,
        backgroundColor: "#f87171",
        borderColor: "#ef4444",
      },
    ],
  };
  const batteryOptions = {
    maintainAspectRatio: true,
  };

  const pieData = {
    labels: ["Manual", "Bluetooth", "App"],
    datasets: [
      {
        data: [30, 50, 20],
        backgroundColor: ["#3b82f6", "#f59e0b", "#a855f7"],
        hoverOffset: 4,
      },
    ],
  };

  const barData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Access Count",
        
        data: [2, 3, 1, 4, 2, 1, 3],
        backgroundColor: "#22c55e",
      },
    ],
  };

  return (
    <div className="p-4 sm:p-6 md:p-8">
      {showConfetti && <Confetti />}
      <ToastContainer />
      <Navbar />

      <div className="bg-[#e7e7f0] rounded-lg shadow-md mt-6 p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Overall Data</h2>
        <div className="grid gap-6 mb-8 md:grid-cols-2 xl:grid-cols-4">
          <Link to="/users" className="flex items-center p-4 border rounded-lg shadow hover:bg-orange-200 transition-all">
            <div className="p-3 mr-4 bg-orange-100 text-orange-500 rounded-full">
              <FaUsers className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Total Users</p>
              <p className="text-xl">{totalUsers}</p>
            </div>
          </Link>

          <Link to="/roles" className="flex items-center p-4 border rounded-lg shadow hover:bg-green-200 transition-all">
            <div className="p-3 mr-4 bg-green-100 text-green-500 rounded-full">
              <MdSecurity className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Roles</p>
              <p className="text-xl">{totalRoles}</p>
            </div>
          </Link>

          <Link to="/permissions" className="flex items-center p-4 border rounded-lg shadow hover:bg-teal-200 transition-all">
            <div className="p-3 mr-4 bg-teal-100 text-teal-500 rounded-full">
              <FaKey className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Permissions</p>
              <p className="text-xl">{totalPermissions}</p>
            </div>
          </Link>

          <Link to="/users" className="flex items-center p-4 border rounded-lg shadow hover:bg-blue-200 transition-all">
            <div className="p-3 mr-4 bg-blue-100 text-blue-500 rounded-full">
              <IoMdPeople className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold">Active Users</p>
              <p className="text-xl">{users.filter((u) => u.status === "Active").length}</p>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 p-6">
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="font-semibold text-lg mb-2">🔋 Battery Level</h3>
            <Line data={batteryData} options={batteryOptions} />
          </div>

          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="font-semibold text-lg mb-2">📊 Access Type Distribution</h3>
            <Pie data={pieData} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4 shadow space-y-4">
            <h3 className="font-semibold text-lg mb-2">🔐 Lock Controls</h3>
            <div className="flex gap-4">
              <button
                onClick={handleLock}
                disabled={isLocked}
                className={`px-6 py-2 text-white font-semibold rounded-lg transition duration-300 ease-in-out transform ${
                  isLocked
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-red-500 to-red-700 hover:scale-105 shadow-lg"
                }`}
              >
                🔒 Lock
              </button>

              <button
                onClick={handleUnlock} 
                
                disabled={!isLocked}
                className={`px-6 py-2 text-white font-semibold rounded-lg transition duration-300 ease-in-out transform ${
                  !isLocked
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-green-500 to-green-700 hover:scale-105 shadow-lg"
                }`}
              >
                🔓 Unlock
              </button>
            </div>
            <div>
              <span className="font-semibold">Current Status: </span>
              <span
                className={`inline-block px-3 py-1 rounded-full text-white text-sm font-bold transition duration-300 ${
                  isLocked ? "bg-red-500 animate-pulse" : "bg-green-500"
                }`}
              >
                {isLocked ? "Locked 🔒" : "Unlocked 🔓"}
              </span>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold text-base mb-2">🧾 Recent Logs</h4>
              <div className="h-40 overflow-y-auto border-l-4 border-blue-300 rounded p-2 bg-blue-50 text-sm space-y-1 shadow-inner">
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

          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="font-semibold text-lg mb-2">📈 Access History</h3>
            <Bar data={barData} />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 mt-6 shadow">
          <h3 className="font-semibold text-lg mb-2">⚠️ Alerts</h3>
          <ul className="list-disc pl-5 space-y-1 text-sm bg-yellow-50 p-3 rounded border-l-4 border-yellow-400">
            {alerts.map((alert, idx) => (
              <li key={idx} className={alert.includes("Unauthorized") ? "text-red-500" : ""}>
                {alert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
