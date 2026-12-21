import React, { useState } from "react";
import { Search, Users, Boxes } from "lucide-react";
import { api } from "../../lib/api.js";

export default function Masters() {
  const [tab, setTab] = useState("customers");
  const [q, setQ] = useState("");
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function show() {
    setBusy(true); setErr(""); setRows([]);
    try {
      const r = tab === "customers" ? await api.customers(q) : await api.items(q);
      setRows(tab === "customers" ? r.customers : r.items);
    } catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  }

  function switchTab(t) { setTab(t); setRows([]); setQ(""); }

  return (
    <div>
      <h2 className="adm-h2">Masters</h2>

      <div className="mtabs">
        <button className={tab === "customers" ? "on" : ""} onClick={() => switchTab("customers")}><Users size={16} /> Customers</button>
        <button className={tab === "items" ? "on" : ""} onClick={() => switchTab("items")}><Boxes size={16} /> Items</button>
      </div>

      <div className="adm-card">
        <div className="search-row">
          <input value={q} onChange={e => setQ(e.target.value)} onKeyUp={e => e.key === "Enter" && show()}
            placeholder={tab === "customers" ? "Customer code / name" : "Item code / name"} />
          <button onClick={show} disabled={busy}>{busy ? "..." : <Search size={18} />}</button>
        </div>
      </div>

      {err && <div className="err">{err}</div>}
      {busy && <div className="loading"><div className="spin" />Loading...</div>}

      {rows.length > 0 && (
        <div className="adm-card" style={{ marginTop: 16 }}>
          <div className="adm-count">{rows.length} {tab}</div>
          <div className="tbl-wrap">
            <table className="atbl">
              {tab === "customers" ? (
                <>
                  <thead><tr><th>Code</th><th>Name</th><th>City</th><th>Phone</th></tr></thead>
                  <tbody>{rows.map((c, i) => (
                    <tr key={i}><td className="mono">{c.code}</td><td>{c.name}</td><td>{c.city}</td><td>{c.phone}</td></tr>
                  ))}</tbody>
                </>
              ) : (
                <>
                  <thead><tr><th>Item Code</th><th>Name</th></tr></thead>
                  <tbody>{rows.map((it, i) => (
                    <tr key={i}><td className="mono">{it.code}</td><td>{it.name}</td></tr>
                  ))}</tbody>
                </>
              )}
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
