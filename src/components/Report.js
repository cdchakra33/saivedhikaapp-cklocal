import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Report.css";

function Report() {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    eventName: "",
    eventDate: "",
    location: "",
    status: "",
    activity: "",
  });

  const activityList = [
    "Crowd Control",
    "Bhajan",
    "Vedam",
    "Narayana Seva",
    "Prasadam Distribution",
    "Cleaning Sadhana",
    "Amrutha Kalasam Distribution", // ✅ added new activity
  ];

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      // For now using hardcoded sample data
      const sampleData = [
        {
          eventName: "Sai Service Camp",
          eventDate: "2025-11-01",
          location: "Chennai",
          status: "Completed",
          activity: "Narayana Seva",
          sevadalName: "Ramesh",
          registered: 10,
          present: 8,
        },
        {
          eventName: "Sai Service Camp",
          eventDate: "2025-11-01",
          location: "Chennai",
          status: "Completed",
          activity: "Cleaning Sadhana",
          sevadalName: "Karthik",
          registered: 5,
          present: 5,
        },
        {
          eventName: "Sai Seva Day",
          eventDate: "2025-10-20",
          location: "Tambaram",
          status: "Completed",
          activity: "Crowd Control",
          sevadalName: "Suresh",
          registered: 8,
          present: 7,
        },
        {
          eventName: "Sai Seva Day",
          eventDate: "2025-10-20",
          location: "Tambaram",
          status: "Completed",
          activity: "Bhajan",
          sevadalName: "Lakshmi",
          registered: 6,
          present: 6,
        },
        {
          eventName: "Sai Seva Day",
          eventDate: "2025-10-20",
          location: "Tambaram",
          status: "Completed",
          activity: "Vedam",
          sevadalName: "Anand",
          registered: 4,
          present: 3,
        },
        // ✅ New Event: Centenary Birthday Celebration
        {
          eventName: "Centenary Birthday Celebration",
          eventDate: "2025-11-23",
          location: "Chennai",
          status: "Ongoing",
          activity: "Amrutha Kalasam Distribution",
          sevadalName: "Meenakshi",
          registered: 20,
          present: 18,
        },
        {
          eventName: "Centenary Birthday Celebration",
          eventDate: "2025-11-23",
          location: "Chennai",
          status: "Ongoing",
          activity: "Amrutha Kalasam Distribution",
          sevadalName: "Rajesh",
          registered: 15,
          present: 14,
        },
        {
          eventName: "Centenary Birthday Celebration",
          eventDate: "2025-11-23",
          location: "Chennai",
          status: "Ongoing",
          activity: "Amrutha Kalasam Distribution",
          sevadalName: "Gayathri",
          registered: 10,
          present: 9,
        },
      ];

      setEvents(sampleData);
      setFiltered(sampleData);
    } catch (error) {
      console.error("Error fetching report:", error);
    }
  };

  // Handle Filters
  const handleFilterChange = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    applyFilters(newFilters, search);
  };

  const applyFilters = (activeFilters, searchText) => {
    let data = [...events];

    if (activeFilters.eventName)
      data = data.filter((x) => x.eventName === activeFilters.eventName);
    if (activeFilters.eventDate)
      data = data.filter((x) => x.eventDate === activeFilters.eventDate);
    if (activeFilters.location)
      data = data.filter((x) => x.location === activeFilters.location);
    if (activeFilters.status)
      data = data.filter((x) => x.status === activeFilters.status);
    if (activeFilters.activity)
      data = data.filter((x) => x.activity === activeFilters.activity);

    if (searchText) {
      data = data.filter((x) =>
        x.sevadalName.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    setFiltered(data);
  };

  // Summary calculation
  const activitySummary = activityList.map((act) => {
    const group = filtered.filter((x) => x.activity === act);
    const totalRegistered = group.reduce((sum, x) => sum + x.registered, 0);
    const totalPresent = group.reduce((sum, x) => sum + x.present, 0);
    const percentage =
      totalRegistered > 0
        ? ((totalPresent / totalRegistered) * 100).toFixed(1)
        : 0;

    return { activity: act, totalRegistered, totalPresent, percentage };
  });

  return (
    <div className="report-container">
      <h2 className="report-title">Event Report</h2>

      {/* Filters Section */}
      <div className="filters">
        <select
          name="eventName"
          value={filters.eventName}
          onChange={handleFilterChange}
        >
          <option value="">Select Event Name</option>
          {[...new Set(events.map((x) => x.eventName))].map((name, idx) => (
            <option key={idx} value={name}>
              {name}
            </option>
          ))}
        </select>

        <input
          type="month"
          name="eventDate"
          value={filters.eventDate}
          onChange={handleFilterChange}
          className="small-input"
        />

        <input
          type="text"
          name="location"
          placeholder="Event Location"
          value={filters.location}
          onChange={handleFilterChange}
          className="medium-input"
        />

        <select
          name="status"
          value={filters.status}
          onChange={handleFilterChange}
        >
          <option value="">Event Status</option>
          <option value="Open">Open</option>
          <option value="Ongoing">Ongoing</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          name="activity"
          value={filters.activity}
          onChange={handleFilterChange}
        >
          <option value="">All Activities</option>
          {activityList.map((act, idx) => (
            <option key={idx} value={act}>
              {act}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Search Sevadhals..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            applyFilters(filters, e.target.value);
          }}
        />
      </div>

      {/* Summary Table */}
      <h3 className="summary-title">Activity-wise Summary</h3>
      <table className="report-table summary-table">
        <thead>
          <tr>
            <th>Activity</th>
            <th>Total Registered</th>
            <th>Total Present</th>
            <th>Participation %</th>
          </tr>
        </thead>
        <tbody>
          {activitySummary.map((row, i) => (
            <tr key={i}>
              <td>{row.activity}</td>
              <td>{row.totalRegistered}</td>
              <td>{row.totalPresent}</td>
              <td>{row.percentage}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Detailed Report Table */}
      <h3 className="summary-title">Detailed Report</h3>
      <table className="report-table">
        <thead>
          <tr>
            <th>Event Name</th>
            <th>Activity</th>
            <th>Sevadhal Name</th>
            <th>Registered</th>
            <th>Present</th>
            <th>Participation %</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((row, i) => {
            const participation =
              row.registered > 0
                ? ((row.present / row.registered) * 100).toFixed(1)
                : "0";

            return (
              <tr key={i}>
                <td>{row.eventName}</td>
                <td>{row.activity}</td>
                <td>{row.sevadalName}</td>
                <td>{row.registered}</td>
                <td>{row.present}</td>
                <td>{participation}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default Report;
