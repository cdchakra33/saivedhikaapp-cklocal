import React, { useState } from "react";
import "./PublicEventRegistration.css"; // optional CSS styling
import logo from "../assets/SaiLOGO2.png";

const API_BASE = "https://saivedhikaapp-2.onrender.com"; // ✅ Your backend base URL

const PublicEventRegistration = () => {
  const [formData, setFormData] = useState({
    eventId: 1,
    eventName: "SATHYA SAI SPORTS MEET 2025",
    firstName: "",
    lastName: "",
    gender: "",
    mobileNo: "",
    email: "",
    samithi: "",
    district: "",
    state: "",
    roleInEvent: "",
    saiConnectId: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // 🧩 handle field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🧩 submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    setResponseData(null);

    try {
      const res = await fetch(`${API_BASE}/api/public/events/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }

      setResponseData(data);
      setFormData({
        eventId: 1,
        eventName: "SATHYA SAI SPORTS MEET 2025",
        firstName: "",
        lastName: "",
        gender: "",
        mobileNo: "",
        email: "",
        samithi: "",
        district: "",
        state: "",
        roleInEvent: "",
        saiConnectId: "",
      });
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="public-event-wrapper">
      <header className="public-event-header">
        <img src={logo} alt="Sai Logo" className="public-event-logo" />
        <h2>Sri Sathya Sai Seva Organization (India)</h2>
        <p className="subtitle">Public Event Registration Portal</p>
      </header>

      <div className="public-event-card">
        <h3>Register for {formData.eventName}</h3>

        <form onSubmit={handleSubmit} className="public-event-form">
          <div className="form-grid">
            <label>
              Sai Connect ID
              <input
                type="text"
                name="saiConnectId"
                value={formData.saiConnectId}
                onChange={handleChange}
                placeholder="e.g., SAI-044"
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
              Gender
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
              </select>
            </label>

            <label>
              Mobile Number
              <input
                type="tel"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Samithi
              <input
                type="text"
                name="samithi"
                value={formData.samithi}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              District
              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              State
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Role in Event
              <select
                name="roleInEvent"
                value={formData.roleInEvent}
                onChange={handleChange}
                required
              >
                <option value="">Select Role</option>
                <option value="Volunteer">Volunteer</option>
                <option value="Participant">Participant</option>
                <option value="Seva">Seva</option>
                <option value="Guest">Guest</option>
              </select>
            </label>
          </div>

          <button type="submit" disabled={submitting}>
            {submitting ? "Registering..." : "Submit Registration"}
          </button>
        </form>

        {/* ✅ Success Message */}
        {responseData && (
          <div className="success-box">
            <h4>🎉 Registration Successful!</h4>
            <p>
              <strong>Registration Code:</strong>{" "}
              <span className="reg-code">{responseData.registrationCode}</span>
            </p>
            <p>
              <strong>Status:</strong> {responseData.registrationStatus}
            </p>
          </div>
        )}

        {/* ❌ Error Message */}
        {errorMsg && <p className="error-text">Error: {errorMsg}</p>}
      </div>
    </div>
  );
};

export default PublicEventRegistration;
