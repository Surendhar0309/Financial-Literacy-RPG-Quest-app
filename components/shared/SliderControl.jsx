export default function SliderControl({ label, displayValue, value, onChange, min, max, step, style: wrapStyle }) {
  return (
    <div style={{ marginBottom: 14, ...wrapStyle }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        <span style={{ color: "#94a3b8", fontSize: 13 }}>{label}</span>
        <span style={{ color: "#f5c842", fontWeight: "bold" }}>{displayValue}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step}
        value={value} onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: "#6366f1" }}
      />
    </div>
  );
}
