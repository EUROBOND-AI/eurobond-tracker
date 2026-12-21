import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Package, Search, Boxes, Users, ScrollText,
  LogOut, Menu, X, Bot
} from "lucide-react";
import logoImg from "../assets/logo.jpg";
import { auth } from "../lib/api.js";

const NAV = [
  { to: "/admin", end: true, icon: <LayoutDashboard size={18} />, label: "Dashboard" },
  { to: "/admin/orders", icon: <Package size={18} />, label: "Orders" },
  { to: "/admin/track", icon: <Search size={18} />, label: "Track Order" },
  { to: "/admin/masters", icon: <Boxes size={18} />, label: "Masters" },
  { to: "/admin/users", icon: <Users size={18} />, label: "Users" },
  { to: "/admin/logs", icon: <ScrollText size={18} />, label: "Activity" },
];

export default function AdminLayout() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const u = auth.user || {};
  const initials = (u.name || "A").split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase();

  function logout() { auth.clear(); nav("/login", { replace: true }); }

  return (
    <div className="adm">
      {/* sidebar */}
      <aside className={"adm-side" + (open ? " open" : "")}>
        <div className="adm-brand">
          <img src={logoImg} alt="Eurobond" />
          <button className="adm-x" onClick={() => setOpen(false)}><X size={20} /></button>
        </div>
        <div className="adm-nav">
          {NAV.map(n => (
            <NavLink key={n.to} to={n.to} end={n.end}
              className={({ isActive }) => "adm-link" + (isActive ? " on" : "")}
              onClick={() => setOpen(false)}>
              {n.icon}<span>{n.label}</span>
            </NavLink>
          ))}
        </div>
        <div className="adm-side-foot">
          <button className="adm-ai"><Bot size={18} /> Chitra AI <span className="soon">soon</span></button>
          <button className="adm-logout" onClick={logout}><LogOut size={17} /> Logout</button>
        </div>
      </aside>
      {open && <div className="adm-backdrop" onClick={() => setOpen(false)} />}

      {/* main */}
      <div className="adm-main">
        <header className="adm-top">
          <button className="adm-burger" onClick={() => setOpen(true)}><Menu size={22} /></button>
          <div className="adm-top-title">Admin Panel</div>
          <div className="adm-avatar" title={u.name}>{initials}</div>
        </header>
        <main className="adm-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
