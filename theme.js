export const C = {
  bg: "#080b14", surface: "#0d1220", card: "#111827",
  border: "rgba(255,255,255,0.07)", borderHover: "rgba(99,102,241,0.4)",
  gold: "#f5c842", goldDim: "#a88a20",
  purple: "#7c3aed", purpleLight: "#a78bfa", purpleDim: "#4c1d95",
  blue: "#3b82f6", green: "#10b981", red: "#ef4444", orange: "#f59e0b",
  text: "#e2e8f0", muted: "#64748b", subtle: "#94a3b8",
};

export const rarityColors = {
  common: { bg: "#e8f5e9", text: "#2e7d32", border: "#4caf50" },
  rare: { bg: "#e3f2fd", text: "#1565c0", border: "#2196f3" },
  epic: { bg: "#f3e5f5", text: "#6a1b9a", border: "#9c27b0" },
  legendary: { bg: "#fff8e1", text: "#e65100", border: "#ff9800" },
};

export const categoryColors = {
  tutorial: "#6366f1", saving: "#10b981", credit: "#f59e0b", debt: "#ef4444",
  investing: "#3b82f6", retirement: "#8b5cf6", taxes: "#059669",
  real_estate: "#dc2626", insurance: "#0891b2", budgeting: "#16a34a",
};

export function xpToNextLevel(level) { return 100 * (level + 1); }

export const pageStyle = {
  minHeight: "100vh", background: "#080b14", color: "#e2e8f0",
  fontFamily: "'Georgia',serif",
};

export const cardStyle = {
  background: "#111827", borderRadius: 16, padding: "1.5rem",
  border: "1px solid rgba(255,255,255,.07)", marginBottom: 16,
};

export const navBtnStyle = (active) => ({
  background: active ? "rgba(99,102,241,.18)" : "transparent",
  border: `1px solid ${active ? "rgba(99,102,241,.3)" : "transparent"}`,
  borderRadius: 9, padding: "9px 12px",
  color: active ? "#a78bfa" : "#64748b",
  cursor: "pointer", fontSize: 13, textAlign: "left", width: "100%",
  marginBottom: 3, display: "flex", alignItems: "center", gap: 9,
  transition: "all .15s",
});

export const statBadgeStyle = (color) => ({
  background: `${color}18`, border: `1px solid ${color}38`,
  borderRadius: 12, padding: "14px 10px", textAlign: "center",
});
