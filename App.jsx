import { useState } from "react";
import { QUESTS, ACHIEVEMENTS, MINI_GAMES, INITIAL_STATE } from "./data/constants.js";
import { rarityColors, categoryColors, xpToNextLevel, pageStyle, cardStyle, navBtnStyle, statBadgeStyle } from "./theme.js";
import { ProgressBar } from "./components/shared/index.js";
import { CompoundInterestGame, BudgetBalancerGame, DebtPayoffGame, StockSimulatorGame, TaxBracketGame, FICalculatorGame } from "./components/games/index.js";
import CharacterCreation from "./components/CharacterCreation.jsx";
import QuestScreen from "./components/QuestScreen.jsx";
import SkillTreeView from "./components/SkillTreeView.jsx";
import DailyChallenges from "./components/DailyChallenges.jsx";
import SocialView from "./components/SocialView.jsx";

export default function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [player, setPlayer] = useState(null);
  const [gameState, setGameState] = useState(INITIAL_STATE);
  const [view, setView] = useState("dashboard");
  const [activeQuest, setActiveQuest] = useState(null);
  const [activeMiniGame, setActiveMiniGame] = useState(null);
  const [notification, setNotification] = useState(null);
  const [newAchievements, setNewAchievements] = useState([]);

  const xpNeeded = xpToNextLevel(gameState.level);
  const xpPercent = Math.min(100, (gameState.xp / xpNeeded) * 100);

  function showNotification(msg, type = "info") { setNotification({ msg, type }); setTimeout(() => setNotification(null), 3500); }

  function completeQuest(result) {
    setActiveQuest(null);
    const ns = { ...gameState };
    ns.xp += result.xp;
    ns.gold += result.gold;
    ns.completedQuests = [...ns.completedQuests, result.questId];
    while (ns.xp >= xpToNextLevel(ns.level)) {
      ns.xp -= xpToNextLevel(ns.level);
      ns.level += 1;
      ns.skillPoints += 1;
      showNotification(`\u{1F389} Level Up! You're now Level ${ns.level}!`, "success");
    }
    if (result.questId === "q2") ns.financialStats = { ...ns.financialStats, emergencyFund: 1000 };
    if (result.questId === "q3") ns.financialStats = { ...ns.financialStats, creditScore: Math.min(850, ns.financialStats.creditScore + 30) };
    if (result.questId === "q4") ns.financialStats = { ...ns.financialStats, debtLevel: Math.max(0, ns.financialStats.debtLevel - 15000) };
    if (result.questId === "q5") ns.financialStats = { ...ns.financialStats, netWorth: ns.financialStats.netWorth + 5000 };
    if (result.questId === "q6") ns.financialStats = { ...ns.financialStats, netWorth: ns.financialStats.netWorth + 10000 };
    if (result.questId === "q11") ns.financialStats = { ...ns.financialStats, creditScore: Math.min(850, ns.financialStats.creditScore + 20) };
    const earned = [];
    const add = (id) => { if (!ns.achievements.includes(id)) earned.push(id); };
    if (ns.completedQuests.length === 1) add("first_steps");
    if (ns.completedQuests.includes("q2")) add("emergency_ready");
    if (ns.completedQuests.includes("q3")) add("credit_master");
    if (ns.completedQuests.includes("q4")) add("debt_destroyer");
    if (ns.completedQuests.includes("q5")) add("first_investor");
    if (ns.completedQuests.includes("q7")) add("tax_savvy");
    if (ns.completedQuests.includes("q8")) add("homeowner");
    if (ns.completedQuests.includes("q9")) add("insurance_pro");
    if (ns.completedQuests.includes("q10")) add("budget_guru");
    if (ns.completedQuests.includes("q11")) add("credit_analyst");
    if (ns.completedQuests.includes("q12")) add("fi_ready");
    if (result.score === 100) add("perfect_score");
    if (ns.level >= 5) add("level_5");
    if (ns.level >= 10) add("level_10");
    if (ns.level >= 20) add("level_20");
    if (ns.gold >= 1000) add("wealth_1k");
    if (ns.gold >= 5000) add("wealth_5k");
    if (result.timeTaken < 60) add("speed_learner");
    if (ns.streak >= 7) add("streak_7");
    if (ns.completedQuests.length >= 6) add("quest_master");
    ns.achievements = [...ns.achievements, ...earned];
    if (earned.length > 0) setNewAchievements(earned);
    setGameState(ns);
    setView("dashboard");
    showNotification(`\u2728 Quest complete! +${result.xp} XP, +${result.gold} Gold`, "success");
  }

  function unlockSkill(skillId, cost) {
    if (gameState.skillPoints < cost) return;
    setGameState((s) => ({ ...s, skillPoints: s.skillPoints - cost, unlockedSkills: [...s.unlockedSkills, skillId] }));
    showNotification("\u{1F31F} Skill unlocked!", "success");
  }

  if (!gameStarted) return <CharacterCreation onStart={(p) => { setPlayer(p); setGameStarted(true); }} />;
  if (activeQuest) return <QuestScreen quest={activeQuest} onComplete={completeQuest} onBack={() => setActiveQuest(null)} difficulty={player?.difficulty} />;

  const availableQuests = QUESTS.filter((q) => !gameState.completedQuests.includes(q.id) && q.requiredLevel <= gameState.level);
  const completedQuests = QUESTS.filter((q) => gameState.completedQuests.includes(q.id));
  const lockedQuests = QUESTS.filter((q) => !gameState.completedQuests.includes(q.id) && q.requiredLevel > gameState.level);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "\u{1F3E0}" },
    { id: "quests", label: "Quest Board", icon: "\u{1F4CB}", badge: availableQuests.length },
    { id: "minigames", label: "Mini-Games", icon: "\u{1F3AE}" },
    { id: "skills", label: "Skill Tree", icon: "\u{1F333}" },
    { id: "dailies", label: "Challenges", icon: "\u{1F4C5}" },
    { id: "achievements", label: "Achievements", icon: "\u{1F3C6}" },
    { id: "stats", label: "Character", icon: "\u{1F4CA}" },
    { id: "social", label: "Social Hub", icon: "\u{1F310}" },
  ];

  const MINI_GAME_COMPONENTS = {
    compound_calc: CompoundInterestGame,
    budget_balancer: BudgetBalancerGame,
    debt_payoff: DebtPayoffGame,
    stock_simulator: StockSimulatorGame,
    tax_bracket: TaxBracketGame,
    fi_calculator: FICalculatorGame,
  };

  const ActiveGameComponent = activeMiniGame ? MINI_GAME_COMPONENTS[activeMiniGame] : null;

  return (
    <div style={{ ...pageStyle, display: "flex", flexDirection: "column" }}>
      <style>{`@keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}@keyframes popIn{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}`}</style>

      {/* Top bar */}
      <div style={{ background: "#0d1220", borderBottom: "1px solid rgba(255,255,255,.06)", padding: "0 1.5rem", height: 56, display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <span style={{ fontSize: 20 }}>{"\u{1F3F0}"}</span>
        <span style={{ color: "#f5c842", fontWeight: "bold", fontSize: 17, flex: 1, letterSpacing: .5 }}>Financial RPG Quest</span>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div>
            <div style={{ color: "#64748b", fontSize: 10, marginBottom: 2 }}>XP to Lv.{gameState.level + 1}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 110 }}>
                <ProgressBar value={xpPercent} color="linear-gradient(90deg,#6366f1,#a78bfa)" />
              </div>
              <span style={{ color: "#a78bfa", fontSize: 11 }}>{gameState.xp}/{xpNeeded}</span>
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#f5c842", fontWeight: "bold", fontSize: 17 }}>Lv.{gameState.level}</div>
            <div style={{ color: "#64748b", fontSize: 11 }}>{player?.name}</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#f5c842", fontWeight: "bold" }}>{"\u{1F4B0}"} {gameState.gold.toLocaleString()}</div>
            <div style={{ color: "#64748b", fontSize: 11 }}>Gold</div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ color: "#ef4444", fontWeight: "bold" }}>{"\u{1F525}"} {gameState.streak}</div>
            <div style={{ color: "#64748b", fontSize: 11 }}>Streak</div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {notification && (
        <div style={{ position: "fixed", top: 66, right: 20, zIndex: 1000, background: notification.type === "success" ? "rgba(16,185,129,.9)" : "rgba(99,102,241,.9)", color: "#fff", borderRadius: 12, padding: "11px 18px", fontWeight: "bold", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,.2)", maxWidth: 320, animation: "slideIn .3s ease" }}>
          {notification.msg}
        </div>
      )}

      {/* Achievement popups */}
      {newAchievements.length > 0 && (
        <div style={{ position: "fixed", bottom: 20, right: 20, zIndex: 1000, display: "flex", flexDirection: "column", gap: 8 }}>
          {newAchievements.slice(0, 3).map((id) => {
            const ach = ACHIEVEMENTS.find((a) => a.id === id);
            if (!ach) return null;
            const rc = rarityColors[ach.rarity];
            return (
              <div key={id} style={{ background: rc.bg, border: `1px solid ${rc.border}`, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 8px 32px rgba(0,0,0,.5)", cursor: "pointer", animation: "popIn .3s ease", maxWidth: 260 }} onClick={() => setNewAchievements((p) => p.filter((a) => a !== id))}>
                <span style={{ fontSize: 26 }}>{ach.icon}</span>
                <div>
                  <div style={{ color: rc.text, fontWeight: "bold", fontSize: 12 }}>Achievement Unlocked!</div>
                  <div style={{ color: rc.text, fontSize: 14 }}>{ach.name}</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        <div style={{ width: 210, background: "#0d1220", borderRight: "1px solid rgba(255,255,255,.06)", display: "flex", flexDirection: "column", padding: "1.25rem .875rem", flexShrink: 0 }}>
          <div style={{ marginBottom: 20 }}>
            <div style={{ color: "#475569", fontSize: 10, marginBottom: 8, letterSpacing: 2, textTransform: "uppercase", paddingLeft: 4 }}>Navigation</div>
            {navItems.map((nav) => (
              <button key={nav.id} onClick={() => setView(nav.id)} style={navBtnStyle(view === nav.id)}>
                <span style={{ fontSize: 15 }}>{nav.icon}</span>
                <span>{nav.label}</span>
                {nav.badge > 0 && <span style={{ marginLeft: "auto", background: "#ef4444", borderRadius: "50%", width: 17, height: 17, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: "bold", flexShrink: 0 }}>{nav.badge}</span>}
              </button>
            ))}
          </div>
          <div style={{ marginTop: "auto", background: "rgba(255,255,255,.03)", borderRadius: 10, padding: "10px", border: "1px solid rgba(255,255,255,.06)" }}>
            <div style={{ color: "#475569", fontSize: 10, marginBottom: 6, letterSpacing: 2, textTransform: "uppercase" }}>Progress</div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 3 }}>Quests: {gameState.completedQuests.length}/{QUESTS.length}</div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 3 }}>Achievements: {gameState.achievements.length}/{ACHIEVEMENTS.length}</div>
            <div style={{ color: "#94a3b8", fontSize: 12, marginBottom: 3 }}>Skills: {gameState.unlockedSkills.length}/12</div>
            <div style={{ color: "#f5c842", fontSize: 12, fontWeight: "bold" }}>Level {gameState.level} Hero</div>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: "1.75rem 2rem", overflowY: "auto", maxHeight: "calc(100vh - 56px)" }}>

          {/* DASHBOARD */}
          {view === "dashboard" && (
            <div>
              <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 2 }}>Welcome back, {player?.name}! {"\u2694\uFE0F"}</h1>
              <p style={{ color: "#64748b", marginBottom: 22 }}>{availableQuests.length > 0 ? `${availableQuests.length} quests await your adventure!` : "All current quests complete! New content unlocks as you level up."}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 22 }}>
                {[
                  { label: "Level", value: gameState.level, icon: "\u2694\uFE0F", color: "#6366f1" },
                  { label: "Gold", value: gameState.gold.toLocaleString(), icon: "\u{1F4B0}", color: "#f59e0b" },
                  { label: "Quests Done", value: `${gameState.completedQuests.length}/${QUESTS.length}`, icon: "\u{1F3C6}", color: "#10b981" },
                  { label: "Skill Points", value: gameState.skillPoints, icon: "\u{1F333}", color: "#8b5cf6" },
                ].map((stat) => (
                  <div key={stat.label} style={statBadgeStyle(stat.color)}>
                    <div style={{ fontSize: 22, marginBottom: 3 }}>{stat.icon}</div>
                    <div style={{ color: stat.color, fontSize: 21, fontWeight: "bold" }}>{stat.value}</div>
                    <div style={{ color: "#64748b", fontSize: 12 }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {availableQuests.length > 0 && (
                <div style={cardStyle}>
                  <h3 style={{ color: "#f5c842", marginBottom: 14, fontSize: 16 }}>{"\u26A1"} Available Quests</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                    {availableQuests.slice(0, 4).map((q) => (
                      <button key={q.id} onClick={() => setActiveQuest(q)} style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.07)", borderRadius: 12, padding: "13px 15px", color: "#e2e8f0", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "all .15s", textAlign: "left" }}>
                        <span style={{ fontSize: 24, flexShrink: 0 }}>{q.icon}</span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: "bold", marginBottom: 1, fontSize: 14 }}>{q.title}</div>
                          <div style={{ color: "#64748b", fontSize: 12 }}>{q.description}</div>
                        </div>
                        <div style={{ textAlign: "right", flexShrink: 0 }}>
                          <div style={{ color: "#a78bfa", fontSize: 11 }}>+{q.xpReward} XP</div>
                          <div style={{ color: "#f5c842", fontSize: 11 }}>+{q.goldReward} Gold</div>
                          <div style={{ color: "#64748b", fontSize: 11 }}>Lv.{q.difficulty} {"\u2B50"}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div style={cardStyle}>
                  <h3 style={{ color: "#f5c842", marginBottom: 12, fontSize: 15 }}>{"\u{1F4CA}"} Financial Health</h3>
                  {[
                    { label: "Credit Score", value: gameState.financialStats.creditScore, progress: (gameState.financialStats.creditScore / 850) * 100, color: "#10b981" },
                    { label: "Emergency Fund", value: `$${gameState.financialStats.emergencyFund.toLocaleString()}`, progress: Math.min(100, (gameState.financialStats.emergencyFund / 9000) * 100), color: "#3b82f6" },
                    { label: "Debt Remaining", value: `$${gameState.financialStats.debtLevel.toLocaleString()}`, progress: Math.max(0, 100 - (gameState.financialStats.debtLevel / 45000) * 100), color: "#ef4444" },
                    { label: "Net Worth", value: `$${gameState.financialStats.netWorth.toLocaleString()}`, progress: Math.min(100, (gameState.financialStats.netWorth / 100000) * 100), color: "#8b5cf6" },
                  ].map((item) => (
                    <div key={item.label} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ color: "#64748b", fontSize: 12 }}>{item.label}</span>
                        <span style={{ color: "#e2e8f0", fontSize: 12, fontWeight: "bold" }}>{item.value}</span>
                      </div>
                      <ProgressBar value={item.progress} color={item.color} height={5} />
                    </div>
                  ))}
                </div>
                <div style={cardStyle}>
                  <h3 style={{ color: "#f5c842", marginBottom: 12, fontSize: 15 }}>{"\u{1F3C6}"} Recent Achievements</h3>
                  {gameState.achievements.length === 0 ? (
                    <p style={{ color: "#64748b", fontSize: 13 }}>Complete quests to earn achievements!</p>
                  ) : gameState.achievements.slice(-5).map((id) => {
                    const ach = ACHIEVEMENTS.find((a) => a.id === id);
                    if (!ach) return null;
                    const rc = rarityColors[ach.rarity];
                    return (
                      <div key={id} style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 9, padding: "7px 8px", background: `${rc.bg}22`, borderRadius: 8, border: `1px solid ${rc.border}44` }}>
                        <span style={{ fontSize: 18 }}>{ach.icon}</span>
                        <div>
                          <div style={{ color: rc.text, fontSize: 13, fontWeight: "bold" }}>{ach.name}</div>
                          <div style={{ color: "#64748b", fontSize: 11 }}>{ach.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* QUEST BOARD */}
          {view === "quests" && (
            <div>
              <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 4 }}>{"\u{1F4CB}"} Quest Board</h1>
              <p style={{ color: "#64748b", marginBottom: 22 }}>{availableQuests.length} quests available {"\u00B7"} {completedQuests.length} completed {"\u00B7"} {lockedQuests.length} locked</p>
              {availableQuests.length > 0 && (
                <div style={{ marginBottom: 28 }}>
                  <h3 style={{ color: "#e2e8f0", fontSize: 16, marginBottom: 12 }}>{"\u26A1"} Available Quests</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
                    {availableQuests.map((q) => (
                      <div key={q.id} style={{ ...cardStyle, margin: 0, cursor: "pointer", transition: "all .2s", borderColor: `${categoryColors[q.category] || "#6366f1"}44` }} onClick={() => setActiveQuest(q)}>
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                          <span style={{ fontSize: 32 }}>{q.icon}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: "bold", fontSize: 15, marginBottom: 4 }}>{q.title}</div>
                            <span style={{ background: `${categoryColors[q.category] || "#6366f1"}28`, color: categoryColors[q.category] || "#818cf8", fontSize: 11, padding: "2px 8px", borderRadius: 6 }}>{q.category.replace("_", " ")}</span>
                          </div>
                        </div>
                        <p style={{ color: "#64748b", fontSize: 12, marginBottom: 12, lineHeight: 1.5 }}>{q.description}</p>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ display: "flex", gap: 14 }}>
                            <span style={{ color: "#a78bfa", fontSize: 12 }}>{"\u2B06"} +{q.xpReward} XP</span>
                            <span style={{ color: "#f5c842", fontSize: 12 }}>{"\u{1F4B0}"} +{q.goldReward}</span>
                          </div>
                          <span style={{ fontSize: 12 }}>{"\u2B50".repeat(Math.min(q.difficulty, 5))}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {completedQuests.length > 0 && (
                <div style={{ marginBottom: 22 }}>
                  <h3 style={{ color: "#e2e8f0", fontSize: 16, marginBottom: 12 }}>{"\u2705"} Completed Quests</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
                    {completedQuests.map((q) => (
                      <div key={q.id} style={{ ...cardStyle, margin: 0, opacity: .55 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 22 }}>{q.icon}</span>
                          <div>
                            <div style={{ color: "#e2e8f0", fontWeight: "bold", fontSize: 14 }}>{q.title}</div>
                            <div style={{ color: "#10b981", fontSize: 12 }}>{"\u2713"} Completed</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {lockedQuests.length > 0 && (
                <div>
                  <h3 style={{ color: "#475569", fontSize: 16, marginBottom: 12 }}>{"\u{1F512}"} Locked Quests</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
                    {lockedQuests.map((q) => (
                      <div key={q.id} style={{ ...cardStyle, margin: 0, opacity: .35 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 22 }}>{"\u{1F512}"}</span>
                          <div>
                            <div style={{ color: "#64748b", fontWeight: "bold", fontSize: 14 }}>{q.title}</div>
                            <div style={{ color: "#475569", fontSize: 12 }}>Requires Level {q.requiredLevel}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* MINI-GAMES */}
          {view === "minigames" && (
            <div>
              <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 4 }}>{"\u{1F3AE}"} Mini-Game Arcade</h1>
              <p style={{ color: "#64748b", marginBottom: 22 }}>Interactive financial simulations to reinforce your learning</p>
              {ActiveGameComponent && (
                <div style={{ ...cardStyle, padding: 0, overflow: "hidden", marginBottom: 20 }}>
                  <ActiveGameComponent onClose={() => setActiveMiniGame(null)} />
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
                {MINI_GAMES.map((mg) => (
                  <button key={mg.id} onClick={() => setActiveMiniGame(mg.id)} style={{ ...cardStyle, margin: 0, cursor: "pointer", textAlign: "left", transition: "all .2s", border: `1px solid ${activeMiniGame === mg.id ? "rgba(99,102,241,.4)" : "rgba(255,255,255,.07)"}` }}>
                    <div style={{ fontSize: 36, marginBottom: 10 }}>{mg.icon}</div>
                    <div style={{ fontWeight: "bold", fontSize: 15, marginBottom: 5, color: "#e2e8f0" }}>{mg.name}</div>
                    <div style={{ color: "#64748b", fontSize: 12, marginBottom: 10, lineHeight: 1.5 }}>{mg.desc}</div>
                    <div style={{ color: "#6366f1", fontSize: 12 }}>Play Now {"\u2192"}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SKILL TREE */}
          {view === "skills" && (
            <SkillTreeView unlockedSkills={gameState.unlockedSkills} skillPoints={gameState.skillPoints} onUnlock={unlockSkill} />
          )}

          {/* DAILY CHALLENGES */}
          {view === "dailies" && (
            <DailyChallenges gameState={gameState} onClaimChallenge={() => {}} />
          )}

          {/* ACHIEVEMENTS */}
          {view === "achievements" && (
            <div>
              <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 4 }}>{"\u{1F3C6}"} Achievements</h1>
              <p style={{ color: "#64748b", marginBottom: 22 }}>{gameState.achievements.length}/{ACHIEVEMENTS.length} unlocked</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
                {ACHIEVEMENTS.map((ach) => {
                  const earned = gameState.achievements.includes(ach.id);
                  const rc = rarityColors[ach.rarity];
                  return (
                    <div key={ach.id} style={{ background: earned ? rc.bg : "rgba(255,255,255,.04)", borderRadius: 12, padding: "1rem", border: `1px solid ${earned ? rc.border : "rgba(255,255,255,.07)"}`, opacity: earned ? 1 : .45, transition: "all .2s" }}>
                      <div style={{ fontSize: 28, marginBottom: 6 }}>{earned ? ach.icon : "\u{1F512}"}</div>
                      <div style={{ fontWeight: "bold", fontSize: 13, color: earned ? rc.text : "#64748b", marginBottom: 2 }}>{ach.name}</div>
                      <div style={{ fontSize: 11, color: earned ? rc.text : "#475569", marginBottom: 6, lineHeight: 1.4 }}>{ach.desc}</div>
                      <div style={{ fontSize: 10, fontWeight: "bold", color: rc.text, background: `${rc.bg}`, padding: "2px 7px", borderRadius: 5, display: "inline-block", border: `1px solid ${rc.border}66` }}>{ach.rarity.toUpperCase()}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* CHARACTER STATS */}
          {view === "stats" && (
            <div>
              <h1 style={{ color: "#f5c842", fontSize: 26, marginBottom: 4 }}>{"\u{1F4CA}"} Character Sheet</h1>
              <p style={{ color: "#64748b", marginBottom: 22 }}>Your financial health metrics and progression</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div style={cardStyle}>
                  <h3 style={{ color: "#a78bfa", marginBottom: 14, fontSize: 15 }}>{"\u2694\uFE0F"} RPG Stats</h3>
                  {[
                    { label: "Level", value: gameState.level, icon: "\u2694\uFE0F" },
                    { label: "Experience", value: `${gameState.xp}/${xpNeeded} XP`, icon: "\u2728" },
                    { label: "Gold", value: gameState.gold.toLocaleString(), icon: "\u{1F4B0}" },
                    { label: "Skill Points", value: gameState.skillPoints, icon: "\u{1F333}" },
                    { label: "Skills Unlocked", value: `${gameState.unlockedSkills.length}/12`, icon: "\u26A1" },
                    { label: "Quests Completed", value: gameState.completedQuests.length, icon: "\u{1F4CB}" },
                    { label: "Achievements", value: gameState.achievements.length, icon: "\u{1F3C6}" },
                    { label: "Streak", value: `${gameState.streak} days \u{1F525}`, icon: "\u{1F4C5}" },
                    { label: "Difficulty", value: player?.difficulty || "normal", icon: "\u{1F3AF}" },
                  ].map((stat) => (
                    <div key={stat.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                      <span style={{ color: "#64748b", fontSize: 13 }}>{stat.icon} {stat.label}</span>
                      <span style={{ color: "#e2e8f0", fontWeight: "bold", fontSize: 13 }}>{stat.value}</span>
                    </div>
                  ))}
                </div>
                <div style={cardStyle}>
                  <h3 style={{ color: "#10b981", marginBottom: 14, fontSize: 15 }}>{"\u{1F4B5}"} Financial Stats</h3>
                  {[
                    { label: "Credit Score", value: `${gameState.financialStats.creditScore}/850`, color: "#10b981" },
                    { label: "Net Worth", value: `$${gameState.financialStats.netWorth.toLocaleString()}`, color: "#3b82f6" },
                    { label: "Debt Level", value: `$${gameState.financialStats.debtLevel.toLocaleString()}`, color: "#ef4444" },
                    { label: "Emergency Fund", value: `$${gameState.financialStats.emergencyFund.toLocaleString()}`, color: "#f59e0b" },
                  ].map((stat) => (
                    <div key={stat.label} style={{ padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,.05)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ color: "#64748b", fontSize: 13 }}>{stat.label}</span>
                        <span style={{ color: stat.color, fontWeight: "bold", fontSize: 13 }}>{stat.value}</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ marginTop: 14, background: "rgba(99,102,241,.08)", borderRadius: 10, padding: "11px", border: "1px solid rgba(99,102,241,.18)" }}>
                    <p style={{ margin: 0, color: "#94a3b8", fontSize: 12, lineHeight: 1.5 }}>{"\u{1F4A1}"} Complete more quests to improve your financial stats and unlock your full potential!</p>
                  </div>
                </div>
              </div>
              <div style={{ ...cardStyle, gridColumn: "span 2" }}>
                <h3 style={{ color: "#f5c842", marginBottom: 16, fontSize: 15 }}>{"\u{1F4C8}"} Financial Intelligence Radar</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                  {[
                    { label: "Budgeting", score: Math.min(100, gameState.completedQuests.filter((q) => ["q1", "q10"].includes(q)).length * 50) },
                    { label: "Saving", score: Math.min(100, gameState.completedQuests.filter((q) => ["q2"].includes(q)).length * 100) },
                    { label: "Credit", score: Math.min(100, gameState.completedQuests.filter((q) => ["q3", "q11"].includes(q)).length * 50) },
                    { label: "Debt Mgmt", score: Math.min(100, gameState.completedQuests.filter((q) => ["q4"].includes(q)).length * 100) },
                    { label: "Investing", score: Math.min(100, gameState.completedQuests.filter((q) => ["q5", "q12"].includes(q)).length * 50) },
                    { label: "Retirement", score: Math.min(100, gameState.completedQuests.filter((q) => ["q6"].includes(q)).length * 100) },
                    { label: "Taxes", score: Math.min(100, gameState.completedQuests.filter((q) => ["q7"].includes(q)).length * 100) },
                    { label: "Real Estate", score: Math.min(100, gameState.completedQuests.filter((q) => ["q8"].includes(q)).length * 100) },
                  ].map((skill) => (
                    <div key={skill.label} style={{ textAlign: "center" }}>
                      <div style={{ color: "#64748b", fontSize: 12, marginBottom: 6 }}>{skill.label}</div>
                      <div style={{ position: "relative", display: "inline-block" }}>
                        <svg width={64} height={64} style={{ transform: "rotate(-90deg)" }}>
                          <circle cx={32} cy={32} r={26} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth={6} />
                          <circle cx={32} cy={32} r={26} fill="none" stroke="#6366f1" strokeWidth={6} strokeDasharray={`${skill.score * 1.633} 163.3`} strokeLinecap="round" />
                        </svg>
                        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", color: "#e2e8f0", fontSize: 13, fontWeight: "bold" }}>{skill.score}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SOCIAL HUB */}
          {view === "social" && (
            <SocialView player={player} gameState={gameState} />
          )}

        </div>
      </div>
    </div>
  );
}
