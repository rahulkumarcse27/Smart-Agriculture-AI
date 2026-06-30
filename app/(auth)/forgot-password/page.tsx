"use client";

import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const sendOTP = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
        }),
      });

      const data = await response.json();

      alert(data.message);
    } catch (error) {
      alert("Failed to send OTP");
    }
  };
  const resetPassword = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp,
          new_password: newPassword,
        }),
      });

      const data = await response.json();

      alert(data.message);
    } catch (error) {
      alert("Failed to reset password");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border p-8">
        <h1 className="text-3xl font-bold">Forgot Password</h1>

        <p className="mt-2 text-slate-500">Enter your registered email.</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-6 w-full rounded-lg border p-3"
        />

        <button
          onClick={sendOTP}
          className="mt-6 w-full rounded-lg bg-green-600 p-3 text-white"
        >
          Send OTP
        </button>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="mt-4 w-full rounded-lg border p-3"
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="mt-4 w-full rounded-lg border p-3"
        />

        <button
          onClick={resetPassword}
          className="mt-4 w-full rounded-lg bg-blue-600 p-3 text-white"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}
