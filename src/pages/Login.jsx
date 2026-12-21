import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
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

  return (
    <div className="mlg">
      <div className="mlg-inner">
        <img src={logoImg} alt="Eurobond" className="mlg-logo" />
        <h1 className="mlg-title">Order Tracker</h1>
        <p className="mlg-tag">Track every order, material by material.</p>

        <div className="mlg-seg">
          <button className={!isTeam ? "on" : ""} onClick={() => { setTab("app"); setErr(""); }}>App User</button>
          <button className={isTeam ? "on" : ""} onClick={() => { setTab("team"); setErr(""); }}>Admin</button>
          <span className="mlg-pill" style={{ left: isTeam ? "50%" : "4px" }} />
        </div>

        <div className="mlg-form">
          <input className="mlg-inp" value={u} onChange={e => { setU(e.target.value); setErr(""); }}
            placeholder="Username" autoCapitalize="none" autoComplete="username" />
          <div className="mlg-pwrap">
            <input className="mlg-inp" style={{ paddingRight: 46 }} type={show ? "text" : "password"} value={p}
              onChange={e => { setP(e.target.value); setErr(""); }}
              onKeyDown={e => e.key === "Enter" && submit()}
              placeholder="Password" autoComplete="current-password" />
            <button className="mlg-eye" onClick={() => setShow(!show)} tabIndex={-1}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>

          {err && <div className="mlg-err">{err}</div>}

          <button className="mlg-btn" onClick={submit} disabled={busy}>
            {busy ? "Signing in…" : <>Sign In <ArrowRight size={18} /></>}
          </button>
        </div>

        <div className="mlg-foot">EUROBOND ACP · Secure Login</div>
      </div>
    </div>
  );
}
