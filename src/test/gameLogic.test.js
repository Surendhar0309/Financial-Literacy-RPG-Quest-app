import { describe, it, expect } from 'vitest';
import {
  xpToNextLevel,
  calculateCompoundInterest,
  calculateTax,
  calculateFI,
  checkAchievements,
  processQuestCompletion,
  processSkillUnlock,
  getQuestsByStatus,
  canUnlockSkill,
  calculateQuestScore,
  calculateQuestRewards,
} from '../gameLogic.js';
import { INITIAL_STATE, SKILL_TREE } from '../gameData.js';

describe('xpToNextLevel', () => {
  it('returns 200 for level 1', () => {
    expect(xpToNextLevel(1)).toBe(200);
  });

  it('returns 300 for level 2', () => {
    expect(xpToNextLevel(2)).toBe(300);
  });

  it('returns 500 for level 4', () => {
    expect(xpToNextLevel(4)).toBe(500);
  });

  it('returns 1100 for level 10', () => {
    expect(xpToNextLevel(10)).toBe(1100);
  });

  it('scales linearly with level', () => {
    for (let level = 1; level <= 20; level++) {
      expect(xpToNextLevel(level)).toBe(100 * (level + 1));
    }
  });
});

describe('calculateCompoundInterest', () => {
  it('calculates correctly with no monthly contribution', () => {
    const result = calculateCompoundInterest(10000, 10, 10, 0);
    expect(result.finalAmount).toBeCloseTo(25937.42, 0);
    expect(result.totalContrib).toBe(10000);
    expect(result.totalGrowth).toBeCloseTo(15937.42, 0);
  });

  it('calculates correctly with monthly contributions', () => {
    const result = calculateCompoundInterest(5000, 8, 30, 200);
    expect(result.totalContrib).toBe(5000 + 200 * 12 * 30);
    expect(result.finalAmount).toBeGreaterThan(result.totalContrib);
    expect(result.totalGrowth).toBe(result.finalAmount - result.totalContrib);
  });

  it('returns near-principal when rate is very small and no monthly', () => {
    const result = calculateCompoundInterest(10000, 0.001, 10, 0);
    expect(result.finalAmount).toBeCloseTo(10001, 0);
  });

  it('growth increases with higher rate', () => {
    const low = calculateCompoundInterest(10000, 5, 20, 100);
    const high = calculateCompoundInterest(10000, 10, 20, 100);
    expect(high.finalAmount).toBeGreaterThan(low.finalAmount);
  });

  it('growth increases with more years', () => {
    const short = calculateCompoundInterest(10000, 8, 10, 200);
    const long = calculateCompoundInterest(10000, 8, 30, 200);
    expect(long.finalAmount).toBeGreaterThan(short.finalAmount);
  });
});

describe('calculateTax', () => {
  const brackets = [
    { min: 0, max: 11000, rate: 0.10 },
    { min: 11000, max: 44725, rate: 0.12 },
    { min: 44725, max: 95375, rate: 0.22 },
    { min: 95375, max: 200000, rate: 0.24 },
  ];

  it('calculates tax for income in first bracket only', () => {
    const result = calculateTax(10000, brackets);
    expect(result.taxTotal).toBe(1000);
    expect(result.effectiveRate).toBeCloseTo(10, 1);
  });

  it('calculates tax for income spanning two brackets', () => {
    const result = calculateTax(30000, brackets);
    const expected = 11000 * 0.10 + (30000 - 11000) * 0.12;
    expect(result.taxTotal).toBeCloseTo(expected, 2);
  });

  it('calculates tax for income spanning three brackets', () => {
    const result = calculateTax(60000, brackets);
    const expected = 11000 * 0.10 + (44725 - 11000) * 0.12 + (60000 - 44725) * 0.22;
    expect(result.taxTotal).toBeCloseTo(expected, 2);
  });

  it('has effective rate lower than marginal rate', () => {
    const result = calculateTax(60000, brackets);
    expect(result.effectiveRate).toBeLessThan(22);
    expect(result.effectiveRate).toBeGreaterThan(10);
  });

  it('returns 0 for 0 income', () => {
    const result = calculateTax(0, brackets);
    expect(result.taxTotal).toBe(0);
    expect(result.effectiveRate).toBe(0);
  });

  it('breakdown has correct number of entries', () => {
    const result = calculateTax(60000, brackets);
    expect(result.breakdown).toHaveLength(4);
  });
});

