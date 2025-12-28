// src/components/context/AdminAuth.jsx
import React, { createContext, useState } from "react";

export const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const stored = localStorage.getItem("adminInfo");
  const parsed = stored ? JSON.parse(stored) : null;

  const [user, setUser] = useState(parsed);

  const login = (userData) => {
    localStorage.setItem("adminInfo", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("adminInfo");
    setUser(null);
  };

  return (
    <AdminAuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};
