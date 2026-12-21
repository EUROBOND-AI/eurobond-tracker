import React, { useEffect, useState } from "react";
import { Users as UsersIcon, UserPlus, X } from "lucide-react";
import { api } from "../../lib/api.js";

const ROLES = [
  { v: "admin", l: "Admin" },
  { v: "depo", l: "Depo" },
  { v: "factory", l: "Factory" },
  { v: "sales", l: "Sales" },
  { v: "viewer", l: "Viewer" },
];

export default function Users() {
  const [users, setUsers] = useState([]);
  const [busy, setBusy] = useState(true);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null);

  function flash(m) { setToast(m); setTimeout(() => setToast(""), 2200); }

  async function load() {
    setBusy(true);
    try { const r = await api.usersList(); setUsers(r.users || []); }
    catch (e) { flash(e.message); }
    finally { setBusy(false); }
  }
  useEffect(() => { load(); }, []);

  async function del(u) {
    if (!confirm(`${u.name} delete cheyala?`)) return;
    try { await api.userDelete(u.id); flash("Deleted"); load(); }
    catch (e) { flash(e.message); }
  }
  async function reset(u) {
    const p = prompt(`${u.name} kotha password:`);
    if (!p) return;
    try { await api.userReset(u.id, p); flash("Password reset ayindi"); }
    catch (e) { flash(e.message); }
  }

  return (
    <div>
      <h2 className="adm-h2">Users</h2>

      <div className="adm-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ margin: 0, fontSize: 15, color: "var(--blue)", display: "flex", gap: 8, alignItems: "center" }}>
            <UsersIcon size={18} /> {users.length} Users
          </h3>
          <button className="btn-add" style={{ width: "auto", padding: "10px 16px" }} onClick={() => setModal({ mode: "add", user: {} })}>
            <UserPlus size={16} style={{ verticalAlign: -3, marginRight: 6 }} />Add User
          </button>
        </div>

        {busy ? <div className="loading"><div className="spin" />Loading...</div> : (
          <div className="ulist">
            {users.map(u => (
              <div className="urow" key={u.id}>
                <div className="uinfo">
                  <div className="uname">{u.name} {u.status === "suspended" && <span style={{ color: "#dc2626", fontSize: 11 }}>(suspended)</span>}</div>
                  <div className="umeta">@{u.username} {u.depot ? "· " + u.depot : ""} {u.phone ? "· " + u.phone : ""}</div>
                </div>
                <span className={"rolepill r-" + u.role}>{u.role}</span>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="mini m-edit" onClick={() => setModal({ mode: "edit", user: u })}>Edit</button>
                  <button className="mini m-reset" onClick={() => reset(u)}>Pwd</button>
                  <button className="mini m-del" onClick={() => del(u)}>Del</button>
                </div>
              </div>
            ))}
            {users.length === 0 && <div style={{ color: "#64748b", fontSize: 13, padding: 10 }}>No users yet.</div>}
          </div>
        )}
      </div>

      {modal && <UserModal modal={modal} onClose={() => setModal(null)} onSaved={() => { setModal(null); flash("Saved"); load(); }} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

function UserModal({ modal, onClose, onSaved }) {
  const isEdit = modal.mode === "edit";
  const u = modal.user || {};
  const [name, setName] = useState(u.name || "");
  const [username, setUsername] = useState(u.username || "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(u.role || "viewer");
  const [depot, setDepot] = useState(u.depot || "");
  const [phone, setPhone] = useState(u.phone || "");
  const [status, setStatus] = useState(u.status || "active");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function save() {
    setErr("");
    if (!name) { setErr("Name kavali"); return; }
    if (!isEdit && (!username || !password)) { setErr("Username & password kavali"); return; }
    setBusy(true);
    try {
      if (isEdit) await api.userUpdate({ id: u.id, name, role, depot, phone, status });
      else await api.userAdd({ name, username, password, role, depot, phone });
      onSaved();
    } catch (ex) { setErr(ex.message); setBusy(false); }
  }

  return (
    <div className="ov" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>{isEdit ? "Edit User" : "Add User"}</h3>
          <button className="tb-icon" style={{ background: "#f1f5f9", color: "#64748b" }} onClick={onClose}><X size={18} /></button>
        </div>
        {err && <div className="flash">{err}</div>}
        <label className="fl">Name</label>
        <input className="fi" value={name} onChange={e => setName(e.target.value)} />
        {!isEdit && <>
          <label className="fl">Username</label>
          <input className="fi" value={username} onChange={e => setUsername(e.target.value)} autoCapitalize="none" />
          <label className="fl">Password</label>
          <input className="fi" type="text" value={password} onChange={e => setPassword(e.target.value)} />
        </>}
        <label className="fl">Role</label>
        <select className="fi" value={role} onChange={e => setRole(e.target.value)}>
          {ROLES.map(r => <option key={r.v} value={r.v}>{r.l}</option>)}
        </select>
        <label className="fl">Depot (optional)</label>
        <input className="fi" value={depot} onChange={e => setDepot(e.target.value)} />
        <label className="fl">Phone (optional)</label>
        <input className="fi" value={phone} onChange={e => setPhone(e.target.value)} />
        {isEdit && <>
          <label className="fl">Status</label>
          <select className="fi" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </>}
        <button className="lg-btn" style={{ marginTop: 20 }} onClick={save} disabled={busy}>
          {busy ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}
