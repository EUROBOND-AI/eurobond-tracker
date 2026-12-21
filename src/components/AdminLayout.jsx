import React, { useState, useEffect } from "react";
import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard, Package, Search, Boxes, Users, ScrollText,
  LogOut, PanelLeft, Moon, Maximize, Menu, X
} from "lucide-react";
import logoImg from "../assets/logo.jpg";
import { auth } from "../lib/api.js";
import Chitra from "./Chitra.jsx";

/* nav groups — same shape as CRM sidebar */
const NAV = [
  {
    group: "ANALYTICS",
    items: [
      { to: "/admin", end: true, icon: <LayoutDashboard size={17} />, label: "Dashboard" },
    ],
  },
  {
    group: "ORDER TRACKING",
    items: [
      { to: "/admin/orders", icon: <Package size={17} />, label: "Orders" },
      { to: "/admin/track", icon: <Search size={17} />, label: "Track Order" },
    ],
  },
  {
    group: "MASTERS",
    items: [
      { to: "/admin/masters", icon: <Boxes size={17} />, label: "Masters" },
      { to: "/admin/users", icon: <Users size={17} />, label: "Users" },
      { to: "/admin/logs", icon: <ScrollText size={17} />, label: "Activity" },
    ],
  },
];

export default function AdminLayout() {
  const nav = useNavigate();
  const loc = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const admin = auth.user || { name: "User" };

  // restore dark mode
  useEffect(() => {
    if (localStorage.getItem("eb_admin_dark") === "1") document.body.classList.add("dark-admin");
    return () => document.body.classList.remove("dark-admin");
  }, []);

  // close mobile drawer on route change
  useEffect(() => { setMobileOpen(false); }, [loc.pathname]);

  function logout() { auth.clear(); nav("/admin/login", { replace: true }); }

  return (
    <div className="admin-shell">
      <ChatMount />
      {mobileOpen && <div className="side-backdrop" onClick={() => setMobileOpen(false)} />}

      <aside className={"sidebar" + (collapsed ? " collapsed" : "") + (mobileOpen ? " mobile-open" : "")}>
        {!collapsed && (
          <div className="brand" style={{ padding: "14px 14px 10px" }}>
            <style>{`@keyframes eb-logo-run{to{transform:rotate(360deg)}}`}</style>
            <div style={{ position: "relative", flex: 1, width: "100%", borderRadius: 12, padding: 2, overflow: "hidden" }}>
              <div style={{ position: "absolute", top: "-60%", left: "-10%", width: "120%", height: "220%", background: "conic-gradient(from 0deg, transparent 0 68%, rgba(120,170,255,.9) 82%, #ffffff 90%, transparent 100%)", animation: "eb-logo-run 3.2s linear infinite", pointerEvents: "none" }} />
              <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", borderRadius: 10, padding: "8px 10px" }}>
                <img src={logoImg} alt="Eurobond" style={{ height: 26, display: "block" }} />
              </span>
            </div>
            <button className="side-x" onClick={() => setMobileOpen(false)}><X size={20} /></button>
          </div>
        )}

        <div className="side-scroll">
          {NAV.map((g) => (
            <div key={g.group}>
              {!collapsed && <div className="side-group">{g.group}</div>}
              {g.items.map((it) => (
                <NavLink key={it.label} to={it.to} end={it.end}
                  className={({ isActive }) => "side-item" + (isActive ? " active" : "")}
                  title={collapsed ? it.label : undefined}>
                  {it.icon}
                  {!collapsed && <span>{it.label}</span>}
                </NavLink>
              ))}
            </div>
          ))}
          <div style={{ height: 30 }} />
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <button className="icon-btn burger" onClick={() => setMobileOpen(true)}><Menu size={18} /></button>
          <div className="top-search">
            <Search size={15} />
            <input placeholder="Search module… (e.g. orders, track)"
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                const q = e.target.value.trim().toLowerCase();
                if (!q) return;
                const map = [
                  { t: "dashboard", p: "/admin" }, { t: "orders", p: "/admin/orders" },
                  { t: "track", p: "/admin/track" }, { t: "masters", p: "/admin/masters" },
                  { t: "customers", p: "/admin/masters" }, { t: "items", p: "/admin/masters" },
                  { t: "users", p: "/admin/users" }, { t: "activity", p: "/admin/logs" },
                ];
                const hit = map.find((m) => m.t.includes(q));
                if (hit) { nav(hit.p); e.target.value = ""; }
              }} />
          </div>
          <div className="top-right">
            <div className="welcome">
              <small>Welcome</small><br />
              <strong>{admin.name}</strong>
            </div>
            <button className="icon-btn" title={collapsed ? "Expand menu" : "Collapse menu"} onClick={() => setCollapsed((c) => !c)}><PanelLeft size={16} /></button>
            <button className="icon-btn" title="Dark / Light" onClick={() => {
              const dark = document.body.classList.toggle("dark-admin");
              localStorage.setItem("eb_admin_dark", dark ? "1" : "0");
            }}><Moon size={16} /></button>
            <button className="icon-btn" title="Fullscreen" onClick={() => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }}><Maximize size={16} /></button>
            <button className="icon-btn" title="Logout" onClick={logout}><LogOut size={16} /></button>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function ChatMount() { return <Chitra />; }
