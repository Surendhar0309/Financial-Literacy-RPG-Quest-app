export default function PrimaryButton({ children, onClick, disabled, style: extra, fontSize = 17 }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      background: disabled ? "rgba(255,255,255,.1)" : "linear-gradient(135deg,#6366f1,#8b5cf6)",
      color: "#fff", border: "none", borderRadius: 12,
      padding: "14px", fontSize, cursor: disabled ? "not-allowed" : "pointer",
      width: "100%", fontWeight: "bold", letterSpacing: .5,
      ...extra,
    }}>
      {children}
    </button>
  );
}
