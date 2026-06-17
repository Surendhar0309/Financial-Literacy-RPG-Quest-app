import { useState } from "react";
import { GameHeader, SliderControl, TipBox } from "../shared/index.js";

export default function FICalculatorGame({ onClose }) {
  const [expenses, setExpenses] = useState(4000);
  const [savings, setSavings] = useState(1500);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [returnRate, setReturnRate] = useState(7);

  const annualExpenses = expenses * 12;
  const fiNumber = annualExpenses * 25;
  const annualSavings = savings * 12;
  const remaining = fiNumber - currentSavings;
  const yearsToFI = remaining > 0
    ? Math.log(fiNumber / currentSavings) / Math.log(1 + annualSavings / currentSavings + (returnRate / 100))
    : 0;

  const sliders = [
    { label: "Monthly Expenses ($)", val: expenses, set: setExpenses, min: 1000, max: 10000, step: 100 },
    { label: "Monthly Savings ($)", val: savings, set: setSavings, min: 100, max: 5000, step: 50 },
    { label: "Current Savings ($)", val: currentSavings, set: setCurrentSavings, min: 0, max: 500000, step: 5000 },
    { label: "Expected Return (%)", val: returnRate, set: setReturnRate, min: 4, max: 12, step: .5 },
  ];

  return (
    <div style={{ padding: "1.5rem", color: "#e2e8f0", fontFamily: "Georgia,serif" }}>
      <GameHeader title={"\u{1F525} FI Number Calculator"} onClose={onClose} />
      {sliders.map((s) => (
        <SliderControl
          key={s.label}
          label={s.label}
          displayValue={s.label.includes("%") ? `${s.val}%` : `$${s.val.toLocaleString()}`}
          value={s.val} onChange={s.set}
          min={s.min} max={s.max} step={s.step}
        />
      ))}
      <div style={{
        background: "rgba(245,200,66,.08)", borderRadius: 16, padding: "1.5rem",
        border: "1px solid rgba(245,200,66,.2)", textAlign: "center", marginBottom: 14,
      }}>
        <div style={{ color: "#64748b", fontSize: 13, marginBottom: 4 }}>Your FI Number</div>
        <div style={{ color: "#f5c842", fontSize: 36, fontWeight: "bold", marginBottom: 8 }}>${fiNumber.toLocaleString()}</div>
        <div style={{ color: "#94a3b8", fontSize: 13 }}>
          Estimated years to FI: <strong style={{ color: "#10b981" }}>
            {yearsToFI > 0 ? Math.round(yearsToFI) + " years" : "Already there! \u{1F389}"}
          </strong>
        </div>
      </div>
      <TipBox>
        {"\u{1F4A1}"} FI Number = Annual Expenses {"\u00D7"} 25. With a 4% withdrawal rate, your portfolio theoretically lasts indefinitely.
      </TipBox>
    </div>
  );
}
