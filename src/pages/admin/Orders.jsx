import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Filter, Eye } from "lucide-react";
import { api } from "../../lib/api.js";

export default function Orders() {
  const nav = useNavigate();
  const [f, setF] = useState({ status: "", customer: "", from: "", to: "" });
  const [rows, setRows] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function show() {
    setBusy(true); setErr(""); setRows(null);
    try {
      const clean = Object.fromEntries(Object.entries(f).filter(([, v]) => v));
      const r = await api.ordersList({ ...clean, limit: 100 });
      setRows(r.orders);
    } catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  }

  const set = (k, v) => setF(s => ({ ...s, [k]: v }));

  return (
    <div>
      <h2 className="adm-h2">Orders</h2>
      <p className="adm-note">Filter chesi Show button nokkandi</p>

      <div className="adm-card">
        <div className="filt">
          <div className="filt-f">
            <label>Status</label>
            <select value={f.status} onChange={e => set("status", e.target.value)}>
              <option value="">All</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div className="filt-f">
            <label>Customer</label>
            <input value={f.customer} onChange={e => set("customer", e.target.value)} placeholder="Code / name" />
          </div>
          <div className="filt-f">
            <label>From</label>
            <input type="date" value={f.from} onChange={e => set("from", e.target.value)} />
          </div>
          <div className="filt-f">
            <label>To</label>
            <input type="date" value={f.to} onChange={e => set("to", e.target.value)} />
          </div>
          <button className="filt-show" onClick={show} disabled={busy}>
            <Filter size={16} /> {busy ? "..." : "Show"}
          </button>
        </div>
      </div>

      {err && <div className="err">{err}</div>}
      {busy && <div className="loading"><div className="spin" />Loading...</div>}

      {rows && (
        <div className="adm-card" style={{ marginTop: 16 }}>
          <div className="adm-count">{rows.length} orders</div>
          <div className="tbl-wrap">
            <table className="atbl">
              <thead><tr><th>Order #</th><th>Customer</th><th>Date</th><th>Value</th><th>Status</th><th>Track</th></tr></thead>
              <tbody>
                {rows.map((o, i) => (
                  <tr key={i}>
                    <td className="mono">{o.docnum}</td>
                    <td>{o.customer}</td>
                    <td>{o.date}</td>
                    <td>₹{Number(o.total).toLocaleString("en-IN")}</td>
                    <td><span className={"tag " + (o.status === "Closed" ? "t-green" : "t-amber")}>{o.status}</span></td>
                    <td><button className="eye-btn" onClick={() => nav("/admin/track?so=" + o.docnum)}><Eye size={16} /></button></td>
                  </tr>
                ))}
                {rows.length === 0 && <tr><td colSpan={6} className="empty">No orders found.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
