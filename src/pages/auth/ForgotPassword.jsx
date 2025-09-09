import React, { useState } from "react";
import emailjs from "emailjs-com";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  // Generate OTP
  const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

  const handleSendOTP = (e) => {
    e.preventDefault();

    // Validate the email format before proceeding
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    const otp = generateOTP();

    // Save OTP and email in localStorage (you can remove this in production)
    localStorage.setItem("resetEmail", email);
    localStorage.setItem("resetOTP", otp);

    const templateParams = {
      to_email: email,
      otp_code: otp,
      time: new Date().toLocaleTimeString(),
    };

    // Send OTP using emailjs
    emailjs
      .send("service_qnflqnf", "template_xqcbl47", templateParams, "0ReYaV14Q4IT-jPFX")
      .then(
        () => {
          toast.success("OTP sent to your email!");
          navigate("/verify-otp");
        },
        (err) => {
          toast.error("Failed to send OTP. Try again.");
          console.error(err);
        }
      );
  };

  return (
    <div className="flex items-center justify-center h-screen bg-blue-50">
      <form
        onSubmit={handleSendOTP}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Forgot Password</h2>
        <input
          type="email"
          className="w-full border p-2 rounded"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600"
        >
          Send OTP
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
