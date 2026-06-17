export default function ProgressBar({ value, color = "#6366f1", height = 6, trackColor = "rgba(255,255,255,.08)" }) {
  return (
    <div style={{ background: trackColor, borderRadius: 4, height }}>
      <div style={{
        background: color, borderRadius: 4, height: "100%",
        width: `${Math.min(100, Math.max(0, value))}%`,
        transition: "width .3s",
      }} />
    </div>
  );
}
