import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package } from "lucide-react";
import { api, auth } from "../lib/api.js";

export default function Login() {
  const nav = useNavigate();
  const [username, setU] = useState("");
  const [password, setP] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setErr("");
    if (!username || !password) { setErr("Username & password enter cheyandi"); return; }
    setBusy(true);
    try {
      const r = await api.login(username.trim(), password);
      auth.set(r.token, r.user);
      nav("/", { replace: true });
    } catch (ex) {
      setErr(ex.message || "Login fail");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-bg">
      <div className="login-card">
        <div className="login-head">
          <div className="login-logo"><Package size={30} /></div>
          <h1>Order Tracker</h1>
          <p>EUROBOND ACP</p>
        </div>
        <form className="login-body" onSubmit={submit}>
          {err && <div className="flash">{err}</div>}
          <div className="fld">
            <label>Username</label>
            <input value={username} onChange={e => setU(e.target.value)} autoCapitalize="none" autoComplete="username" placeholder="Your username" />
          </div>
          <div className="fld">
            <label>Password</label>
            <input type="password" value={password} onChange={e => setP(e.target.value)} autoComplete="current-password" placeholder="Your password" />
          </div>
          <button className="btn-primary" disabled={busy}>{busy ? "Signing in..." : "Sign In"}</button>
        </form>
      </div>
    </div>
  );
}
