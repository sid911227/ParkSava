import React, { useState } from "react";
import { auth } from "../firebase";
import {
  signInWithPhoneNumber,
  RecaptchaVerifier,
} from "firebase/auth";

function Login() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");

  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => {},
        },
        auth
      );
    }
  };

  const requestOtp = async () => {
    setError("");
    if (!phoneNumber) {
      setError("Please enter a valid phone number including country code, e.g. +1234567890");
      return;
    }

    try {
      setupRecaptcha();
      const appVerifier = window.recaptchaVerifier;
      const confirmationResult = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
      );
      window.confirmationResult = confirmationResult;
      setOtpSent(true);
    } catch (err) {
      setError(err.message);
    }
  };

  const verifyOtp = async () => {
    setError("");
    if (!otp) {
      setError("Please enter the OTP sent to your phone");
      return;
    }

    try {
      await window.confirmationResult.confirm(otp);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Login with Mobile Number</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!otpSent ? (
        <>
          <input
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Enter phone number"
            style={{ width: "100%", padding: 10, marginBottom: 10 }}
          />
          <button onClick={requestOtp} style={{ width: "100%", padding: 10 }}>
            Send OTP
          </button>
        </>
      ) : (
        <>
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            style={{ width: "100%", padding: 10, marginBottom: 10 }}
          />
          <button onClick={verifyOtp} style={{ width: "100%", padding: 10 }}>
            Verify OTP
          </button>
        </>
      )}
      {/* Recaptcha container */}
      <div id="recaptcha-container"></div>
    </div>
  );
}

export default Login;