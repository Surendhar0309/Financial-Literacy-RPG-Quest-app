import { useState } from "react";
import { GameHeader, SliderControl, StatGrid, TipBox } from "../shared/index.js";

const BRACKETS = [
  { min: 0, max: 11000, rate: .10 },
  { min: 11000, max: 44725, rate: .12 },
  { min: 44725, max: 95375, rate: .22 },
  { min: 95375, max: 200000, rate: .24 },
];

function computeTax(income) {
  let total = 0;
  const items = BRACKETS.map((b) => {
    if (income <= b.min) return { ...b, taxable: 0, tax: 0 };
    const taxable = Math.min(income, b.max) - b.min;
    const tax = taxable * b.rate;
    total += tax;
    return { ...b, taxable, tax };
  });
  return { breakdown: items, taxTotal: total, effectiveRate: (total / income) * 100 };
}

export default function TaxBracketGame({ onClose }) {
  const [income, setIncome] = useState(60000);
  const { breakdown, taxTotal, effectiveRate } = computeTax(income);

  return (
    <div style={{ padding: "1.5rem", color: "#e2e8f0", fontFamily: "Georgia,serif" }}>
      <GameHeader title={"\u{1F5FC} Tax Bracket Visualizer"} onClose={onClose} />
      <SliderControl
        label="Annual Income" displayValue={`$${income.toLocaleString()}`}
        value={income} onChange={setIncome}
        min={10000} max={200000} step={1000}
        style={{ marginBottom: 18 }}
      />
      <div style={{ marginBottom: 16 }}>
        {breakdown.map((b, i) => {
          if (b.taxable <= 0) return null;
          const pct = (b.taxable / income) * 100;
          return (
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                <span style={{ color: "#94a3b8" }}>{Math.round(b.rate * 100)}% bracket (${b.min.toLocaleString()}\u2013${b.max === 200000 ? "200K+" : b.max.toLocaleString()})</span>
                <span style={{ color: "#e2e8f0" }}>Tax: ${Math.round(b.tax).toLocaleString()}</span>
              </div>
              <div style={{ background: "rgba(255,255,255,.08)", borderRadius: 4, height: 10 }}>
                <div style={{ background: `hsl(${220 + i * 20},80%,60%)`, borderRadius: 4, height: "100%", width: `${pct}%`, transition: "width .3s" }} />
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginBottom: 14 }}>
        <StatGrid items={[
          { label: "Total Tax", value: `$${Math.round(taxTotal).toLocaleString()}`, color: "#ef4444" },
          { label: "Effective Rate", value: `${effectiveRate.toFixed(1)}%`, color: "#f59e0b" },
          { label: "Take-Home", value: `$${Math.round(income - taxTotal).toLocaleString()}`, color: "#10b981" },
        ]} />
      </div>
      <TipBox variant="purple">
        {"\u{1F4A1}"} Common myth busted: Moving into a higher bracket does NOT mean all your income is taxed at that rate {"\u2014"} only the dollars above the threshold are taxed at the higher rate.
      </TipBox>
    </div>
  );
}
