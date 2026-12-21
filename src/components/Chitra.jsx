import React, { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";
import { api } from "../lib/api.js";

export default function Chitra() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "model", text: "Hi! Nenu Shradha 👋 Mee order status adagandi — SO number cheppandi (e.g. 44544)." },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);

  async function send() {
    const t = input.trim();
    if (!t || busy) return;
    setInput("");
    const next = [...msgs, { role: "user", text: t }];
    setMsgs(next);
    setBusy(true);
    try {
      const history = next.slice(-8).map(m => ({ role: m.role === "user" ? "user" : "model", text: m.text }));
      const r = await api.chitra(t, history.slice(0, -1));
      setMsgs(m => [...m, { role: "model", text: r.reply }]);
    } catch (e) {
      setMsgs(m => [...m, { role: "model", text: "Sorry, error. Malli try cheyandi." }]);
    } finally { setBusy(false); }
  }

  return (
    <>
      <button className="chitra-fab" onClick={() => setOpen(true)} aria-label="Shradha AI">
        <Bot size={24} />
      </button>

      {open && (
        <div className="chitra-ov" onClick={() => setOpen(false)}>
          <div className="chitra-panel" onClick={e => e.stopPropagation()}>
            <div className="chitra-head">
              <div className="chitra-title"><Sparkles size={18} /> Shradha AI</div>
              <button onClick={() => setOpen(false)}><X size={20} /></button>
            </div>
            <div className="chitra-body">
              {msgs.map((m, i) => (
                <div key={i} className={"cmsg " + (m.role === "user" ? "u" : "a")}>{m.text}</div>
              ))}
              {busy && <div className="cmsg a typing"><span /><span /><span /></div>}
              <div ref={endRef} />
            </div>
            <div className="chitra-input">
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && send()}
                placeholder="Order status adagandi..." />
              <button onClick={send} disabled={busy}><Send size={18} /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
