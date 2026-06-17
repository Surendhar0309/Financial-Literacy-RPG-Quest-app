export default function GameHeader({ title, onClose, marginBottom = 20 }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom }}>
      <h2 style={{ color: "#f5c842", margin: 0 }}>{title}</h2>
      <button onClick={onClose} style={{
        background: "rgba(255,255,255,.08)", border: "none", color: "#94a3b8",
        borderRadius: 8, padding: "8px 14px", cursor: "pointer",
      }}>Close</button>
    </div>
  );
}
