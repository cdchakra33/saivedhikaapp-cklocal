import React, { useState } from "react";
import axios from "axios";
import "./CreateEvents.css";

function CreateEvent() {
  const [formData, setFormData] = useState({
    eventName: "",
    eventYear: new Date().getFullYear(),
    category: "",
    addressType: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
    startDateTime: "",
    endDateTime: "",
    requiredMahilaSevadhal: "",
    requiredGentsSevadhal: "",
    requiredBalvikasSevadhal: "",
    maxSevadhal: "",
    eventBudget: "",
    status: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "https://sai-vedhika-backend.onrender.com/api/admin/events",
        {
          ...formData,
          eventYear: Number(formData.eventYear),
          requiredMahilaSevadhal:
            Number(formData.requiredMahilaSevadhal) || null,
          requiredGentsSevadhal: Number(formData.requiredGentsSevadhal) || null,
          requiredBalvikasSevadhal:
            Number(formData.requiredBalvikasSevadhal) || null,
          maxSevadhal: Number(formData.maxSevadhal) || null,
          eventBudget: Number(formData.eventBudget) || 0,
        }
      );

      console.log("✅ Event Created:", response.data);
      setMessage(`Event created successfully: ${response.data.eventName}`);
    } catch (error) {
      console.error("❌ Error creating event:", error);
      setMessage("Error while creating event. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-event-container">
      <h2>Create New Event</h2>

      <form className="event-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          {/* Event Name */}
          <div className="form-group">
            <label>Event Name</label>
            <input
              type="text"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              required
            />
          </div>

          {/* Event Year */}
          <div className="form-group">
            <label>Event Year</label>
            <input
              type="number"
              name="eventYear"
              value={formData.eventYear}
              onChange={handleChange}
              disabled
            />
          </div>

          {/* Category */}
          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">-- Select --</option>
              <option value="Music">Music</option>
              <option value="Service">Service</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
            </select>
          </div>

          {/* Address Fields */}
          <div className="form-group">
            <label>Address Type</label>
            <input
              type="text"
              name="addressType"
              value={formData.addressType}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address Line 1</label>
            <input
              type="text"
              name="address1"
              value={formData.address1}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Address Line 2</label>
            <input
              type="text"
              name="address2"
              value={formData.address2}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Postal Code</label>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Country</label>
            <input type="text" name="country" value="India" disabled />
          </div>

          {/* Dates */}
          <div className="form-group">
            <label>Start Date & Time</label>
            <input
              type="datetime-local"
              name="startDateTime"
              value={formData.startDateTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>End Date & Time</label>
            <input
              type="datetime-local"
              name="endDateTime"
              value={formData.endDateTime}
              onChange={handleChange}
              required
            />
          </div>

          {/* Sevadhal requirements */}
          <div className="form-group">
            <label>Required Mahila Sevadhal</label>
            <input
              type="number"
              name="requiredMahilaSevadhal"
              value={formData.requiredMahilaSevadhal}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Required Gents Sevadhal</label>
            <input
              type="number"
              name="requiredGentsSevadhal"
              value={formData.requiredGentsSevadhal}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Required Balvikas Sevadhal</label>
            <input
              type="number"
              name="requiredBalvikasSevadhal"
              value={formData.requiredBalvikasSevadhal}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Max Sevadhal</label>
            <input
              type="number"
              name="maxSevadhal"
              value={formData.maxSevadhal}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Event Budget (₹)</label>
            <input
              type="number"
              name="eventBudget"
              value={formData.eventBudget}
              onChange={handleChange}
            />
          </div>

          {/* Status */}
          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
            >
              <option value="">-- Select --</option>
              <option value="UPCOMING">UPCOMING</option>
              <option value="ONGOING">ONGOING</option>
              <option value="COMPLETED">COMPLETED</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="form-actions">
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? "Saving..." : "Save Event"}
          </button>
        </div>
      </form>

      {/* Status message */}
      {message && <p className="status-message">{message}</p>}
    </div>
  );
}

export default CreateEvent;
