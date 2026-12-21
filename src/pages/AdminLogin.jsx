import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, ArrowLeft, Users, User } from "lucide-react";
import logoImg from "../assets/logo.jpg";
import { api, auth } from "../lib/api.js";

export default function AdminLogin() {
  const nav = useNavigate();
  const [tab, setTab] = useState("team");      // 'team' (backend) | 'individual'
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
      nav(isTeam ? "/admin" : "/app", { replace: true });
    } catch (e) {
      setErr(e.message || "Login failed");
      setBusy(false);
    }
  }

  return (
    <div className="alg">
      {/* dark panel — slides left for Individual, right for Team */}
      <div className={"alg-dark " + (isTeam ? "right" : "left")}>
        <div className="alg-dark-in">
          <img src={logoImg} alt="Eurobond" className="alg-dlogo" />
          <h2>Eurobond Order Tracker</h2>
          <p>Material-wise SAP sales order tracking. Dashboards, orders, masters & live status — all in one place.</p>
        </div>
      </div>

      {/* form */}
      <div className="alg-form-wrap">
        <div className="alg-form">
          <Link to="/" className="alg-back"><ArrowLeft size={15} /> Back to portal</Link>

          <h1 className="alg-h1">Hey, welcome back 👋</h1>
          <p className="alg-sub">{isTeam ? "Sign in to the Order Tracker backend." : "Individual login — view your own orders."}</p>

          <div className="alg-tabs">
            <button className={isTeam ? "on" : ""} onClick={() => { setTab("team"); setErr(""); }}><Users size={15} /> Backend Team</button>
            <button className={!isTeam ? "on" : ""} onClick={() => { setTab("individual"); setErr(""); }}><User size={15} /> Individual</button>
          </div>

          <label className="alg-lab">Username</label>
          <input className="alg-inp" value={u} onChange={e => { setU(e.target.value); setErr(""); }}
            placeholder="Enter username" autoCapitalize="none" autoComplete="username" />

          <label className="alg-lab">Password</label>
          <div className="alg-pwrap">
            <input className="alg-inp" style={{ paddingRight: 46 }} type={show ? "text" : "password"} value={p}
              onChange={e => { setP(e.target.value); setErr(""); }}
              onKeyDown={e => e.key === "Enter" && submit()}
              placeholder="Enter password" autoComplete="current-password" />
            <button className="alg-eye" onClick={() => setShow(!show)} tabIndex={-1}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>

          {err && <div className="alg-err">{err}</div>}

          <button className="alg-btn" onClick={submit} disabled={busy}>
            {busy ? "Signing in…" : <>Sign In <ArrowRight size={18} /></>}
          </button>

          <p className="alg-note">Username + password — added under Admin → Users.</p>
        </div>
      </div>
    </div>
  );
}
