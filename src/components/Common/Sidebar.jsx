import React, { useState } from "react";
import { FaUsers, FaKey } from "react-icons/fa";
import { MdSecurity, MdDashboard } from "react-icons/md";
import { CgMenuGridO } from "react-icons/cg";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", icon: <MdDashboard />, path: "/admin/dashboard" },
  { label: "Users", icon: <FaUsers />, path: "/admin/dashboard/users" },
  { label: "Roles", icon: <MdSecurity />, path: "/admin/dashboard/roles" },
];

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="relative">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen bg-[#001F3F] text-white z-40 sm:w-64 w-60 shadow-xl transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0 rounded-tr-3xl rounded-br-3xl`}
      >
        {/* Logo Section */}
        <div className="w-full flex justify-center py-6 mb-6 border-b border-gray-700">
          <Link
            to={"/admin/dashboard"}
            className="text-3xl font-extrabold text-white tracking-wide cursor-pointer"
          >
            SDLS
          </Link>
        </div>

        {/* Navigation Items */}
        <ul className="flex flex-col gap-3 w-full px-4">
          {menuItems.map((menu, index) => (
            <li key={index} className="w-full">
              <Link
                to={menu.path}
                className={`flex items-center gap-4 w-full h-12 px-4 rounded-xl text-white/90 transition-all duration-200 hover:scale-[1.02] hover:bg-blue-600/60 hover:shadow-md ${
                  location.pathname === menu.path ? "bg-blue-600" : ""
                }`}
              >
                <span className="text-2xl transition-transform duration-200 group-hover:rotate-12">
                  {menu.icon}
                </span>
                <span className="flex-1 text-lg font-medium tracking-wide">
                  {menu.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Mobile Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="absolute top-7 left-4 sm:hidden z-50 p-2 rounded-full bg-white shadow-md"
      >
        {isSidebarOpen ? (
          <AiOutlineCloseCircle
            size={24}
            className="p-1 text-gray-900 rounded-full hover:text-red-600 transition duration-200"
          />
        ) : (
          <CgMenuGridO
            size={24}
            className="text-gray-900 rounded-full hover:text-blue-700 transition duration-200"
          />
        )}
      </button>

      {/* Mobile overlay when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 sm:hidden"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
};

export default Sidebar;
