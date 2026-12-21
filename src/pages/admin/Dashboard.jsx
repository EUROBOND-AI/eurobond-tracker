import React, { useEffect, useState } from "react";
import { Package, CircleDot, CheckCircle2, IndianRupee, Truck, Clock, ArrowUpRight, RefreshCw } from "lucide-react";
import { api } from "../../lib/api.js";

export default function Dashboard() {
  const [d, setD] = useState(null);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");

  const load = async () => {
    setBusy(true); setErr("");
    try { setD(await api.dashboard()); }
    catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  };
  useEffect(() => { load(); }, []);

  if (busy) return <div style={{ padding: 70, textAlign: "center", color: "var(--muted)", fontWeight: 600 }}>Loading dashboard…</div>;
  if (err) return <div style={{ padding: 24, color: "#dc2626", fontWeight: 600 }}>{err}</div>;

  const s = d.stats;
  const now = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });

  const cards = [
    { label: "Open Orders", value: s.open, hint: "currently in process", glow: "var(--c-amber)", ic: <CircleDot size={18} /> },
    { label: "Closed Orders", value: s.closed, hint: "fully dispatched", glow: "var(--c-green)", ic: <CheckCircle2 size={18} /> },
    { label: "Dispatched Items", value: s.matDispatched, hint: "material lines sent", glow: "var(--c-cyan)", ic: <Truck size={18} /> },
    { label: "Pending Items", value: s.matPending, hint: "in production / pending", glow: "var(--c-red)", ic: <Clock size={18} /> },
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <h1 className="page-title">Order Dashboard</h1>
          <div style={{ color: "var(--muted)", fontSize: 13, marginTop: 3 }}>Live from SAP — recent 50 orders · {now}</div>
        </div>
        <button className="btn btn-ghost" onClick={load} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      {/* KPI row — first card is the gradient hero */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 16, marginBottom: 22 }}>
        <div className="hero-stat">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ fontSize: 13, fontWeight: 700, opacity: .9 }}>Total Orders</div>
            <span className="hero-ic"><Package size={18} /></span>
          </div>
          <div className="hero-v">{s.total}</div>
          <div className="hero-sub">₹{Number(s.value).toLocaleString("en-IN")} total value</div>
        </div>

        {cards.map((k, i) => (
          <div className="stat-card" key={i}>
            <span className="glow" style={{ background: k.glow }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div className="stat-label">{k.label}</div>
              <span style={{ color: k.glow }}>{k.ic}</span>
            </div>
            <div className="stat-value">{k.value}</div>
            <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 3 }}>{k.hint}</div>
          </div>
        ))}
      </div>

      {/* recent orders */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 17, fontWeight: 800 }}>Recent Orders</h3>
      </div>
      <div className="table-wrap">
        <table className="grid">
          <thead><tr><th>Order #</th><th>Customer</th><th>Date</th><th>Value</th><th>Status</th></tr></thead>
          <tbody>
            {d.recent.map((o, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 700, color: "var(--navy)" }}>{o.docnum}</td>
                <td>{o.customer}</td>
                <td>{o.date}</td>
                <td>₹{Number(o.total).toLocaleString("en-IN")}</td>
                <td>
                  <span style={{
                    padding: "4px 11px", borderRadius: 20, fontSize: 11.5, fontWeight: 700,
                    background: o.status === "Closed" ? "var(--c-green-bg)" : "var(--c-amber-bg)",
                    color: o.status === "Closed" ? "#0a7d55" : "#b4780a",
                  }}>{o.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
