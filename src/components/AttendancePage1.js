import React, { useState } from "react";
import axios from "axios";
import "./AttendancePage.css";

function AttendancePage() {
  const [searchData, setSearchData] = useState({
    eventId: "",
    registrationCode: "",
  });
  const [attendanceList, setAttendanceList] = useState([]);
  const [remarks, setRemarks] = useState("");
  const [selectedStatus, setSelectedStatus] = useState({}); // key: id, value: true/false
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setSearchData({ ...searchData, [e.target.name]: e.target.value });
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/attendance/search", {
        eventId: Number(searchData.eventId),
        registrationCode: searchData.registrationCode,
        page: 0,
        size: 10,
      });
      setAttendanceList(response.data || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Error fetching registration details");
    } finally {
      setLoading(false);
    }
  };

  const handleCheck = (id) => {
    setSelectedStatus({
      ...selectedStatus,
      [id]: !selectedStatus[id],
    });
  };

  const handleSubmit = async () => {
    try {
      const selectedMembers = attendanceList.filter(
        (m) => selectedStatus[m.id]
      );

      if (selectedMembers.length === 0) {
        alert("Please select at least one name to mark attendance.");
        return;
      }

      for (const member of selectedMembers) {
        await axios.post("/api/attendance/mark", {
          eventId: member.eventId,
          registrationCode: member.registrationCode,
          attendanceStatus: "PRESENT",
          remarks,
        });
      }

      alert("Attendance marked successfully!");
    } catch (error) {
      console.error("Error submitting attendance:", error);
      alert("Error submitting attendance");
    }
  };

  return (
    <div className="attendance-container">
      <h2>Event Attendance</h2>

      <div className="search-section">
        <label>Event ID:</label>
        <input
          type="number"
          name="eventId"
          value={searchData.eventId}
          onChange={handleChange}
          placeholder="Enter Event ID"
        />

        <label>Registration Code:</label>
        <input
          type="text"
          name="registrationCode"
          value={searchData.registrationCode}
          onChange={handleChange}
          placeholder="REG2025-XXXX"
        />

        <button onClick={handleSearch} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {attendanceList.length > 0 && (
        <div className="results-section">
          <h3>
            Event Name: <span>{attendanceList[0].eventName}</span> <br />
            Event Date: <span>{attendanceList[0].eventDate}</span>
          </h3>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Sevadhal Name</th>
                <th>Attendance</th>
              </tr>
            </thead>
            <tbody>
              {attendanceList.map((item) => (
                <tr key={item.id}>
                  <td>{item.registrationCode}</td>
                  <td>{item.name}</td>
                  <td>
                    <input
                      type="checkbox"
                      checked={!!selectedStatus[item.id]}
                      onChange={() => handleCheck(item.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="remarks-section">
            <label>Remarks:</label>
            <textarea
              rows="3"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Enter remarks (optional)"
            />
          </div>

          <button className="submit-btn" onClick={handleSubmit}>
            Submit Attendance
          </button>
        </div>
      )}
    </div>
  );
}

export default AttendancePage;
