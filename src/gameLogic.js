import { QUESTS } from './gameData.js';

/**
 * Calculate XP needed for the next level.
 * Formula: 100 * (level + 1)
 */
export function xpToNextLevel(level) {
  return 100 * (level + 1);
}

/**
 * Calculate compound interest with monthly contributions.
 * @param {number} principal - Starting amount
 * @param {number} rate - Annual interest rate (percentage, e.g. 8 for 8%)
 * @param {number} years - Number of years
 * @param {number} monthly - Monthly contribution
 * @returns {{ finalAmount: number, totalContrib: number, totalGrowth: number }}
 */
export function calculateCompoundInterest(principal, rate, years, monthly) {
  const finalAmount = principal * Math.pow(1 + rate / 100, years) +
    monthly * 12 * ((Math.pow(1 + rate / 100, years) - 1) / (rate / 100));
  const totalContrib = principal + monthly * 12 * years;
  const totalGrowth = finalAmount - totalContrib;
  return { finalAmount, totalContrib, totalGrowth };
}

/**
 * Calculate tax using progressive bracket system.
 * @param {number} income - Annual income
 * @param {Array<{min: number, max: number, rate: number}>} brackets - Tax brackets
 * @returns {{ taxTotal: number, effectiveRate: number, breakdown: Array }}
 */
export function calculateTax(income, brackets) {
  let taxTotal = 0;
  const breakdown = brackets.map(b => {
    if (income <= b.min) return { ...b, taxable: 0, tax: 0 };
    const taxable = Math.min(income, b.max) - b.min;
    const tax = taxable * b.rate;
    taxTotal += tax;
    return { ...b, taxable, tax };
  });
  const effectiveRate = income > 0 ? (taxTotal / income) * 100 : 0;
  return { taxTotal, effectiveRate, breakdown };
}

/**
 * Calculate Financial Independence number and years to FI.
 * @param {number} monthlyExpenses
 * @param {number} monthlySavings
 * @param {number} currentSavings
 * @param {number} returnRate - Annual return rate (percentage)
 * @returns {{ fiNumber: number, yearsToFI: number, annualExpenses: number }}
 */
export function calculateFI(monthlyExpenses, monthlySavings, currentSavings, returnRate) {
  const annualExpenses = monthlyExpenses * 12;
  const fiNumber = annualExpenses * 25;
  const annualSavings = monthlySavings * 12;
  const remaining = fiNumber - currentSavings;
  let yearsToFI = 0;
  if (remaining > 0) {
    yearsToFI = Math.log(fiNumber / currentSavings) /
      Math.log(1 + annualSavings / currentSavings + (returnRate / 100));
  }
  return { fiNumber, yearsToFI, annualExpenses };
}

/**
 * Determine which achievements are earned based on game state.
 * @param {object} gameState
 * @param {object} result - Quest completion result
 * @returns {string[]} - Array of newly earned achievement IDs
 */
export function checkAchievements(gameState, result) {
  const earned = [];
  const add = (id) => { if (!gameState.achievements.includes(id)) earned.push(id); };

  if (gameState.completedQuests.length === 1) add("first_steps");
  if (gameState.completedQuests.includes("q2")) add("emergency_ready");
  if (gameState.completedQuests.includes("q3")) add("credit_master");
  if (gameState.completedQuests.includes("q4")) add("debt_destroyer");
  if (gameState.completedQuests.includes("q5")) add("first_investor");
  if (gameState.completedQuests.includes("q7")) add("tax_savvy");
  if (gameState.completedQuests.includes("q8")) add("homeowner");
  if (gameState.completedQuests.includes("q9")) add("insurance_pro");
  if (gameState.completedQuests.includes("q10")) add("budget_guru");
  if (gameState.completedQuests.includes("q11")) add("credit_analyst");
  if (gameState.completedQuests.includes("q12")) add("fi_ready");
  if (result.score === 100) add("perfect_score");
  if (gameState.level >= 5) add("level_5");
  if (gameState.level >= 10) add("level_10");
  if (gameState.level >= 20) add("level_20");
  if (gameState.gold >= 1000) add("wealth_1k");
  if (gameState.gold >= 5000) add("wealth_5k");
  if (result.timeTaken < 60) add("speed_learner");
  if (gameState.streak >= 7) add("streak_7");
  if (gameState.completedQuests.length >= 6) add("quest_master");

  return earned;
}

