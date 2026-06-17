export default function SectionHeader({ title, subtitle, marginBottom = 22 }) {
  return (
    <div style={{ marginBottom }}>
      <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: subtitle ? 4 : 0 }}>{title}</h1>
      {subtitle && <p style={{ color: "#64748b", margin: 0 }}>{subtitle}</p>}
    </div>
  );
}
