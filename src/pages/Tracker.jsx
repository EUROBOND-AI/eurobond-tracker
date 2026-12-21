import React, { useState } from "react";
import { Search, Check, Circle, MoreHorizontal, Package } from "lucide-react";
import Shell from "../components/Shell.jsx";
import { api } from "../lib/api.js";

const STAGE_ICON = {
  done: <Check size={15} />,
  current: <span style={{ fontSize: 18, lineHeight: 0 }}>•</span>,
  soon: <MoreHorizontal size={15} />,
  pending: <Circle size={13} />,
};

export default function Tracker() {
  const [so, setSo] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [data, setData] = useState(null);

  async function track() {
    const v = so.trim();
    if (!v) return;
    setBusy(true); setErr(""); setData(null);
    try {
      const r = await api.trackOrder(v);
      setData(r);
    } catch (ex) {
      setErr(ex.message || "Error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Shell>
      <div className="page">
        <div className="search-card">
          <h2>Track your order</h2>
          <div className="sub">Sales Order number enter chesi status chudandi</div>
          <div className="search-row">
            <input
              value={so}
              onChange={e => setSo(e.target.value)}
              onKeyUp={e => e.key === "Enter" && track()}
              inputMode="numeric"
              placeholder="SO Number (e.g. 133701)"
            />
            <button onClick={track} disabled={busy}>{busy ? "..." : <Search size={18} />}</button>
          </div>
        </div>

        {busy && <div className="loading"><div className="spin" />Tracking order...</div>}
        {err && <div className="err">{err}</div>}

        {data && <Result data={data} />}
      </div>
    </Shell>
  );
}

function Result({ data }) {
  const o = data.order;
  const p = data.progress || { total: 0, delivered: 0, pct: 0 };
  return (
    <>
      <div className="osum">
        <div className="onum">Order #{o.docnum}</div>
        <div className="ocust">{o.customer}</div>
        <div className="ometa">
          <span className="chip">Date <b>{o.date || "-"}</b></span>
          {o.total ? <span className="chip">Value <b>₹{Number(o.total).toLocaleString("en-IN")}</b></span> : null}
          {o.sqm ? <span className="chip">Sq.Mtr <b>{o.sqm}</b></span> : null}
          {o.sheets ? <span className="chip">Sheets <b>{o.sheets}</b></span> : null}
        </div>
        <span className={"badge " + (o.status === "Closed" ? "b-closed" : "b-open")}>
          {o.status === "Closed" ? "Fulfilled" : "In Progress"}
        </span>
        <div className="oprog">
          <div className="ptxt"><span>Materials dispatched</span><span>{p.delivered}/{p.total}</span></div>
          <div className="pbar"><span style={{ width: p.pct + "%" }} /></div>
        </div>
      </div>

      {data.materials && data.materials.length > 0 && (
        <>
          <div className="sec-title">Materials ({data.materials.length})</div>
          {data.materials.map((m, i) => <Mat key={i} m={m} />)}
        </>
      )}

      <div className="sec-title">Order Journey</div>
      <div className="tl">
        {data.stages.map((s, i) => (
          <div className={"step" + (s.status === "soon" ? " soon" : "")} key={i}>
            <div className="rail">
              <div className={"dot d-" + s.status}>{STAGE_ICON[s.status]}</div>
              <div className={"vline " + (s.status === "done" ? "done" : "")} />
            </div>
            <div className="sbody">
              <div className="stitle">{s.title}</div>
              <div className="sdesc">{s.desc}</div>
              {s.date && <div className="sdate">{s.date}</div>}
              {s.status === "soon" && <span className="soonbadge">COMING SOON</span>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Mat({ m }) {
  return (
    <div className="mat">
      <div className="mat-top">
        <div>
          <div className="mat-item"><Package size={14} style={{ verticalAlign: -2, marginRight: 5 }} />{m.item}</div>
          {m.desc && <div className="mat-desc">{m.desc}</div>}
        </div>
        <span className={"mat-stage st-" + m.stage}>{m.stageLabel}</span>
      </div>
      <div className="mat-qty">
        <span>Qty <b>{m.qty}</b></span>
        <span>Dispatched <b>{m.delivered}</b></span>
        <span>Pending <b>{m.pending}</b></span>
      </div>
      <div className="mat-pbar"><span className={"fill-" + m.stage} style={{ width: m.pct + "%" }} /></div>
    </div>
  );
}