/**
 * Process a quest completion and return the updated game state.
 * @param {object} gameState - Current game state
 * @param {object} result - Quest result { xp, gold, score, questId, timeTaken }
 * @returns {{ newState: object, earnedAchievements: string[], leveledUp: boolean }}
 */
export function processQuestCompletion(gameState, result) {
  const ns = { ...gameState };
  ns.xp += result.xp;
  ns.gold += result.gold;
  ns.completedQuests = [...ns.completedQuests, result.questId];

  let leveledUp = false;
  while (ns.xp >= xpToNextLevel(ns.level)) {
    ns.xp -= xpToNextLevel(ns.level);
    ns.level += 1;
    ns.skillPoints += 1;
    leveledUp = true;
  }

  // Financial stat updates
  ns.financialStats = { ...ns.financialStats };
  if (result.questId === "q2") ns.financialStats.emergencyFund = 1000;
  if (result.questId === "q3") ns.financialStats.creditScore = Math.min(850, ns.financialStats.creditScore + 30);
  if (result.questId === "q4") ns.financialStats.debtLevel = Math.max(0, ns.financialStats.debtLevel - 15000);
  if (result.questId === "q5") ns.financialStats.netWorth = ns.financialStats.netWorth + 5000;
  if (result.questId === "q6") ns.financialStats.netWorth = ns.financialStats.netWorth + 10000;
  if (result.questId === "q11") ns.financialStats.creditScore = Math.min(850, ns.financialStats.creditScore + 20);

  // Achievements
  const earnedAchievements = checkAchievements(ns, result);
  ns.achievements = [...ns.achievements, ...earnedAchievements];

  return { newState: ns, earnedAchievements, leveledUp };
}

/**
 * Process a skill unlock attempt.
 * @param {object} gameState - Current game state
 * @param {string} skillId - Skill to unlock
 * @param {number} cost - Skill point cost
 * @returns {{ newState: object, success: boolean }}
 */
export function processSkillUnlock(gameState, skillId, cost) {
  if (gameState.skillPoints < cost) {
    return { newState: gameState, success: false };
  }
  const newState = {
    ...gameState,
    skillPoints: gameState.skillPoints - cost,
    unlockedSkills: [...gameState.unlockedSkills, skillId],
  };
  return { newState, success: true };
}

/**
 * Get available quests based on game state.
 * @param {object} gameState
 * @returns {{ available: Array, completed: Array, locked: Array }}
 */
export function getQuestsByStatus(gameState) {
  const available = QUESTS.filter(q => !gameState.completedQuests.includes(q.id) && q.requiredLevel <= gameState.level);
  const completed = QUESTS.filter(q => gameState.completedQuests.includes(q.id));
  const locked = QUESTS.filter(q => !gameState.completedQuests.includes(q.id) && q.requiredLevel > gameState.level);
  return { available, completed, locked };
}

/**
 * Check if a skill can be unlocked.
 * @param {string} skillId
 * @param {string[]} unlockedSkills
 * @param {number} skillPoints
 * @param {object} skillTree - SKILL_TREE data
 * @returns {boolean}
 */
export function canUnlockSkill(skillId, unlockedSkills, skillPoints, skillTree) {
  for (const branch of Object.values(skillTree)) {
    const skill = branch.skills.find(s => s.id === skillId);
    if (skill) {
      const alreadyUnlocked = unlockedSkills.includes(skill.id);
      const reqMet = !skill.requires || unlockedSkills.includes(skill.requires);
      return !alreadyUnlocked && reqMet && skillPoints >= skill.cost;
    }
  }
  return false;
}

/**
 * Calculate quest score.
 * @param {Array<{correct: boolean}>} answers
 * @param {number} totalQuestions
 * @returns {number} Score percentage (0-100)
 */
export function calculateQuestScore(answers, totalQuestions) {
  const correct = answers.filter(a => a.correct).length;
  return Math.round((correct / totalQuestions) * 100);
}

/**
 * Calculate XP and gold earned from a quest based on score.
 * @param {object} quest - Quest data
 * @param {number} score - Score percentage (0-100)
 * @returns {{ xpEarned: number, goldEarned: number }}
 */
export function calculateQuestRewards(quest, score) {
  const xpEarned = Math.round(quest.xpReward * (score / 100));
  const goldEarned = Math.round(quest.goldReward * (score / 100));
  return { xpEarned, goldEarned };
}
