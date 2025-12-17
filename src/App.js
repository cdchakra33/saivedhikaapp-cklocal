import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import Dashboard from "./components/Dashboard";
import CreateEvent from "./components/CreateEvents";
import PublicEventRegistration from "./components/PublicEventRegistration";
import AttendancePage from "./components/AttendancePage";
import Report from "./components/Report";

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Dashboard & Nested Routes */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="create-event" element={<CreateEvent />} />
          <Route
            path="public-event-registration"
            element={<PublicEventRegistration />}
          />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="report" element={<Report />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
