import { useState } from "react";
import { GameHeader, SliderControl, ProgressBar } from "../shared/index.js";

export default function BudgetBalancerGame({ onClose }) {
  const income = 3500;
  const [housing, setHousing] = useState(1100);
  const [food, setFood] = useState(400);
  const [transport, setTransport] = useState(350);
  const [savings, setSavings] = useState(500);
  const [entertainment, setEntertainment] = useState(200);
  const total = housing + food + transport + savings + entertainment;
  const remaining = income - total;
  const balanced = Math.abs(remaining) < 50;

  const categories = [
    { label: "\u{1F3E0} Housing", value: housing, set: setHousing, max: 2000, step: 50, rec: "25-35%" },
    { label: "\u{1F354} Food", value: food, set: setFood, max: 800, step: 25, rec: "10-15%" },
    { label: "\u{1F697} Transport", value: transport, set: setTransport, max: 800, step: 25, rec: "15-20%" },
    { label: "\u{1F4B0} Savings", value: savings, set: setSavings, max: 1000, step: 50, rec: "15-20%" },
    { label: "\u{1F3AE} Entertainment", value: entertainment, set: setEntertainment, max: 600, step: 25, rec: "5-10%" },
  ];

  return (
    <div style={{ padding: "1.5rem", color: "#e2e8f0", fontFamily: "Georgia,serif" }}>
      <GameHeader title={"\u2696\uFE0F Budget Balancer"} onClose={onClose} marginBottom={22} />
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ color: "#94a3b8", fontSize: 13 }}>Monthly Income</div>
        <div style={{ color: "#f5c842", fontSize: 32, fontWeight: "bold" }}>${income.toLocaleString()}</div>
        <div style={{ color: remaining >= 0 ? "#10b981" : "#ef4444", fontSize: 18, fontWeight: "bold" }}>
          {remaining >= 0 ? `$${remaining} remaining` : `$${Math.abs(remaining)} over budget!`}
        </div>
        <div style={{ marginTop: 8 }}>
          <ProgressBar value={Math.min(100, (total / income) * 100)} color={remaining >= 0 ? "#10b981" : "#ef4444"} height={8} />
        </div>
      </div>
      {categories.map((item) => (
        <SliderControl
          key={item.label}
          label={
            <span style={{ display: "flex", justifyContent: "space-between", width: "100%" }}>
              <span style={{ fontSize: 13 }}>{item.label}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ color: "#64748b", fontSize: 11 }}>Rec: {item.rec}</span>
                <span style={{ color: "#f5c842", fontWeight: "bold", minWidth: 70, textAlign: "right" }}>${item.value}/mo</span>
              </span>
            </span>
          }
          displayValue=""
          value={item.value} onChange={item.set}
          min={0} max={item.max} step={item.step}
        />
      ))}
      {balanced && (
        <div style={{ background: "rgba(16,185,129,.12)", borderRadius: 12, padding: "1rem", border: "1px solid #10b981", textAlign: "center" }}>
          <div style={{ fontSize: 22, marginBottom: 4 }}>{"\u{1F389}"}</div>
          <p style={{ margin: 0, color: "#6ee7b7", fontWeight: "bold" }}>Budget balanced! Saving rate: {Math.round((savings / income) * 100)}%</p>
        </div>
      )}
    </div>
  );
}
