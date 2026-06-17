export default function StatGrid({ items, columns = 3 }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${columns},1fr)`, gap: 10 }}>
      {items.map((s) => (
        <div key={s.label} style={{
          background: "rgba(255,255,255,.05)", borderRadius: 10,
          padding: "12px", textAlign: "center",
        }}>
          <div style={{ color: "#64748b", fontSize: 11, marginBottom: 3 }}>{s.label}</div>
          <div style={{ color: s.color || "#f5c842", fontSize: s.fontSize || 20, fontWeight: "bold" }}>{s.value}</div>
        </div>
      ))}
    </div>
  );
}
