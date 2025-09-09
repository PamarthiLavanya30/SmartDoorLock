import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AiOutlineMail } from "react-icons/ai";
import { MdOutlineMessage } from "react-icons/md";
import { FiSend } from "react-icons/fi";
import { ImCancelCircle } from "react-icons/im";
import emailjs from "emailjs-com"; // Import EmailJS

const ContactSupport = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  const from = location.state?.from || "login";
  const role = localStorage.getItem("role");

  const redirectToDashboard = () => {
    if (from.includes("dashboard")) {
      if (role === "admin") {
        navigate("/admin/dashboard");
      } else if (role === "user") {
        navigate("/user/dashboard");
      } else {
        navigate("/login");
      }
    } else {
      navigate("/login");
    }
  };

  const handleCancel = () => {
    redirectToDashboard();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Get form values
    const username = e.target.username.value; // Get the username from the form
    const email = e.target.email.value;
    const message = e.target.message.value;
    const currentTime = new Date().toLocaleString(); // Get the current time

    const templateParams = {
      user_name: username || "Anonymous", // Use username input or default to "Anonymous"
      user_email: email,
      user_message: message,
      current_time: currentTime,
    };

    // Send email using EmailJS
    emailjs
      .send(
        "service_qnflqnf", // Replace with your EmailJS service ID
        "template_y0x141m", // Replace with your EmailJS template ID
        templateParams,
        "0ReYaV14Q4IT-jPFX" // Replace with your EmailJS user ID
      )
      .then(
        (result) => {
          setLoading(false);
          alert("✅ Support request submitted successfully!");
          redirectToDashboard();
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("❌ Failed to send your message. Please try again.");
        }
      );
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg animate-fadeInUp border-l-8 border-orange-500 relative">
        {/* Header */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          🤝 Contact Support
        </h2>
        <p className="text-gray-500 text-center text-sm mb-6">
          We're here to help! Please fill out the form and our team will get back to you.
        </p>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Username Input */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              name="username" // Add name attribute to identify the input
              placeholder="Your username"
              className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              required
            />
          </div>

          {/* Email Input */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700">Email Address</label>
            <AiOutlineMail className="absolute left-3 top-9 text-xl text-gray-400" />
            <input
              type="email"
              name="email" // Add name attribute to identify the input
              placeholder="you@example.com"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              required
            />
          </div>

          {/* Message Input */}
          <div className="relative">
            <label className="block mb-1 text-sm font-medium text-gray-700">Your Message</label>
            <MdOutlineMessage className="absolute left-3 top-9 text-xl text-gray-400" />
            <textarea
              name="message" // Add name attribute to identify the textarea
              placeholder="Describe your issue..."
              rows="4"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-500 transition"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="flex items-center gap-2 px-5 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium shadow transition"
            >
              <ImCancelCircle /> Cancel
            </button>
            <button
              type="submit"
              className={`flex items-center gap-2 px-5 py-2 text-white bg-orange-500 hover:bg-orange-600 rounded-lg font-medium shadow transition ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              disabled={loading}
            >
              <FiSend className="animate-pulse" />
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactSupport;
