import { useState } from "react";
import { PrimaryButton } from "./shared/index.js";

const DIFFICULTIES = [
  { id: "tutorial", label: "Apprentice", desc: "Hints provided, extra guidance. Perfect for beginners.", icon: "\u{1F331}" },
  { id: "normal", label: "Adventurer", desc: "Realistic rules with some guidance.", icon: "\u2694\uFE0F" },
  { id: "hard", label: "Expert", desc: "Complex scenarios, minimal guidance.", icon: "\u{1F525}" },
  { id: "ironman", label: "Iron Man", desc: "Permadeath mode \u2014 no second chances. Hardcore players only.", icon: "\u{1F480}" },
];

const STARS = [...Array(30)].map((_, i) => ({
  width: i % 5 === 0 ? 3 : 2,
  height: i % 5 === 0 ? 3 : 2,
  opacity: Math.random() * 0.6 + 0.2,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  animDuration: `${2 + Math.random() * 3}s`,
}));

export default function CharacterCreation({ onStart }) {
  const [name, setName] = useState("");
  const [difficulty, setDifficulty] = useState("normal");
  const [step, setStep] = useState(0);

  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at top left, #1e1b4b 0%, #0f0c29 40%, #080b14 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "'Georgia', serif", position: "relative", overflow: "hidden" }}>
      {STARS.map((s, i) => (
        <div key={i} style={{ position: "absolute", width: s.width, height: s.height, borderRadius: "50%", background: "#fff", opacity: s.opacity, top: s.top, left: s.left, animation: `twinkle ${s.animDuration} infinite` }} />
      ))}
      <style>{`@keyframes twinkle{0%,100%{opacity:.2}50%{opacity:.9}}@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}@keyframes glow{0%,100%{text-shadow:0 0 20px rgba(245,200,66,.4)}50%{text-shadow:0 0 40px rgba(245,200,66,.8)}}`}</style>
      <div style={{ maxWidth: 560, width: "100%", textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 80, marginBottom: 8, animation: "float 3s ease-in-out infinite" }}>{"\u{1F3F0}"}</div>
        <h1 style={{ color: "#f5c842", fontSize: 38, fontWeight: "bold", marginBottom: 4, animation: "glow 2s ease-in-out infinite", letterSpacing: 1 }}>
          Financial Literacy RPG
        </h1>
        <p style={{ color: "#a78bfa", fontSize: 15, marginBottom: 8, letterSpacing: 3, textTransform: "uppercase" }}>Quest for Financial Freedom</p>
        <div style={{ background: "rgba(99,102,241,.1)", border: "1px solid rgba(99,102,241,.2)", borderRadius: 12, padding: "10px 20px", marginBottom: 32, display: "inline-block" }}>
          <span style={{ color: "#94a3b8", fontSize: 13 }}>{"\u{1F512}"} Private & Confidential {"\u00B7"} ZeTheta Algorithms Pvt. Ltd.</span>
        </div>

        {step === 0 && (
          <div style={{ animation: "fadeIn .4s" }}>
            <div style={{ background: "rgba(255,255,255,.05)", borderRadius: 16, padding: "2rem", border: "1px solid rgba(255,255,255,.1)", marginBottom: 20 }}>
              <label style={{ color: "#c4b5fd", fontSize: 12, display: "block", marginBottom: 12, textAlign: "left", letterSpacing: 2, textTransform: "uppercase" }}>Your Hero{"'"}s Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && name.trim() && setStep(1)} placeholder="Enter your name..." style={{ width: "100%", background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 10, padding: "13px 16px", color: "#fff", fontSize: 18, boxSizing: "border-box", outline: "none", fontFamily: "inherit" }} />
            </div>
            <PrimaryButton onClick={() => name.trim() && setStep(1)} disabled={!name.trim()}>
              Continue {"\u2192"}
            </PrimaryButton>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 style={{ color: "#f5c842", fontSize: 22, marginBottom: 20 }}>Choose Your Difficulty</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
              {DIFFICULTIES.map((d) => (
                <button key={d.id} onClick={() => setDifficulty(d.id)} style={{ background: difficulty === d.id ? "rgba(99,102,241,.35)" : "rgba(255,255,255,.04)", border: `2px solid ${difficulty === d.id ? "#6366f1" : "rgba(255,255,255,.1)"}`, borderRadius: 12, padding: "14px 18px", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left", transition: "all .2s" }}>
                  <span style={{ fontSize: 30 }}>{d.icon}</span>
                  <div>
                    <div style={{ fontWeight: "bold", fontSize: 15 }}>{d.label}</div>
                    <div style={{ color: "#94a3b8", fontSize: 13 }}>{d.desc}</div>
                  </div>
                  {difficulty === d.id && <span style={{ marginLeft: "auto", color: "#a78bfa", fontSize: 18 }}>{"\u2713"}</span>}
                </button>
              ))}
            </div>
            <PrimaryButton onClick={() => onStart({ name: name.trim(), difficulty })}>
              Begin Your Quest! {"\u2694\uFE0F"}
            </PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}
