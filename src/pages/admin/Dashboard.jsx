import React, { useEffect, useState } from "react";
import { Package, CircleDot, CheckCircle2, IndianRupee, Truck, Clock } from "lucide-react";
import { api } from "../../lib/api.js";

export default function Dashboard() {
  const [d, setD] = useState(null);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try { setD(await api.dashboard()); }
      catch (e) { setErr(e.message); }
      finally { setBusy(false); }
    })();
  }, []);

  if (busy) return <div className="loading"><div className="spin" />Loading dashboard...</div>;
  if (err) return <div className="err">{err}</div>;

  const s = d.stats;
  const cards = [
    { label: "Total Orders", value: s.total, icon: <Package size={22} />, c: "c-blue" },
    { label: "Open Orders", value: s.open, icon: <CircleDot size={22} />, c: "c-amber" },
    { label: "Closed Orders", value: s.closed, icon: <CheckCircle2 size={22} />, c: "c-green" },
    { label: "Order Value", value: "₹" + Number(s.value).toLocaleString("en-IN"), icon: <IndianRupee size={22} />, c: "c-purple" },
    { label: "Dispatched Items", value: s.matDispatched, icon: <Truck size={22} />, c: "c-green" },
    { label: "Pending Items", value: s.matPending, icon: <Clock size={22} />, c: "c-red" },
  ];

  return (
    <div>
      <h2 className="adm-h2">Dashboard</h2>
      <p className="adm-note">Recent 50 orders overview (live from SAP)</p>

      <div className="kpi-grid">
        {cards.map((k, i) => (
          <div className={"kpi " + k.c} key={i}>
            <div className="kpi-ic">{k.icon}</div>
            <div>
              <div className="kpi-v">{k.value}</div>
              <div className="kpi-l">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="adm-h3">Recent Orders</h3>
      <div className="adm-card">
        <div className="tbl-wrap">
          <table className="atbl">
            <thead><tr><th>Order #</th><th>Customer</th><th>Date</th><th>Value</th><th>Status</th></tr></thead>
            <tbody>
              {d.recent.map((o, i) => (
                <tr key={i}>
                  <td className="mono">{o.docnum}</td>
                  <td>{o.customer}</td>
                  <td>{o.date}</td>
                  <td>₹{Number(o.total).toLocaleString("en-IN")}</td>
                  <td><span className={"tag " + (o.status === "Closed" ? "t-green" : "t-amber")}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
