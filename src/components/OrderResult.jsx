import React from "react";
import { Check, Circle, MoreHorizontal, Package } from "lucide-react";

const STAGE_ICON = {
  done: <Check size={15} />,
  current: <span style={{ fontSize: 18, lineHeight: 0 }}>•</span>,
  soon: <MoreHorizontal size={15} />,
  pending: <Circle size={13} />,
};

export default function OrderResult({ data }) {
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
          {data.materials.map((m, i) => (
            <div className="mat" key={i}>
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
          ))}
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
