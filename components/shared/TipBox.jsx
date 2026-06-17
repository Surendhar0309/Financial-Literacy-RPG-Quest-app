const presets = {
  green: { bg: "rgba(16,185,129,.08)", border: "rgba(16,185,129,.2)", text: "#6ee7b7" },
  purple: { bg: "rgba(99,102,241,.08)", border: "rgba(99,102,241,.2)", text: "#a78bfa" },
};

export default function TipBox({ children, variant = "green" }) {
  const p = presets[variant] || presets.green;
  return (
    <div style={{ background: p.bg, borderRadius: 12, padding: "1rem", border: `1px solid ${p.border}` }}>
      <p style={{ margin: 0, color: p.text, fontSize: 13 }}>{children}</p>
    </div>
  );
}
