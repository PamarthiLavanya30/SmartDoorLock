import React from "react";
//import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-gradient-to-r from-green-800 via-red-700 to-green-800 rounded-xl w-full text-white h-16 flex items-center justify-center px-3 shadow-lg shadow-black-900/30 border border-red-10 animate-fadeIn">
      <h1 className="text-base tracking-wider sm:text-2xl font-extrabold text-center drop-shadow-md transition-all duration-300 hover:scale-[1.02]">
        SMART DOOR LOCK SYSTEM
      </h1>
    </div>
  );
};

export default Navbar;
