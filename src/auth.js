// src/auth.js
export const login = async (username, password, role) => {
  if (
    (role === "admin" && username === "admin" && password === "admin123") ||
    (role === "user" && username === "user" && password === "user123")
  ) {
    localStorage.setItem("token", "mock-token");
    localStorage.setItem("role", role);
    return true;
  } else {
    throw new Error("Invalid username or password");
  }
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