describe('calculateFI', () => {
  it('calculates FI number correctly (annual expenses * 25)', () => {
    const result = calculateFI(4000, 1500, 50000, 7);
    expect(result.fiNumber).toBe(4000 * 12 * 25);
    expect(result.annualExpenses).toBe(48000);
  });

  it('returns 0 years when already at FI', () => {
    const result = calculateFI(4000, 1500, 1200001, 7);
    expect(result.yearsToFI).toBe(0);
  });

  it('higher savings rate means fewer years to FI', () => {
    const low = calculateFI(4000, 500, 50000, 7);
    const high = calculateFI(4000, 2000, 50000, 7);
    expect(high.yearsToFI).toBeLessThan(low.yearsToFI);
  });

  it('higher expenses means higher FI number', () => {
    const low = calculateFI(3000, 1500, 50000, 7);
    const high = calculateFI(5000, 1500, 50000, 7);
    expect(high.fiNumber).toBeGreaterThan(low.fiNumber);
  });
});

describe('checkAchievements', () => {
  it('awards first_steps for first quest completion', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1'], achievements: [], level: 1, gold: 50, streak: 7 };
    const result = { score: 80, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('first_steps');
  });

  it('awards emergency_ready when q2 is completed', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1', 'q2'], achievements: [], level: 2, gold: 150, streak: 7 };
    const result = { score: 80, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('emergency_ready');
  });

  it('awards perfect_score for 100% score', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1'], achievements: [], level: 1, gold: 50, streak: 1 };
    const result = { score: 100, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('perfect_score');
  });

  it('awards speed_learner for under 60 seconds', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1'], achievements: [], level: 1, gold: 50, streak: 1 };
    const result = { score: 80, timeTaken: 45 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('speed_learner');
  });

  it('awards streak_7 for 7-day streak', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1'], achievements: [], level: 1, gold: 50, streak: 7 };
    const result = { score: 80, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('streak_7');
  });

  it('awards wealth_1k when gold >= 1000', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1', 'q2'], achievements: [], level: 2, gold: 1200, streak: 1 };
    const result = { score: 80, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('wealth_1k');
  });

  it('awards level_5 at level 5', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1', 'q2', 'q3'], achievements: [], level: 5, gold: 200, streak: 1 };
    const result = { score: 80, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('level_5');
  });

  it('does not re-award existing achievements', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1'], achievements: ['first_steps'], level: 1, gold: 50, streak: 7 };
    const result = { score: 80, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).not.toContain('first_steps');
  });

  it('awards quest_master for 6+ completed quests', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1', 'q2', 'q3', 'q4', 'q5', 'q9'], achievements: [], level: 8, gold: 2000, streak: 1 };
    const result = { score: 80, timeTaken: 120 };
    const earned = checkAchievements(state, result);
    expect(earned).toContain('quest_master');
  });
});

