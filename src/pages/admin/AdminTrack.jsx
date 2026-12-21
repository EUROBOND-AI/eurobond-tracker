import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import OrderResult from "../../components/OrderResult.jsx";
import { api } from "../../lib/api.js";

export default function AdminTrack() {
  const [sp] = useSearchParams();
  const [so, setSo] = useState(sp.get("so") || "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [data, setData] = useState(null);

  async function track(val) {
    const v = (val ?? so).trim();
    if (!v) return;
    setBusy(true); setErr(""); setData(null);
    try { setData(await api.trackOrder(v)); }
    catch (e) { setErr(e.message); }
    finally { setBusy(false); }
  }

  useEffect(() => {
    const q = sp.get("so");
    if (q) { setSo(q); track(q); }
    // eslint-disable-next-line
  }, []);

  return (
    <div>
      <h2 className="adm-h2">Track Order</h2>
      <div className="adm-card">
        <div className="search-row">
          <input value={so} onChange={e => setSo(e.target.value)}
            onKeyUp={e => e.key === "Enter" && track()}
            inputMode="numeric" placeholder="SO Number (e.g. 44544)" />
          <button onClick={() => track()} disabled={busy}>{busy ? "..." : <Search size={18} />}</button>
        </div>
      </div>

      {busy && <div className="loading"><div className="spin" />Tracking...</div>}
      {err && <div className="err">{err}</div>}
      {data && <OrderResult data={data} />}
    </div>
  );
}
