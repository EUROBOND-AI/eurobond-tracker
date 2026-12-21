import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { auth } from "./lib/api.js";
import Login from "./pages/Login.jsx";
import Tracker from "./pages/Tracker.jsx";
import Admin from "./pages/Admin.jsx";

function Protected({ children, adminOnly }) {
  const loc = useLocation();
  if (!auth.isLoggedIn) return <Navigate to="/login" state={{ from: loc }} replace />;
  if (adminOnly && !auth.isAdmin) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected><Tracker /></Protected>} />
      <Route path="/admin" element={<Protected adminOnly><Admin /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
