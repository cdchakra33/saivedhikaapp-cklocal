import React, { useState } from "react";
import { Search } from "lucide-react";
import "./AttendancePage.css";

function Attendance() {
  const [eventDate, setEventDate] = useState("2025-11-14");
  const [registrationCode, setRegistrationCode] = useState("");
  const [eventId, setEventId] = useState(3);
  const [remarks, setRemarks] = useState("");
  const [attendanceList, setAttendanceList] = useState([
    { id: 1, name: "Sai Kumar", present: false, individualRemark: "" },
    { id: 2, name: "Lakshmi Devi", present: true, individualRemark: "" },
    { id: 3, name: "Ravi Shankar", present: false, individualRemark: "" },
  ]);

  const handleSearch = () => {
    console.log("Search by Registration Code:", {
      eventId,
      registrationCode,
      page: 0,
      size: 10,
    });
  };

  const toggleAttendance = (id) => {
    setAttendanceList((prev) =>
      prev.map((m) => (m.id === id ? { ...m, present: !m.present } : m))
    );
  };

  const handleIndividualRemarkChange = (id, value) => {
    setAttendanceList((prev) =>
      prev.map((m) => (m.id === id ? { ...m, individualRemark: value } : m))
    );
  };

  const handleSubmit = () => {
    const marked = attendanceList
      .filter((a) => a.present)
      .map((a) => ({
        eventId,
        registrationCode: registrationCode || "REG2025-3338",
        attendanceStatus: "PRESENT",
        remarks: a.individualRemark || remarks || "Attended morning seva",
      }));

    console.log("Submitted data:", marked);
    alert(`✅ Attendance submitted for ${marked.length} Sevadals`);
  };

  return (
    <div className="attendance-container">
      <h2>Attendance - Centenary Celebration (Narayana Seva)</h2>

      {/* Search and Filters */}
      <div className="filter-section">
        <div className="filter-group">
          <label>Event Date:</label>
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Event ID:</label>
          <input
            type="number"
            value={eventId}
            onChange={(e) => setEventId(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label>Registration Code:</label>
          <div className="registration-search">
            <input
              type="text"
              value={registrationCode}
              onChange={(e) => setRegistrationCode(e.target.value)}
              placeholder="e.g. REG2025-3338"
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button type="button" onClick={handleSearch}>
              <Search size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Attendance Table */}
      <table className="attendance-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Sevadhal Name</th>
            <th>Attendance</th>
            <th>Remarks</th>
          </tr>
        </thead>
        <tbody>
          {attendanceList.map((sev) => (
            <tr key={sev.id}>
              <td>{sev.id}</td>
              <td>{sev.name}</td>
              <td>
                <input
                  type="checkbox"
                  checked={sev.present}
                  onChange={() => toggleAttendance(sev.id)}
                />
              </td>
              <td>
                <input
                  type="text"
                  placeholder="Enter remarks..."
                  value={sev.individualRemark}
                  onChange={(e) =>
                    handleIndividualRemarkChange(sev.id, e.target.value)
                  }
                  disabled={!sev.present}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Common Remarks */}
      <div className="remarks-section">
        <label>Common Remarks:</label>
        <input
          type="text"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          placeholder="Add general remarks..."
        />
      </div>

      {/* Submit */}
      <div className="submit-container">
        <button className="submit-btn" onClick={handleSubmit}>
          Submit Attendance
        </button>
      </div>
    </div>
  );
}

export default Attendance;
