const API_BASE = "https://saivedhikaapp-2.onrender.com";

const routes = {
  login: "/api/admin/auth/login",
  register: "/api/admin/auth/register",
  forgotPassword: "/api/admin/auth/forgot-password",
  resetPassword: "/api/admin/auth/reset-password",
};

export const loginAdmin = async (email, password) => {
  const response = await fetch(API_BASE + routes.login, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Login failed");
  }

  return await response.json();
};
