// src/api/auth.js
// const API_BASE = "https://saivedhikaapp-2.onrender.com";
const API_BASE = "https://sai-vedhika-backend.onrender.com";
const routes = {
  login: "/api/admin/auth/login",
  register: "/api/admin/auth/register",
  forgotPassword: "/api/admin/auth/forgot-password",
  resetPassword: "/api/admin/auth/reset-password",
  publicRegistration: "/api/public/registration",
};

// ✅ LOGIN ADMIN
export const loginAdmin = async (email, password) => {
  const response = await fetch(API_BASE + routes.login, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  // ✅ Store Bearer token in localStorage
  if (data.token) {
    localStorage.setItem("authToken", data.token);
  }

  return data;
};

// ✅ GENERIC AUTHENTICATED REQUEST HELPER
export const authFetch = async (endpoint, options = {}) => {
  const token = localStorage.getItem("authToken");

  const response = await fetch(API_BASE + endpoint, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
};

// ✅ REGISTER ADMIN (Protected endpoint)
export const registerAdmin = async (payload) => {
  return authFetch(routes.register, {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

// ✅ FORGOT PASSWORD
export const forgotPassword = async (email) => {
  return authFetch(routes.forgotPassword, {
    method: "POST",
    body: JSON.stringify({ email }),
  });
};

// ✅ RESET PASSWORD
export const resetPassword = async (payload) => {
  return authFetch(routes.resetPassword, {
    method: "POST",
    body: JSON.stringify(payload),
  });
};

// 🧩 Public Event Registration Function
export const registerPublicEvent = async (formData) => {
  const response = await fetch(API_BASE + routes.publicRegistration, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  const data = await response.json();
  if (!response.ok)
    throw new Error(data.message || "Public registration failed");
  return data;
};