describe('processQuestCompletion', () => {
  it('adds XP and gold', () => {
    const result = { xp: 100, gold: 50, score: 100, questId: 'q1', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    expect(newState.xp).toBe(100);
    expect(newState.gold).toBe(50);
  });

  it('adds quest to completedQuests', () => {
    const result = { xp: 100, gold: 50, score: 100, questId: 'q1', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    expect(newState.completedQuests).toContain('q1');
  });

  it('triggers level up when XP exceeds threshold', () => {
    const result = { xp: 250, gold: 50, score: 100, questId: 'q1', timeTaken: 120 };
    const { newState, leveledUp } = processQuestCompletion(INITIAL_STATE, result);
    expect(leveledUp).toBe(true);
    expect(newState.level).toBe(2);
    expect(newState.skillPoints).toBe(INITIAL_STATE.skillPoints + 1);
  });

  it('carries over remaining XP after level up', () => {
    const result = { xp: 250, gold: 50, score: 100, questId: 'q1', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    // Level 1 needs 200 XP, so 250 - 200 = 50 remaining
    expect(newState.xp).toBe(50);
  });

  it('handles multiple level ups', () => {
    const result = { xp: 600, gold: 50, score: 100, questId: 'q1', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    // Level 1 needs 200, level 2 needs 300 => 200+300=500, remaining 100
    // Level 3 needs 400 => not enough
    expect(newState.level).toBe(3);
    expect(newState.xp).toBe(100);
  });

  it('updates financial stats for q2 (emergency fund)', () => {
    const result = { xp: 200, gold: 100, score: 100, questId: 'q2', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    expect(newState.financialStats.emergencyFund).toBe(1000);
  });

  it('updates credit score for q3', () => {
    const result = { xp: 250, gold: 150, score: 100, questId: 'q3', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    expect(newState.financialStats.creditScore).toBe(650);
  });

  it('caps credit score at 850', () => {
    const state = { ...INITIAL_STATE, financialStats: { ...INITIAL_STATE.financialStats, creditScore: 840 } };
    const result = { xp: 250, gold: 150, score: 100, questId: 'q3', timeTaken: 120 };
    const { newState } = processQuestCompletion(state, result);
    expect(newState.financialStats.creditScore).toBe(850);
  });

  it('reduces debt for q4', () => {
    const result = { xp: 400, gold: 250, score: 100, questId: 'q4', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    expect(newState.financialStats.debtLevel).toBe(30000);
  });

  it('does not let debt go below 0', () => {
    const state = { ...INITIAL_STATE, financialStats: { ...INITIAL_STATE.financialStats, debtLevel: 5000 } };
    const result = { xp: 400, gold: 250, score: 100, questId: 'q4', timeTaken: 120 };
    const { newState } = processQuestCompletion(state, result);
    expect(newState.financialStats.debtLevel).toBe(0);
  });

  it('increases net worth for q5', () => {
    const result = { xp: 500, gold: 300, score: 100, questId: 'q5', timeTaken: 120 };
    const { newState } = processQuestCompletion(INITIAL_STATE, result);
    expect(newState.financialStats.netWorth).toBe(5000);
  });

  it('earns achievements on quest completion', () => {
    const result = { xp: 100, gold: 50, score: 100, questId: 'q1', timeTaken: 45 };
    const { earnedAchievements } = processQuestCompletion(INITIAL_STATE, result);
    expect(earnedAchievements).toContain('first_steps');
    expect(earnedAchievements).toContain('perfect_score');
    expect(earnedAchievements).toContain('speed_learner');
  });
});

describe('processSkillUnlock', () => {
  it('unlocks skill when enough points', () => {
    const { newState, success } = processSkillUnlock(INITIAL_STATE, 'salary1', 1);
    expect(success).toBe(true);
    expect(newState.unlockedSkills).toContain('salary1');
    expect(newState.skillPoints).toBe(2);
  });

  it('fails when not enough skill points', () => {
    const state = { ...INITIAL_STATE, skillPoints: 0 };
    const { newState, success } = processSkillUnlock(state, 'salary1', 1);
    expect(success).toBe(false);
    expect(newState).toBe(state);
  });

  it('deducts the correct cost', () => {
    const { newState } = processSkillUnlock(INITIAL_STATE, 'salary2', 2);
    expect(newState.skillPoints).toBe(1);
  });

  it('adds the skill to unlockedSkills array', () => {
    const state = { ...INITIAL_STATE, unlockedSkills: ['salary1'] };
    const { newState } = processSkillUnlock(state, 'salary2', 2);
    expect(newState.unlockedSkills).toEqual(['salary1', 'salary2']);
  });
});

describe('getQuestsByStatus', () => {
  it('returns all quests as available at level 1 that require level 1', () => {
    const { available } = getQuestsByStatus(INITIAL_STATE);
    expect(available.length).toBeGreaterThan(0);
    available.forEach(q => {
      expect(q.requiredLevel).toBeLessThanOrEqual(1);
    });
  });

  it('returns no completed quests for initial state', () => {
    const { completed } = getQuestsByStatus(INITIAL_STATE);
    expect(completed).toHaveLength(0);
  });

  it('moves quests to locked when level is too low', () => {
    const { locked } = getQuestsByStatus(INITIAL_STATE);
    expect(locked.length).toBeGreaterThan(0);
    locked.forEach(q => {
      expect(q.requiredLevel).toBeGreaterThan(1);
    });
  });

  it('moves completed quests out of available', () => {
    const state = { ...INITIAL_STATE, completedQuests: ['q1'] };
    const { available, completed } = getQuestsByStatus(state);
    expect(completed).toHaveLength(1);
    expect(available.find(q => q.id === 'q1')).toBeUndefined();
  });

  it('unlocks more quests at higher levels', () => {
    const lowLevel = getQuestsByStatus(INITIAL_STATE);
    const highLevel = getQuestsByStatus({ ...INITIAL_STATE, level: 20 });
    expect(highLevel.available.length).toBeGreaterThan(lowLevel.available.length);
  });
});

describe('canUnlockSkill', () => {
  it('returns true for skill with no requirements and enough points', () => {
    expect(canUnlockSkill('salary1', [], 3, SKILL_TREE)).toBe(true);
  });

  it('returns false for already unlocked skill', () => {
    expect(canUnlockSkill('salary1', ['salary1'], 3, SKILL_TREE)).toBe(false);
  });

  it('returns false when prerequisite not met', () => {
    expect(canUnlockSkill('salary2', [], 3, SKILL_TREE)).toBe(false);
  });

  it('returns true when prerequisite is met', () => {
    expect(canUnlockSkill('salary2', ['salary1'], 3, SKILL_TREE)).toBe(true);
  });

  it('returns false when not enough skill points', () => {
    expect(canUnlockSkill('salary1', [], 0, SKILL_TREE)).toBe(false);
  });

  it('returns false for non-existent skill', () => {
    expect(canUnlockSkill('nonexistent', [], 3, SKILL_TREE)).toBe(false);
  });

  it('correctly handles expensive skills', () => {
    expect(canUnlockSkill('entrepreneur', ['hustle'], 2, SKILL_TREE)).toBe(false);
    expect(canUnlockSkill('entrepreneur', ['hustle'], 3, SKILL_TREE)).toBe(true);
  });
});

describe('calculateQuestScore', () => {
  it('returns 100 for all correct', () => {
    const answers = [{ correct: true }, { correct: true }, { correct: true }];
    expect(calculateQuestScore(answers, 3)).toBe(100);
  });

  it('returns 0 for all incorrect', () => {
    const answers = [{ correct: false }, { correct: false }, { correct: false }];
    expect(calculateQuestScore(answers, 3)).toBe(0);
  });

  it('returns 67 for 2/3 correct', () => {
    const answers = [{ correct: true }, { correct: true }, { correct: false }];
    expect(calculateQuestScore(answers, 3)).toBe(67);
  });

  it('returns 33 for 1/3 correct', () => {
    const answers = [{ correct: true }, { correct: false }, { correct: false }];
    expect(calculateQuestScore(answers, 3)).toBe(33);
  });
});

describe('calculateQuestRewards', () => {
  it('gives full rewards at 100% score', () => {
    const quest = { xpReward: 100, goldReward: 50 };
    const { xpEarned, goldEarned } = calculateQuestRewards(quest, 100);
    expect(xpEarned).toBe(100);
    expect(goldEarned).toBe(50);
  });

  it('gives 0 rewards at 0% score', () => {
    const quest = { xpReward: 100, goldReward: 50 };
    const { xpEarned, goldEarned } = calculateQuestRewards(quest, 0);
    expect(xpEarned).toBe(0);
    expect(goldEarned).toBe(0);
  });

  it('gives partial rewards at 50% score', () => {
    const quest = { xpReward: 200, goldReward: 100 };
    const { xpEarned, goldEarned } = calculateQuestRewards(quest, 50);
    expect(xpEarned).toBe(100);
    expect(goldEarned).toBe(50);
  });

  it('rounds rewards correctly', () => {
    const quest = { xpReward: 100, goldReward: 50 };
    const { xpEarned, goldEarned } = calculateQuestRewards(quest, 33);
    expect(xpEarned).toBe(33);
    expect(goldEarned).toBe(17);
  });
});
