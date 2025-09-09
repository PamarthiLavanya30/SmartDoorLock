import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { logout } from "./auth";


const Layout = ({ children }) => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "user";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const capitalizedRole = role.charAt(0).toUpperCase() + role.slice(1);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-100 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white p-4 flex items-center justify-between shadow-lg animate-fadeIn">
        <div className="w-24" />

        <div className="flex-grow flex justify-center">
          <center>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-wide text-white drop-shadow-sm transition-transform duration-300 hover:scale-105">
              {capitalizedRole} Dashboard
            </h1>
          </center>
        </div>

        <div className="w-60 flex justify-end space-x-3">
          <Link
            to="/support"
            state={{ from: "dashboard" }}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold px-4 py-2 rounded-lg hover:from-yellow-500 hover:to-orange-600 shadow-md transition duration-300"
          >
            Need Support?
          </Link>
          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold px-3 py-2 rounded-lg hover:from-red-600 hover:to-red-700 shadow-md transition duration-300"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-4 bg-gray-100 animate-fadeIn">{children}</div>
      
    </div>
  );
};

export default Layout;
