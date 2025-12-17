import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showEventMenu, setShowEventMenu] = useState(false);
  const [menuOpenByClick, setMenuOpenByClick] = useState(false);
  const eventMenuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleOutsideClick(e) {
      if (eventMenuRef.current && !eventMenuRef.current.contains(e.target)) {
        setShowEventMenu(false);
        setMenuOpenByClick(false);
      }
    }

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  // Mock event data
  const events = [
    {
      id: 1,
      name: "Rudra Japam",
      totalSevadals: 50,
      registeredSevadals: 34,
      eventDate: "20 Oct 2025",
      createdDate: "14 Oct 2025",
      status: "Upcoming",
      location: "Chennai",
    },
    {
      id: 2,
      name: "Medical Camp",
      totalSevadals: 60,
      registeredSevadals: 48,
      eventDate: "22 Oct 2025",
      createdDate: "14 Oct 2025",
      status: "Ongoing",
      location: "Hosur",
    },
    {
      id: 3,
      name: "Seva Retreat",
      totalSevadals: 40,
      registeredSevadals: 40,
      eventDate: "10 Nov 2025",
      createdDate: "15 Oct 2025",
      status: "Full",
      location: "Kanchipuram",
    },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Top Menu Bar */}
      <nav className="menu-bar">
        <div
          className="menu-title"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/dashboard")}
        >
          Sai Vedhika Dashboard
        </div>

        <ul className="menu-list">
          <li
            className="menu-item"
            ref={eventMenuRef}
            onMouseEnter={() => {
              if (!menuOpenByClick) setShowEventMenu(true);
            }}
            onMouseLeave={() => {
              if (!menuOpenByClick) setShowEventMenu(false);
            }}
            onClick={(e) => {
              // toggle on click
              setShowEventMenu((s) => {
                const next = !s;
                setMenuOpenByClick(next);
                return next;
              });
              e.stopPropagation(); // prevent immediate close
            }}
          >
            <span>Event ▾</span>
            {showEventMenu && (
              <ul className="dropdown">
                <li>
                  {/* Relative path ensures same layout */}
                  <Link to="create-event">New Event</Link>
                </li>
                <li>
                  <Link to="edit-event">Edit Event</Link>
                </li>
              </ul>
            )}
          </li>

          <li className="menu-item">
            <Link to="attendance">Attendance</Link>
          </li>
          <li className="menu-item">
            <Link to="reports">Reports</Link>
          </li>
          <li className="menu-item">
            <Link to="communication">Communication</Link>
          </li>
          <li className="menu-item">
            <Link to="public-event-registration">Particpat Register</Link>
          </li>
          <li className="menu-item logout" onClick={handleLogout}>
            Logout
          </li>
        </ul>
      </nav>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span>
          <Link
            to="/dashboard"
            style={{
              textDecoration: "none",
              color: "#d63384",
              fontWeight: 500,
            }}
          >
            Home
          </Link>
        </span>
        {location.pathname !== "/dashboard" && (
          <>
            <span className="separator">›</span>
            <span className="active">
              {location.pathname.replace("/dashboard/", "").replace("-", " ")}
            </span>
          </>
        )}
      </div>

      {/* Main Dashboard Content */}
      <div className="dashboard-content">
        {/* Outlet renders child routes (like Create Event) */}
        <Outlet />

        {/* Default dashboard view */}
        {location.pathname === "/dashboard" && (
          <>
            <h1>Welcome to Sai Vedhika</h1>
            <p>Select a menu option or explore the upcoming events below.</p>

            <h2 className="event-section-title">Upcoming Events</h2>
            <div className="event-grid">
              {events.map((event) => (
                <div className="event-card" key={event.id}>
                  <div className="event-header">
                    <h3>{event.name}</h3>
                    <span
                      className={`event-status ${
                        event.status.toLowerCase() === "full"
                          ? "status-full"
                          : event.status.toLowerCase() === "ongoing"
                          ? "status-ongoing"
                          : "status-upcoming"
                      }`}
                    >
                      {event.status}
                    </span>
                  </div>

                  <div className="event-body">
                    <p>
                      <strong>Total Sevadals:</strong> {event.totalSevadals}
                    </p>
                    <p>
                      <strong>Registered:</strong> {event.registeredSevadals}
                    </p>
                    <p>
                      <strong>Event Date:</strong> {event.eventDate}
                    </p>
                    <p>
                      <strong>Location:</strong> {event.location}
                    </p>
                  </div>

                  <div className="event-footer">
                    <small>Created on: {event.createdDate}</small>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
