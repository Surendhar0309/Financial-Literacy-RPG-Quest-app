import { SKILL_TREE } from "../data/constants.js";

export default function SkillTreeView({ unlockedSkills, skillPoints, onUnlock }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 2 }}>{"\u{1F333}"} Skill Tree</h1>
          <p style={{ color: "#64748b", margin: 0 }}>Specialize your financial character</p>
        </div>
        <div style={{ background: "rgba(245,200,66,.12)", border: "1px solid rgba(245,200,66,.25)", borderRadius: 12, padding: "10px 18px", textAlign: "center" }}>
          <div style={{ color: "#f5c842", fontSize: 24, fontWeight: "bold" }}>{skillPoints}</div>
          <div style={{ color: "#64748b", fontSize: 12 }}>Skill Points</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
        {Object.entries(SKILL_TREE).map(([key, branch]) => (
          <div key={key} style={{ background: "#111827", borderRadius: 16, padding: "1.25rem", border: `1px solid ${branch.color}33` }}>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div style={{ fontSize: 30, marginBottom: 4 }}>{branch.icon}</div>
              <div style={{ color: branch.color, fontWeight: "bold", fontSize: 15 }}>{branch.label}</div>
              <div style={{ color: "#64748b", fontSize: 12 }}>{branch.desc}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {branch.skills.map((skill) => {
                const unlocked = unlockedSkills.includes(skill.id);
                const reqMet = !skill.requires || unlockedSkills.includes(skill.requires);
                const canUnlock = !unlocked && reqMet && skillPoints >= skill.cost;
                return (
                  <div key={skill.id} style={{ background: unlocked ? "rgba(16,185,129,.1)" : "rgba(255,255,255,.04)", borderRadius: 10, padding: "10px", border: `1px solid ${unlocked ? "#10b981" : reqMet ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.04)"}`, opacity: reqMet ? 1 : .5 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 4 }}>
                      <span style={{ color: unlocked ? "#10b981" : "#e2e8f0", fontSize: 13, fontWeight: "bold" }}>{skill.name}</span>
                      {!unlocked && <span style={{ color: "#f5c842", fontSize: 11, background: "rgba(245,200,66,.1)", padding: "2px 6px", borderRadius: 4, flexShrink: 0 }}>{skill.cost} SP</span>}
                      {unlocked && <span style={{ color: "#10b981", fontSize: 14 }}>{"\u2713"}</span>}
                    </div>
                    <div style={{ color: "#64748b", fontSize: 12, marginBottom: canUnlock ? 8 : 0 }}>{skill.effect}</div>
                    {canUnlock && <button onClick={() => onUnlock(skill.id, skill.cost)} style={{ background: branch.color, border: "none", borderRadius: 6, padding: "4px 10px", color: "#fff", fontSize: 12, cursor: "pointer", fontWeight: "bold", width: "100%" }}>Unlock</button>}
                    {!reqMet && <div style={{ color: "#475569", fontSize: 11 }}>Requires: {skill.requires}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
