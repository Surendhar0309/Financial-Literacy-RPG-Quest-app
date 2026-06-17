import { ProgressBar } from "./shared/index.js";

export default function DailyChallenges({ gameState }) {
  const challenges = [
    { id: "dc1", title: "Daily Dose of Learning", desc: "Complete one educational quest", icon: "\u{1F4DA}", xp: 50, gold: 25, done: gameState.completedQuests.length > 0 },
    { id: "dc2", title: "Budget Check", desc: "Review your financial stats dashboard", icon: "\u{1F4B0}", xp: 50, gold: 25, done: gameState.completedQuests.length >= 2 },
    { id: "dc3", title: "Market Watch", desc: "Play any mini-game today", icon: "\u{1F4CA}", xp: 50, gold: 25, done: gameState.completedQuests.length >= 3 },
    { id: "dc4", title: "Savings Streak", desc: "Maintain your daily streak", icon: "\u{1F525}", xp: 75, gold: 35, done: gameState.streak >= 7 },
    { id: "dc5", title: "Mini-Game Master", desc: "Score above 80% in any quest", icon: "\u{1F3AE}", xp: 100, gold: 50, done: gameState.completedQuests.length >= 4 },
  ];

  const weekly = [
    { id: "wc1", title: "Quest Completion", desc: "Finish 3 quests this week", progress: `${Math.min(3, gameState.completedQuests.length)}/3`, done: gameState.completedQuests.length >= 3, xp: 200, gold: 100 },
    { id: "wc2", title: "Financial Growth", desc: "Reach 500 Gold", progress: `${Math.min(500, gameState.gold)}/500`, done: gameState.gold >= 500, xp: 300, gold: 150 },
    { id: "wc3", title: "Achievement Hunter", desc: "Unlock 3 achievements", progress: `${Math.min(3, gameState.achievements.length)}/3`, done: gameState.achievements.length >= 3, xp: 250, gold: 125 },
    { id: "wc4", title: "Level Up", desc: "Reach Level 5", progress: `${Math.min(5, gameState.level)}/5`, done: gameState.level >= 5, xp: 500, gold: 250 },
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div>
          <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 2 }}>{"\u{1F4C5}"} Daily Challenges</h1>
          <p style={{ color: "#64748b", margin: 0 }}>Complete challenges for bonus XP and Gold</p>
        </div>
        <div style={{ marginLeft: "auto", background: "rgba(239,68,68,.12)", border: "1px solid rgba(239,68,68,.25)", borderRadius: 12, padding: "10px 18px", textAlign: "center" }}>
          <div style={{ color: "#f87171", fontSize: 22, fontWeight: "bold" }}>{"\u{1F525}"} {gameState.streak}</div>
          <div style={{ color: "#64748b", fontSize: 12 }}>Day Streak</div>
        </div>
      </div>
      <h3 style={{ color: "#e2e8f0", fontSize: 16, marginBottom: 12 }}>{"\u26A1"} Today{"'"}s Challenges</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 28 }}>
        {challenges.map((c) => (
          <div key={c.id} style={{ background: "#111827", borderRadius: 14, padding: "1.1rem", border: `1px solid ${c.done ? "rgba(16,185,129,.3)" : "rgba(255,255,255,.07)"}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ fontSize: 24 }}>{c.icon}</span>
              <div>
                <div style={{ color: c.done ? "#10b981" : "#e2e8f0", fontWeight: "bold", fontSize: 14 }}>{c.title}</div>
                <div style={{ color: "#64748b", fontSize: 12 }}>{c.desc}</div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 10 }}>
                <span style={{ color: "#a78bfa", fontSize: 12 }}>+{c.xp} XP</span>
                <span style={{ color: "#f5c842", fontSize: 12 }}>+{c.gold} Gold</span>
              </div>
              <span style={{ fontSize: 18 }}>{c.done ? "\u2705" : "\u2B55"}</span>
            </div>
          </div>
        ))}
      </div>
      <h3 style={{ color: "#e2e8f0", fontSize: 16, marginBottom: 12 }}>{"\u{1F4C5}"} Weekly Challenges</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {weekly.map((c) => (
          <div key={c.id} style={{ background: "#111827", borderRadius: 14, padding: "1.1rem", border: `1px solid ${c.done ? "rgba(16,185,129,.3)" : "rgba(255,255,255,.07)"}`, display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ fontSize: 20 }}>{c.done ? "\u2705" : "\u2B55"}</span>
            <div style={{ flex: 1 }}>
              <div style={{ color: c.done ? "#10b981" : "#e2e8f0", fontWeight: "bold", fontSize: 14 }}>{c.title}</div>
              <div style={{ color: "#64748b", fontSize: 12 }}>{c.desc} {"\u2014"} {c.progress}</div>
              <div style={{ marginTop: 6 }}>
                <ProgressBar
                  value={c.progress.includes("/") ? (parseInt(c.progress) * 100) / parseInt(c.progress.split("/")[1]) : 0}
                  color={c.done ? "#10b981" : "#6366f1"}
                  height={5}
                />
              </div>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <div style={{ color: "#a78bfa", fontSize: 12 }}>+{c.xp} XP</div>
              <div style={{ color: "#f5c842", fontSize: 12 }}>+{c.gold} Gold</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
