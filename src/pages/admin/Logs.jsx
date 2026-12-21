import React, { useEffect, useState } from "react";
import { api } from "../../lib/api.js";

export default function Logs() {
  const [rows, setRows] = useState([]);
  const [busy, setBusy] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try { const r = await api.logs(); setRows(r.logs || []); }
      catch (e) { setErr(e.message); }
      finally { setBusy(false); }
    })();
  }, []);

  return (
    <div>
      <h2 className="adm-h2">Activity Logs</h2>
      {err && <div className="err">{err}</div>}
      {busy ? <div className="loading"><div className="spin" />Loading...</div> : (
        <div className="adm-card">
          <div className="tbl-wrap">
            <table className="atbl">
              <thead><tr><th>User</th><th>Action</th><th>Detail</th><th>Time</th></tr></thead>
              <tbody>
                {rows.map((l, i) => (
                  <tr key={i}>
                    <td>{l.username}</td>
                    <td><span className="tag t-blue">{l.action}</span></td>
                    <td>{l.detail}</td>
                    <td className="mut">{(l.created_at || "").substring(0, 16)}</td>
                  </tr>
                ))}
                {rows.length === 0 && <tr><td colSpan={4} className="empty">No activity yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
