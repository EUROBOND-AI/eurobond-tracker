import React from "react";
import { Link } from "react-router-dom";
import { Smartphone, Monitor } from "lucide-react";
import logoImg from "../assets/logo.jpg";

export default function Portal() {
  return (
    <div className="portal-shell">
      <div className="portal-inner">
        <div className="portal-logobox">
          <img src={logoImg} alt="Eurobond" />
        </div>
        <p className="portal-tag">Order Tracker · Material-wise SAP tracking</p>

        <div className="portal-grid">
          <Link to="/app" className="portal-card">
            <div className="ic"><Smartphone size={38} /></div>
            <h3>Order Tracking App</h3>
            <p>Mobile app for sales &amp; depot team — track every sales order material by material, stage by stage, with SHRADHA AI assistant.</p>
            <span className="go">Open App →</span>
          </Link>

          <Link to="/admin/login" className="portal-card">
            <div className="ic"><Monitor size={38} /></div>
            <h3>Admin Panel</h3>
            <p>Backend website — dashboards, all orders, material tracking, customer &amp; item masters, users, activity logs.</p>
            <span className="go">Admin Login →</span>
          </Link>
        </div>

        <p className="portal-ver">Eurobond Order Tracker v1.0 · 2026</p>
      </div>
    </div>
  );
}
