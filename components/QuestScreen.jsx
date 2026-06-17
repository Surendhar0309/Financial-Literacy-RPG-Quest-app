import { useState, useRef, useEffect } from "react";
import { ProgressBar, StatGrid, PrimaryButton } from "./shared/index.js";

export default function QuestScreen({ quest, onComplete, onBack }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState([]);
  const startTimeRef = useRef(0);
  const [resultData, setResultData] = useState(null);

  useEffect(() => { startTimeRef.current = Date.now(); }, []);

  const q = quest.questions[currentQ];
  const totalQ = quest.questions.length;

  function handleAnswer(idx) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    setAnswers((p) => [...p, { correct: idx === q.correct }]);
  }

  function handleNext() {
    if (currentQ < totalQ - 1) { setCurrentQ((c) => c + 1); setSelected(null); setAnswered(false); }
    else {
      const correct = [...answers, { correct: selected === q.correct }].filter((a) => a.correct).length;
      const score = Math.round((correct / totalQ) * 100);
      const timeTaken = Math.round((Date.now() - startTimeRef.current) / 1000);
      setResultData({ score, timeTaken, xpEarned: Math.round(quest.xpReward * (score / 100)), goldEarned: Math.round(quest.goldReward * (score / 100)) });
    }
  }

  if (resultData) {
    const { score, timeTaken, xpEarned, goldEarned } = resultData;
    return (
      <div style={{ minHeight: "100vh", background: "#080b14", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "'Georgia',serif" }}>
        <div style={{ maxWidth: 500, width: "100%", textAlign: "center" }}>
          <div style={{ fontSize: 70, marginBottom: 12 }}>{score >= 80 ? "\u{1F3C6}" : score >= 60 ? "\u{1F948}" : "\u{1F4DA}"}</div>
          <h2 style={{ color: "#f5c842", fontSize: 28, marginBottom: 4 }}>Quest Complete!</h2>
          <p style={{ color: "#64748b", marginBottom: 28 }}>{quest.title}</p>
          <div style={{ marginBottom: 28 }}>
            <StatGrid items={[
              { label: "Score", value: `${score}%` },
              { label: "XP Earned", value: `+${xpEarned}` },
              { label: "Gold Earned", value: `+${goldEarned}` },
            ]} />
          </div>
          <div style={{ background: "rgba(255,255,255,.04)", borderRadius: 12, padding: "1.25rem", marginBottom: 20, textAlign: "left" }}>
            {quest.questions.map((qq, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
                <span style={{ fontSize: 15, flexShrink: 0 }}>{answers[i]?.correct ? "\u2705" : "\u274C"}</span>
                <div>
                  <div style={{ color: "#e2e8f0", fontSize: 13, marginBottom: 2 }}>{qq.q}</div>
                  <div style={{ color: "#64748b", fontSize: 12 }}>{qq.explanation}</div>
                </div>
              </div>
            ))}
          </div>
          {timeTaken < 60 && <div style={{ background: "rgba(245,200,66,.1)", border: "1px solid rgba(245,200,66,.3)", borderRadius: 10, padding: "10px", marginBottom: 16, color: "#f5c842", fontSize: 13 }}>{"\u26A1"} Speed Bonus! Completed in {timeTaken}s</div>}
          <PrimaryButton onClick={() => onComplete({ xp: xpEarned, gold: goldEarned, score, questId: quest.id, timeTaken })}>
            Claim Rewards! {"\u2728"}
          </PrimaryButton>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#080b14", fontFamily: "'Georgia',serif", padding: "1.5rem" }}>
      <div style={{ maxWidth: 620, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
          <button onClick={onBack} style={{ background: "rgba(255,255,255,.08)", border: "none", color: "#94a3b8", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontSize: 14 }}>{"\u2190"} Back</button>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <span style={{ color: "#94a3b8", fontSize: 13 }}>{quest.title}</span>
              <span style={{ color: "#94a3b8", fontSize: 13 }}>Q {currentQ + 1}/{totalQ}</span>
            </div>
            <ProgressBar value={(currentQ / totalQ) * 100} />
          </div>
        </div>
        <div style={{ background: "rgba(99,102,241,.08)", borderRadius: 16, padding: "2rem", border: "1px solid rgba(99,102,241,.2)", marginBottom: 18 }}>
          <div style={{ fontSize: 36, marginBottom: 14 }}>{quest.icon}</div>
          <p style={{ color: "#e2e8f0", fontSize: 18, lineHeight: 1.7, margin: 0 }}>{q.q}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.options.map((opt, i) => {
            let bg = "rgba(255,255,255,.04)", border = "rgba(255,255,255,.1)", color = "#e2e8f0";
            if (answered) {
              if (i === q.correct) { bg = "rgba(16,185,129,.2)"; border = "#10b981"; }
              else if (i === selected && i !== q.correct) { bg = "rgba(239,68,68,.2)"; border = "#ef4444"; }
            }
            return (
              <button key={i} onClick={() => handleAnswer(i)} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 12, padding: "14px 18px", color, fontSize: 15, cursor: answered ? "default" : "pointer", textAlign: "left", transition: "all .15s", display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ background: "rgba(255,255,255,.08)", borderRadius: 6, padding: "2px 9px", fontSize: 12, flexShrink: 0 }}>{["A", "B", "C", "D"][i]}</span>
                {opt}
              </button>
            );
          })}
        </div>
        {answered && (
          <div style={{ marginTop: 18 }}>
            <div style={{ background: selected === q.correct ? "rgba(16,185,129,.12)" : "rgba(239,68,68,.12)", border: `1px solid ${selected === q.correct ? "#10b981" : "#ef4444"}`, borderRadius: 12, padding: "1rem 1.25rem", marginBottom: 14 }}>
              <div style={{ color: selected === q.correct ? "#10b981" : "#ef4444", fontWeight: "bold", marginBottom: 4 }}>{selected === q.correct ? "\u2713 Correct!" : "\u2717 Not quite..."}</div>
              <p style={{ color: "#94a3b8", margin: 0, fontSize: 14 }}>{q.explanation}</p>
            </div>
            <PrimaryButton onClick={handleNext} fontSize={15} style={{ padding: "13px" }}>
              {currentQ < totalQ - 1 ? "Next Question \u2192" : "Complete Quest \u{1F3C6}"}
            </PrimaryButton>
          </div>
        )}
      </div>
    </div>
  );
}
