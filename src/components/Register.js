// src/components/Register.js
import React, { useState } from "react";
import "./Register.css";
import logo from "../assets/SaiLOGO2.png"; // ensure this file exists in src/assets
import states from "../assets/states.json";
import districts from "../assets/districts.json";
import { Home } from "lucide-react"; // 🏠 home icon
import { useNavigate } from "react-router-dom";
import samithis from "../assets/samithis.json"; // 👈 new import

const Register = () => {
  const [formData, setFormData] = useState({
    saiconnectId: "",
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    mobileNo: "",
    dob: "",
    gender: "",
    samithiState: "",
    samithiDistrict: "",
    samithi: "",
    district: "",
    state: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "state" ? { district: "" } : {}),
      ...(name === "samithiState"
        ? { samithiDistrict: "", samithi: "" }
        : name === "samithiDistrict"
        ? { samithi: "" }
        : {}),
    }));
  };

  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     console.log("Registration Payload:", formData);
  //     alert("Registration successful (mock)!");
  //   };
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // ✅ Submit form and call backend API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const payload = {
        saiconnectId: formData.saiconnectId,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        firstName: formData.firstName,
        lastName: formData.lastName,
        mobileNo: formData.mobileNo,
        dob: formData.dob,
        gender: formData.gender,
        samithi: formData.samithi,
        district: formData.district,
        state: formData.state,
        role: formData.role,
      };

      const response = await fetch(
        "https://sai-vedhika-backend.onrender.com/api/admin/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setSuccessMsg("Registration successful!");
      console.log("✅ Registration Response:", data);
      alert("Registration successful!");

      // Optionally redirect after success
      navigate("/");
    } catch (err) {
      console.error("❌ Registration error:", err);
      setErrorMsg(err.message);
      alert(`Registration failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  return (
    <div className="register-wrapper">
      {/* HEADER */}
      <header className="register-header">
        <div className="register-left">
          <img src={logo} alt="Sai Logo" className="register-logo" />
          <div className="register-header-text">
            <h2 className="register-org-name">
              Sri Sathya Sai Seva Organization (India)
            </h2>
            <p className="register-org-subtitle">
              Sai Vedhika (Event Management)
            </p>
          </div>
        </div>

        <div className="register-right">
          <button
            className="home-icon-btn"
            onClick={() => navigate("/dashboard")}
          >
            <Home size={24} />
          </button>
        </div>
      </header>

      {/* MAIN FORM CARD */}
      <div className="register-card">
        <h2 className="register-title">Register New User</h2>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-grid">
            <label>
              Sai Connect ID
              <input
                type="text"
                name="saiconnectId"
                value={formData.saiconnectId}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Confirm Password
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              First Name
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Last Name
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </label>

            <label>
              Mobile Number
              <input
                type="text"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Date of Birth
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                onKeyDown={(e) => e.preventDefault()} // ⛔ disable keyboard typing
                onPaste={(e) => e.preventDefault()} // ⛔ disable pasting dates
              />
            </label>

            <label>
              Gender
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
              </select>
            </label>

            {/* --- SAMITHI LOCATION DROPDOWNS --- */}
            <label>
              Samithi State
              <select
                name="samithiState"
                value={formData.samithiState}
                onChange={handleChange}
              >
                <option value="">Select State</option>
                {Object.keys(samithis).map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Samithi District
              <select
                name="samithiDistrict"
                value={formData.samithiDistrict}
                onChange={handleChange}
                disabled={!formData.samithiState}
              >
                <option value="">Select District</option>
                {formData.samithiState &&
                  Object.keys(samithis[formData.samithiState] || {}).map(
                    (district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    )
                  )}
              </select>
            </label>

            <label>
              Samithi Name
              <select
                name="samithi"
                value={formData.samithi}
                onChange={handleChange}
                disabled={!formData.samithiDistrict}
              >
                <option value="">Select Samithi</option>
                {formData.samithiDistrict &&
                  samithis[formData.samithiState][formData.samithiDistrict]
                    ?.sort((a, b) => a.localeCompare(b))
                    .map((samithi, idx) => (
                      <option key={idx} value={samithi}>
                        {samithi}
                      </option>
                    ))}
              </select>
            </label>

            {/* --- END SAMITHI SECTION --- */}

            <label>
              State
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              >
                <option value="">Select State</option>
                {states.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              District
              <select
                name="district"
                value={formData.district}
                onChange={handleChange}
                required
              >
                <option value="">Select District</option>
                {formData.state &&
                  districts[formData.state]?.map((d, index) => (
                    <option key={index} value={d}>
                      {d}
                    </option>
                  ))}
              </select>
            </label>

            <label>
              Role
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="">Select Role</option>
                <option value="SUPER ADMIN">Super Admin</option>
                <option value="ADMIN">Admin</option>
                <option value="USER">User</option>
              </select>
            </label>
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
        </form>

        <div className="register-links">
          <a href="/">Already Registered? Login</a>
        </div>
      </div>
    </div>
  );
};

export default Register;
