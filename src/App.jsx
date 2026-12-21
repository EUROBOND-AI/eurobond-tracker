import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { auth } from "./lib/api.js";
import Portal from "./pages/Portal.jsx";
import Login from "./pages/Login.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import Tracker from "./pages/Tracker.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Orders from "./pages/admin/Orders.jsx";
import AdminTrack from "./pages/admin/AdminTrack.jsx";
import Masters from "./pages/admin/Masters.jsx";
import Users from "./pages/admin/Users.jsx";
import Logs from "./pages/admin/Logs.jsx";

function AppProtected({ children }) {
  const loc = useLocation();
  if (!auth.isLoggedIn) return <Navigate to="/login" state={{ from: loc }} replace />;
  return children;
}

function AdminProtected({ children }) {
  const loc = useLocation();
  if (!auth.isLoggedIn) return <Navigate to="/admin/login" state={{ from: loc }} replace />;
  if (!auth.isAdmin) return <Navigate to="/app" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portal />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      <Route path="/app" element={<AppProtected><Tracker /></AppProtected>} />

      <Route path="/admin" element={<AdminProtected><AdminLayout /></AdminProtected>}>
        <Route index element={<Dashboard />} />
        <Route path="orders" element={<Orders />} />
        <Route path="track" element={<AdminTrack />} />
        <Route path="masters" element={<Masters />} />
        <Route path="users" element={<Users />} />
        <Route path="logs" element={<Logs />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
