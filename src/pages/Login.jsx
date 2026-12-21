import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, User, Eye, EyeOff, ShieldCheck, Package } from "lucide-react";
import logoImg from "../assets/logo.jpg";
import { api, auth } from "../lib/api.js";

export default function Login() {
  const nav = useNavigate();
  const [tab, setTab] = useState("app");       // 'app' | 'team'
  const [u, setU] = useState("");
  const [p, setP] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const isTeam = tab === "team";

  async function submit() {
    if (!u) { setErr("Username enter cheyandi"); return; }
    if (!p) { setErr("Password enter cheyandi"); return; }
    setBusy(true); setErr("");
    try {
      const r = isTeam ? await api.adminLogin(u.trim(), p) : await api.login(u.trim(), p);
      auth.set(r.token, r.user);
      nav(isTeam ? "/admin" : "/", { replace: true });
    } catch (e) {
      setErr(e.message || "Login failed");
      setBusy(false);
    }
  }

  const dark = "linear-gradient(150deg,#0b1437 0%,#1b4b8a 45%,#2563c9 100%)";

  return (
    <div className="lg-wrap">
      {/* LEFT - art panel */}
      <div className="lg-art" style={{ background: dark }}>
        <div className="lg-blob1" />
        <div className="lg-blob2" />
        <div className="lg-glass g1" />
        <div className="lg-glass g2" />
        <div className="lg-art-inner">
          <h2>Eurobond<br />Order Tracker</h2>
          <p>Live, material-wise order tracking from SAP — order to dispatch, step by step, in real time.</p>
          <div className="lg-stats">
            {[["Live", "SAP Data"], ["Material", "Wise Track"], ["24/7", "Real Time"]].map(([n, l]) => (
              <div className="lg-stat" key={l}>
                <div className="n">{n}</div>
                <div className="l">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT - form */}
      <div className="lg-form-side" style={{ background: isTeam ? "#f6f8ff" : "#fff" }}>
        <div className="lg-card" style={{
          boxShadow: isTeam
            ? "0 30px 70px rgba(37,99,201,.2),0 6px 18px rgba(37,99,201,.1)"
            : "0 30px 70px rgba(15,23,42,.12),0 6px 18px rgba(15,23,42,.06)",
          borderColor: isTeam ? "#e0e5ff" : "#eef2f7",
        }}>
          <img src={logoImg} alt="Eurobond" className="lg-logo" />
          <h1>Hey, welcome back <span>👋</span></h1>
          <p className="lg-sub">{isTeam ? "Sign in to the Tracker admin panel." : "Sign in to track your orders."}</p>

          <div className="lg-tabs">
            <button className={!isTeam ? "on" : ""} onClick={() => { setTab("app"); setErr(""); }}><User size={15} /> App User</button>
            <button className={isTeam ? "on" : ""} onClick={() => { setTab("team"); setErr(""); }}><Users size={15} /> Admin</button>
          </div>

          <label className="lg-lbl">Username</label>
          <input className="lg-inp" value={u} onChange={e => { setU(e.target.value); setErr(""); }} placeholder="Your username" autoCapitalize="none" autoComplete="username" />

          <label className="lg-lbl">Password</label>
          <div className="lg-pwrap">
            <input className="lg-inp" style={{ marginBottom: 0, paddingRight: 44 }} type={show ? "text" : "password"} value={p}
              onChange={e => { setP(e.target.value); setErr(""); }}
              onKeyDown={e => e.key === "Enter" && submit()}
              placeholder="••••••••" autoComplete="current-password" />
            <button className="lg-eye" onClick={() => setShow(!show)} tabIndex={-1}>{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>
          </div>

          {err && <div className="lg-err">{err}</div>}

          <button className="lg-btn" onClick={submit} disabled={busy}>{busy ? "Signing in…" : "Sign In"}</button>

          <div className="lg-foot"><ShieldCheck size={15} /> {isTeam ? "Admin users matrame backend access." : "Your orders, secure and role-based."}</div>
        </div>
      </div>
    </div>
  );
}
