import { useState } from "react";
import { GameHeader, StatGrid, TipBox } from "../shared/index.js";

export default function DebtPayoffGame({ onClose }) {
  const [strategy, setStrategy] = useState("snowball");
  const debts = [
    { name: "Credit Card", balance: 3000, apr: 22, color: "#ef4444" },
    { name: "Auto Loan", balance: 12000, apr: 6, color: "#f59e0b" },
    { name: "Student Loan", balance: 30000, apr: 5, color: "#6366f1" },
  ];
  const snowOrder = [...debts].sort((a, b) => a.balance - b.balance);
  const avaOrder = [...debts].sort((a, b) => b.apr - a.apr);

  return (
    <div style={{ padding: "1.5rem", color: "#e2e8f0", fontFamily: "Georgia,serif" }}>
      <GameHeader title={"\u2603\uFE0F Debt Payoff Strategies"} onClose={onClose} />
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["snowball", "avalanche"].map((s) => (
          <button key={s} onClick={() => setStrategy(s)} style={{
            flex: 1,
            background: strategy === s ? (s === "snowball" ? "rgba(99,102,241,.25)" : "rgba(239,68,68,.25)") : "rgba(255,255,255,.04)",
            border: `1px solid ${strategy === s ? (s === "snowball" ? "#6366f1" : "#ef4444") : "rgba(255,255,255,.1)"}`,
            borderRadius: 10, padding: "10px", color: "#fff", cursor: "pointer", fontSize: 14,
            fontWeight: strategy === s ? "bold" : "normal",
          }}>
            {s === "snowball" ? "\u2744\uFE0F Snowball" : "\u{1F525} Avalanche"}
          </button>
        ))}
      </div>
      <div style={{ background: "rgba(255,255,255,.04)", borderRadius: 12, padding: "1rem", marginBottom: 14 }}>
        <div style={{ color: "#64748b", fontSize: 13, marginBottom: 12 }}>
          {strategy === "snowball"
            ? "Pay smallest balance first \u2192 psychological wins & momentum"
            : "Pay highest interest rate first \u2192 mathematically saves more money"}
        </div>
        {(strategy === "snowball" ? snowOrder : avaOrder).map((d, i) => (
          <div key={d.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 2 ? "1px solid rgba(255,255,255,.07)" : "none" }}>
            <div style={{ background: d.color, borderRadius: "50%", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: "bold", color: "#fff", flexShrink: 0 }}>{i + 1}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: "bold" }}>{d.name}</div>
              <div style={{ color: "#64748b", fontSize: 13 }}>${d.balance.toLocaleString()} @ {d.apr}% APR</div>
            </div>
            {i === 0 && <span style={{ background: "rgba(99,102,241,.2)", color: "#818cf8", fontSize: 12, padding: "2px 8px", borderRadius: 6 }}>Attack!</span>}
          </div>
        ))}
      </div>
      <div style={{ marginBottom: 12 }}>
        <StatGrid items={[
          { label: "Snowball Interest", value: "$11,500", color: "#a78bfa" },
          { label: "Avalanche Interest", value: "$10,200", color: "#f87171" },
        ]} columns={2} />
      </div>
      <TipBox>
        {"\u{1F4A1}"} Avalanche saves <strong>$1,300</strong> and finishes 2 months sooner. Snowball{"'"}s psychological wins help many people stay motivated. Choose what works for <em>you</em>.
      </TipBox>
    </div>
  );
}
