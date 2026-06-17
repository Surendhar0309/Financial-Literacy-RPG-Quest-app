import { useState } from "react";
import { GameHeader, StatGrid, TipBox } from "../shared/index.js";

export default function CompoundInterestGame({ onClose }) {
  const [principal, setPrincipal] = useState(5000);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(30);
  const [monthly, setMonthly] = useState(200);

  const finalAmount = principal * Math.pow(1 + rate / 100, years) + monthly * 12 * ((Math.pow(1 + rate / 100, years) - 1) / (rate / 100));
  const totalContrib = principal + monthly * 12 * years;
  const totalGrowth = finalAmount - totalContrib;

  const sliders = [
    { label: "Starting Amount", value: `$${principal.toLocaleString()}`, key: "principal", min: 1000, max: 50000, step: 500, val: principal, set: setPrincipal },
    { label: "Annual Return (%)", value: `${rate}%`, key: "rate", min: 1, max: 15, step: .5, val: rate, set: setRate },
    { label: "Years", value: `${years} yrs`, key: "years", min: 5, max: 40, step: 1, val: years, set: setYears },
    { label: "Monthly Contribution", value: `$${monthly}/mo`, key: "monthly", min: 0, max: 2000, step: 50, val: monthly, set: setMonthly },
  ];

  return (
    <div style={{ padding: "1.5rem", color: "#e2e8f0", fontFamily: "Georgia,serif" }}>
      <GameHeader title={"\u{1F3B0} Interest Rate Roulette"} onClose={onClose} marginBottom={22} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 22 }}>
        {sliders.map((c) => (
          <div key={c.key} style={{ background: "rgba(255,255,255,.04)", borderRadius: 12, padding: "1rem" }}>
            <div style={{ color: "#64748b", fontSize: 12, marginBottom: 4 }}>{c.label}</div>
            <div style={{ color: "#f5c842", fontSize: 20, fontWeight: "bold", marginBottom: 8 }}>{c.value}</div>
            <input type="range" min={c.min} max={c.max} step={c.step} value={c.val} onChange={(e) => c.set(Number(e.target.value))} style={{ width: "100%", accentColor: "#6366f1" }} />
          </div>
        ))}
      </div>
      <div style={{ background: "rgba(99,102,241,.12)", borderRadius: 16, padding: "1.5rem", border: "1px solid rgba(99,102,241,.25)", marginBottom: 14 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ color: "#94a3b8", fontSize: 13, marginBottom: 4 }}>Final Portfolio Value</div>
          <div style={{ color: "#f5c842", fontSize: 40, fontWeight: "bold" }}>${Math.round(finalAmount).toLocaleString()}</div>
        </div>
        <div style={{ marginTop: 16 }}>
          <StatGrid items={[
            { label: "Total Contributed", value: `$${Math.round(totalContrib).toLocaleString()}`, color: "#60a5fa" },
            { label: "Investment Growth", value: `$${Math.round(totalGrowth).toLocaleString()}`, color: "#10b981" },
          ]} columns={2} />
        </div>
      </div>
      <TipBox>
        {"\u{1F4A1}"} Rule of 72: At {rate}% return, your money doubles every <strong>{Math.round(72 / rate)} years</strong>. Starting 10 years earlier would add ~<strong>${Math.round(finalAmount * .55).toLocaleString()}</strong> more!
      </TipBox>
    </div>
  );
}
