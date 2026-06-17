import { useState } from "react";
import { StatGrid, PrimaryButton } from "./shared/index.js";

export default function SocialView({ player, gameState }) {
  const [tab, setTab] = useState("leaderboard");

  const mockPlayers = [
    { rank: 1, name: "FinanceWizard", level: 42, gold: 15800, icon: "\u{1F947}" },
    { rank: 2, name: "BudgetMaster_Pro", level: 38, gold: 12200, icon: "\u{1F948}" },
    { rank: 3, name: "DebtSlayer99", level: 35, gold: 9800, icon: "\u{1F949}" },
    { rank: 4, name: "InvestorMindset", level: 29, gold: 7600, icon: "4\uFE0F\u20E3" },
    { rank: 5, name: player?.name || "You", level: gameState.level, gold: gameState.gold, icon: "\u2B50", isPlayer: true },
    { rank: 6, name: "FIREchaser", level: 22, gold: 5100, icon: "6\uFE0F\u20E3" },
  ].sort((a, b) => b.level - a.level || b.gold - a.gold);

  const guild = { name: "Wealth Builders Guild", members: 23, level: 8, desc: "A collaborative guild for financial education and friendly competition." };

  const tabs = [
    { id: "leaderboard", label: "\u{1F3C5} Leaderboard" },
    { id: "guild", label: "\u2694\uFE0F Guild" },
    { id: "mentorship", label: "\u{1F393} Mentorship" },
  ];

  return (
    <div>
      <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 4 }}>{"\u{1F310}"} Social Hub</h1>
      <p style={{ color: "#64748b", marginBottom: 20 }}>Compete, collaborate, and learn together</p>
      <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: tab === t.id ? "rgba(99,102,241,.2)" : "rgba(255,255,255,.04)",
            border: `1px solid ${tab === t.id ? "rgba(99,102,241,.4)" : "rgba(255,255,255,.08)"}`,
            borderRadius: 10, padding: "8px 14px",
            color: tab === t.id ? "#a78bfa" : "#94a3b8",
            cursor: "pointer", fontSize: 13, fontWeight: tab === t.id ? "bold" : "normal",
          }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "leaderboard" && (
        <div>
          <div style={{ background: "#111827", borderRadius: 16, padding: "1.25rem", border: "1px solid rgba(255,255,255,.07)", marginBottom: 16 }}>
            <h3 style={{ color: "#e2e8f0", marginBottom: 14, fontSize: 16 }}>{"\u{1F31F}"} Global Rankings</h3>
            {mockPlayers.map((p, i) => (
              <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 8px", borderBottom: i < 5 ? "1px solid rgba(255,255,255,.05)" : "none", background: p.isPlayer ? "rgba(99,102,241,.06)" : "transparent", borderRadius: 8, margin: "2px 0" }}>
                <div style={{ width: 32, textAlign: "center", fontSize: i < 3 ? 20 : 15, fontWeight: "bold", color: i < 3 ? "#f5c842" : "#64748b" }}>{i < 3 ? ["\u{1F947}", "\u{1F948}", "\u{1F949}"][i] : i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: p.isPlayer ? "bold" : "normal", color: p.isPlayer ? "#818cf8" : "#e2e8f0", fontSize: 14 }}>{p.name}{p.isPlayer ? " (You)" : ""}</div>
                  <div style={{ color: "#64748b", fontSize: 12 }}>Level {p.level}</div>
                </div>
                <div style={{ color: "#f5c842", fontWeight: "bold", fontSize: 13 }}>{"\u{1F4B0}"} {p.gold.toLocaleString()}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ background: "#111827", borderRadius: 14, padding: "1.1rem", border: "1px solid rgba(255,255,255,.07)" }}>
              <h4 style={{ color: "#f5c842", marginBottom: 10, fontSize: 14 }}>{"\u{1F4CA}"} Your Rankings</h4>
              {[{ label: "Level Rank", value: "#5" }, { label: "Gold Rank", value: "#5" }, { label: "Quests Done", value: `#${Math.max(1, 10 - gameState.completedQuests.length)}` }, { label: "Achievements", value: `#${Math.max(1, 15 - gameState.achievements.length)}` }].map((r) => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                  <span style={{ color: "#64748b", fontSize: 13 }}>{r.label}</span>
                  <span style={{ color: "#f5c842", fontWeight: "bold" }}>{r.value}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "#111827", borderRadius: 14, padding: "1.1rem", border: "1px solid rgba(255,255,255,.07)" }}>
              <h4 style={{ color: "#f5c842", marginBottom: 10, fontSize: 14 }}>{"\u{1F3AF}"} Weekly Challenges</h4>
              {[{ task: "Complete 3 quests", done: gameState.completedQuests.length >= 3 }, { task: "Reach 500 Gold", done: gameState.gold >= 500 }, { task: "Unlock 3 achievements", done: gameState.achievements.length >= 3 }, { task: "Reach Level 5", done: gameState.level >= 5 }].map((c) => (
                <div key={c.task} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                  <span style={{ fontSize: 13 }}>{c.done ? "\u2705" : "\u2B55"}</span>
                  <span style={{ color: c.done ? "#10b981" : "#94a3b8", fontSize: 13 }}>{c.task}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "guild" && (
        <div>
          <div style={{ background: "linear-gradient(135deg,rgba(99,102,241,.15),rgba(139,92,246,.1))", borderRadius: 16, padding: "1.5rem", border: "1px solid rgba(99,102,241,.25)", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
              <span style={{ fontSize: 40 }}>{"\u2694\uFE0F"}</span>
              <div>
                <h3 style={{ color: "#f5c842", margin: 0, fontSize: 20 }}>{guild.name}</h3>
                <div style={{ color: "#64748b", fontSize: 13 }}>{guild.members} members {"\u00B7"} Guild Level {guild.level}</div>
              </div>
            </div>
            <p style={{ color: "#94a3b8", margin: "0 0 14px", fontSize: 14 }}>{guild.desc}</p>
            <StatGrid items={[
              { label: "Members", value: guild.members },
              { label: "Guild Level", value: guild.level },
              { label: "Weekly XP", value: "12,450" },
            ]} />
          </div>
          <div style={{ background: "#111827", borderRadius: 14, padding: "1.1rem", border: "1px solid rgba(255,255,255,.07)", marginBottom: 14 }}>
            <h4 style={{ color: "#e2e8f0", marginBottom: 12, fontSize: 15 }}>Guild Perks</h4>
            {["+5% XP bonus for all guild members", "Access to guild-exclusive quests", "Shared learning resources library", "Guild study groups for financial topics", "Inter-guild competition events"].map((p, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                <span style={{ color: "#10b981" }}>{"\u2713"}</span>
                <span style={{ color: "#94a3b8", fontSize: 13 }}>{p}</span>
              </div>
            ))}
          </div>
          <PrimaryButton fontSize={14} style={{ padding: "12px" }}>Join Guild {"\u2694\uFE0F"}</PrimaryButton>
        </div>
      )}

      {tab === "mentorship" && (
        <div>
          <div style={{ background: "rgba(16,185,129,.08)", borderRadius: 16, padding: "1.25rem", border: "1px solid rgba(16,185,129,.2)", marginBottom: 16 }}>
            <h3 style={{ color: "#10b981", marginBottom: 8, fontSize: 17 }}>{"\u{1F393}"} Mentorship Program</h3>
            <p style={{ color: "#94a3b8", margin: 0, fontSize: 14 }}>Connect with experienced players (Level 30+) for personalized financial guidance, or mentor newcomers once you{"'"}ve gained mastery.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
            {[
              { title: "For Mentees", items: ["Personalized financial guidance", "Weekly check-in sessions", "Quest walkthroughs", "Goal setting & tracking", "Accountability partner"], color: "#3b82f6" },
              { title: "For Mentors", items: ["Teaching reinforces your learning", "Special mentor achievements", "XP bonuses for mentee success", "Mentor title & badge", "Satisfaction of helping others"], color: "#10b981" },
            ].map((section) => (
              <div key={section.title} style={{ background: "#111827", borderRadius: 14, padding: "1.1rem", border: "1px solid rgba(255,255,255,.07)" }}>
                <h4 style={{ color: "#f5c842", marginBottom: 10, fontSize: 14 }}>{section.title}</h4>
                {section.items.map((b, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, padding: "4px 0" }}>
                    <span style={{ color: section.color }}>{"\u2192"}</span>
                    <span style={{ color: "#94a3b8", fontSize: 12 }}>{b}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ background: "#111827", borderRadius: 14, padding: "1.1rem", border: "1px solid rgba(255,255,255,.07)" }}>
            <h4 style={{ color: "#e2e8f0", marginBottom: 12, fontSize: 15 }}>Requirements to Become a Mentor</h4>
            {[{ req: "Level 30+ character", met: gameState.level >= 30 }, { req: "100+ quests completed", met: gameState.completedQuests.length >= 100 }, { req: "Good standing (no violations)", met: true }, { req: "Opt-in to mentorship program", met: false }].map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,.04)" }}>
                <span style={{ fontSize: 14 }}>{r.met ? "\u2705" : "\u2B55"}</span>
                <span style={{ color: r.met ? "#10b981" : "#64748b", fontSize: 13 }}>{r.req}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
