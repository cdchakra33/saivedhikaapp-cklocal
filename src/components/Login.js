import React, { useState, useEffect, useRef } from "react";
import "./Login.css";
import { loginAdmin } from "../api/auth";
import StatsSlider from "./StatsSlider";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import Sai3 from "../assets/Sai3.png";

function Login() {
  const [loggingIn, setLoggingIn] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    setLoggingIn(true);
    try {
      const result = await loginAdmin(formData.email, formData.password);
      alert("Logged in successfully!");
    } catch (error) {
      alert("Login failed: " + error.message);
    } finally {
      setLoggingIn(false);
    }
  };

  return (
    <div className="login-wrapper">
      {/* Organization Header Bar */}
      <div className="org-bar">
        <h1 className="org-name">Sri Sathya Sai Seva Organization (India)</h1>
        <p className="org-subtitle">Sai Vedhika (Event Management)</p>
      </div>

      {/* Page Body */}
      <div className="login-page">
        <div className="login-left">
          <div className="stats-background">
            <div className="sai-image-container">
              <img
                src={Sai3}
                alt="Sathya Sai Baba"
                className="sai-image"
                draggable="false"
              />
            </div>
            <StatsSlider />
          </div>
        </div>

        <div className="login-card">
          <div className="logo-section">
            <img src={logo} alt="App Logo" className="logo" draggable="false" />
          </div>

          <h2 className="login-title">Admin Login</h2>

          <input
            ref={emailRef}
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="off"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="off"
          />

          <button onClick={handleLogin} disabled={loggingIn}>
            {loggingIn ? "Logging in..." : "Login"}
          </button>

          <div className="options">
            <Link to="/forgot-password">Forgot Password?</Link>
            <Link to="/reset-password">Reset Password</Link>
            <Link to="/register">Register New User</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
