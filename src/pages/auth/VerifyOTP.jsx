import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const VerifyOTP = () => {
  const [otpInput, setOtpInput] = useState("");
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    const correctOTP = localStorage.getItem("resetOTP");

    if (otpInput === correctOTP) {
      toast.success("OTP Verified!");
      navigate("/reset-password");
    } else {
      toast.error("Invalid OTP. Try again.");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-blue-50">
      <form
        onSubmit={handleVerify}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Enter OTP</h2>
        <input
          type="text"
          className="w-full border p-2 rounded"
          placeholder="Enter 6-digit OTP"
          maxLength={6}
          value={otpInput}
          onChange={(e) => setOtpInput(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600"
        >
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default VerifyOTP;
