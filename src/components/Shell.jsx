import React from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Search, Shield, LogOut } from "lucide-react";
import { auth } from "../lib/api.js";
import Chitra from "./Chitra.jsx";

export default function Shell({ children }) {
  const nav = useNavigate();
  const loc = useLocation();
  const u = auth.user || {};
  const initials = (u.name || "U").split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();

  function logout() { auth.clear(); nav("/", { replace: true }); }

  return (
    <>
      <div className="app-topbar">
        <div className="tb-logo">EUROBOND<small>ORDER TRACKER</small></div>
        <div className="tb-right">
          <div className="avatar" title={u.name}>{initials}</div>
          <button className="tb-icon" onClick={logout} aria-label="Logout"><LogOut size={18} /></button>
        </div>
      </div>

      {children}

      <nav className="bnav">
        <Link to="/app" className={loc.pathname === "/app" ? "active" : ""}><Search /><span>Track</span></Link>
        {auth.isAdmin && <Link to="/admin" className={loc.pathname === "/admin" ? "active" : ""}><Shield /><span>Admin</span></Link>}
      </nav>

      <Chitra />
    </>
  );
}
