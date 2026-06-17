import { useState } from "react";
import { GameHeader, StatGrid } from "../shared/index.js";

const EVENTS = [
  { return: .12, event: "Bull market! Tech sector surging.", type: "good" },
  { return: .08, event: "Steady growth. Economy expanding.", type: "good" },
  { return: -.15, event: "Recession! Market drops sharply.", type: "bad" },
  { return: .20, event: "Recovery! Markets bounce back strong.", type: "great" },
  { return: .05, event: "Slow year. Inflation concerns.", type: "neutral" },
  { return: .15, event: "Bull run! Record highs.", type: "good" },
  { return: -.08, event: "Correction! Markets pull back.", type: "bad" },
  { return: .10, event: "Recovery. Strong earnings season.", type: "good" },
  { return: .18, event: "Strong year! Everything up.", type: "great" },
  { return: .12, event: "Solid finish. Markets close strong.", type: "good" },
];

const ACTION_BUTTONS = [
  { choice: "sell", label: "\u{1F630} Panic Sell", bg: "rgba(239,68,68,.15)", border: "#ef4444", color: "#f87171" },
  { choice: "stay", label: "\u{1F9D8} Stay In", bg: "rgba(99,102,241,.15)", border: "#6366f1", color: "#818cf8" },
  { choice: "buy", label: "\u{1F4AA} Buy More", bg: "rgba(16,185,129,.15)", border: "#10b981", color: "#6ee7b7" },
];

export default function StockSimulatorGame({ onClose }) {
  const [portfolio, setPortfolio] = useState(10000);
  const [year, setYear] = useState(0);
  const [log, setLog] = useState([]);

  function advance(choice) {
    if (year >= EVENTS.length) return;
    const ev = EVENTS[year];
    let newP, outcome;
    if (choice === "stay") { newP = portfolio * (1 + ev.return); outcome = `${ev.return >= 0 ? "+" : ""}${Math.round(ev.return * 100)}% \u2192 $${Math.round(newP).toLocaleString()}`; }
    else if (choice === "sell") { newP = 0; outcome = `Sold all. Cash: $${Math.round(portfolio).toLocaleString()}`; }
    else { newP = (portfolio + 1000) * (1 + ev.return); outcome = `Bought +$1K. ${ev.return >= 0 ? "+" : ""}${Math.round(ev.return * 100)}% \u2192 $${Math.round(newP).toLocaleString()}`; }
    setPortfolio(newP);
    setLog((p) => [...p, { year: year + 1, event: ev.event, type: ev.type, choice, outcome }]);
    setYear((y) => y + 1);
  }

  const currentEvent = year < EVENTS.length ? EVENTS[year] : null;
  const gain = portfolio - 10000;

  return (
    <div style={{ padding: "1.5rem", color: "#e2e8f0", fontFamily: "Georgia,serif" }}>
      <GameHeader title={"\u{1F4CA} Stock Market Survivor"} onClose={onClose} marginBottom={18} />
      <div style={{ marginBottom: 18 }}>
        <StatGrid items={[
          { label: "Year", value: `${year}/10`, color: "#f5c842" },
          { label: "Portfolio", value: `$${Math.round(portfolio).toLocaleString()}`, color: "#60a5fa" },
          { label: "Total Gain", value: `${gain >= 0 ? "+" : ""}$${Math.abs(Math.round(gain)).toLocaleString()}`, color: gain >= 0 ? "#10b981" : "#ef4444" },
        ]} />
      </div>
      {year < 10 && currentEvent && (
        <div>
          <div style={{
            background: currentEvent.type === "bad" ? "rgba(239,68,68,.12)" : currentEvent.type === "great" ? "rgba(16,185,129,.12)" : "rgba(99,102,241,.12)",
            borderRadius: 12, padding: "1.25rem", marginBottom: 14,
            border: `1px solid ${currentEvent.type === "bad" ? "#ef4444" : currentEvent.type === "great" ? "#10b981" : "#6366f1"}`,
          }}>
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 4 }}>Year {year + 1} Market News:</div>
            <p style={{ margin: 0, fontSize: 15, fontWeight: "bold" }}>{currentEvent.event}</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {ACTION_BUTTONS.map((b) => (
              <button key={b.choice} onClick={() => advance(b.choice)} style={{
                flex: 1, background: b.bg, border: `1px solid ${b.border}`,
                borderRadius: 10, padding: "11px", color: b.color,
                cursor: "pointer", fontSize: 13, fontWeight: "bold",
              }}>
                {b.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {year === 10 && (
        <div style={{
          textAlign: "center", padding: "1.5rem",
          background: gain >= 0 ? "rgba(16,185,129,.12)" : "rgba(239,68,68,.12)",
          borderRadius: 12, border: `1px solid ${gain >= 0 ? "#10b981" : "#ef4444"}`,
        }}>
          <div style={{ fontSize: 44, marginBottom: 8 }}>{gain > 5000 ? "\u{1F3C6}" : gain > 0 ? "\u2705" : "\u{1F4DA}"}</div>
          <h3 style={{ color: "#f5c842", marginBottom: 6 }}>Simulation Complete!</h3>
          <p style={{ color: "#94a3b8", margin: 0 }}>Final: ${Math.round(portfolio).toLocaleString()} | {gain >= 0 ? "Gain" : "Loss"}: ${Math.abs(Math.round(gain)).toLocaleString()}</p>
        </div>
      )}
      {log.length > 0 && (
        <div style={{ marginTop: 14, maxHeight: 160, overflowY: "auto" }}>
          {log.slice(-4).map((e, i) => (
            <div key={i} style={{ fontSize: 12, color: "#64748b", padding: "4px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
              Y{e.year}: {e.choice.toUpperCase()} \u2014 {e.outcome}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
