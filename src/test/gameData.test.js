import { describe, it, expect } from 'vitest';
import {
  QUESTS,
  ACHIEVEMENTS,
  MINI_GAMES,
  SKILL_TREE,
  INITIAL_STATE,
  rarityColors,
  categoryColors,
  C,
} from '../gameData.js';

describe('QUESTS data integrity', () => {
  it('has 12 quests', () => {
    expect(QUESTS).toHaveLength(12);
  });

  it('each quest has required fields', () => {
    QUESTS.forEach(quest => {
      expect(quest).toHaveProperty('id');
      expect(quest).toHaveProperty('title');
      expect(quest).toHaveProperty('category');
      expect(quest).toHaveProperty('icon');
      expect(quest).toHaveProperty('difficulty');
      expect(quest).toHaveProperty('xpReward');
      expect(quest).toHaveProperty('goldReward');
      expect(quest).toHaveProperty('requiredLevel');
      expect(quest).toHaveProperty('description');
      expect(quest).toHaveProperty('questions');
    });
  });

  it('each quest has unique ID', () => {
    const ids = QUESTS.map(q => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('each quest has at least 3 questions', () => {
    QUESTS.forEach(quest => {
      expect(quest.questions.length).toBeGreaterThanOrEqual(3);
    });
  });

  it('each question has valid correct answer index', () => {
    QUESTS.forEach(quest => {
      quest.questions.forEach(q => {
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(q.options.length);
      });
    });
  });

  it('each question has exactly 4 options', () => {
    QUESTS.forEach(quest => {
      quest.questions.forEach(q => {
        expect(q.options).toHaveLength(4);
      });
    });
  });

  it('each question has an explanation', () => {
    QUESTS.forEach(quest => {
      quest.questions.forEach(q => {
        expect(q.explanation).toBeTruthy();
        expect(q.explanation.length).toBeGreaterThan(10);
      });
    });
  });

  it('difficulty ranges from 1 to 5', () => {
    QUESTS.forEach(quest => {
      expect(quest.difficulty).toBeGreaterThanOrEqual(1);
      expect(quest.difficulty).toBeLessThanOrEqual(5);
    });
  });

  it('xpReward is positive', () => {
    QUESTS.forEach(quest => {
      expect(quest.xpReward).toBeGreaterThan(0);
    });
  });

  it('goldReward is positive', () => {
    QUESTS.forEach(quest => {
      expect(quest.goldReward).toBeGreaterThan(0);
    });
  });

  it('requiredLevel is at least 1', () => {
    QUESTS.forEach(quest => {
      expect(quest.requiredLevel).toBeGreaterThanOrEqual(1);
    });
  });

  it('categories match known category colors', () => {
    QUESTS.forEach(quest => {
      expect(categoryColors).toHaveProperty(quest.category);
    });
  });

  it('harder quests generally give more XP', () => {
    const avgByDifficulty = {};
    QUESTS.forEach(q => {
      if (!avgByDifficulty[q.difficulty]) avgByDifficulty[q.difficulty] = [];
      avgByDifficulty[q.difficulty].push(q.xpReward);
    });
    const diffs = Object.keys(avgByDifficulty).map(Number).sort((a, b) => a - b);
    for (let i = 0; i < diffs.length - 1; i++) {
      const avgLow = avgByDifficulty[diffs[i]].reduce((a, b) => a + b, 0) / avgByDifficulty[diffs[i]].length;
      const avgHigh = avgByDifficulty[diffs[i + 1]].reduce((a, b) => a + b, 0) / avgByDifficulty[diffs[i + 1]].length;
      expect(avgHigh).toBeGreaterThanOrEqual(avgLow);
    }
  });
});

describe('ACHIEVEMENTS data integrity', () => {
  it('has 20 achievements', () => {
    expect(ACHIEVEMENTS).toHaveLength(20);
  });

  it('each achievement has required fields', () => {
    ACHIEVEMENTS.forEach(ach => {
      expect(ach).toHaveProperty('id');
      expect(ach).toHaveProperty('name');
      expect(ach).toHaveProperty('icon');
      expect(ach).toHaveProperty('desc');
      expect(ach).toHaveProperty('rarity');
    });
  });

  it('each achievement has unique ID', () => {
    const ids = ACHIEVEMENTS.map(a => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('rarities are valid', () => {
    const validRarities = ['common', 'rare', 'epic', 'legendary'];
    ACHIEVEMENTS.forEach(ach => {
      expect(validRarities).toContain(ach.rarity);
    });
  });

  it('rarities have corresponding colors', () => {
    ACHIEVEMENTS.forEach(ach => {
      expect(rarityColors).toHaveProperty(ach.rarity);
    });
  });
});

describe('MINI_GAMES data integrity', () => {
  it('has 6 mini-games', () => {
    expect(MINI_GAMES).toHaveLength(6);
  });

  it('each mini-game has required fields', () => {
    MINI_GAMES.forEach(game => {
      expect(game).toHaveProperty('id');
      expect(game).toHaveProperty('name');
      expect(game).toHaveProperty('icon');
      expect(game).toHaveProperty('desc');
      expect(game).toHaveProperty('category');
    });
  });

  it('each mini-game has unique ID', () => {
    const ids = MINI_GAMES.map(g => g.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('SKILL_TREE data integrity', () => {
  it('has 3 branches', () => {
    expect(Object.keys(SKILL_TREE)).toHaveLength(3);
  });

  it('each branch has required fields', () => {
    Object.values(SKILL_TREE).forEach(branch => {
      expect(branch).toHaveProperty('label');
      expect(branch).toHaveProperty('color');
      expect(branch).toHaveProperty('icon');
      expect(branch).toHaveProperty('desc');
      expect(branch).toHaveProperty('skills');
    });
  });

  it('each skill has required fields', () => {
    Object.values(SKILL_TREE).forEach(branch => {
      branch.skills.forEach(skill => {
        expect(skill).toHaveProperty('id');
        expect(skill).toHaveProperty('name');
        expect(skill).toHaveProperty('effect');
        expect(skill).toHaveProperty('cost');
        expect(skill.cost).toBeGreaterThan(0);
      });
    });
  });

  it('all skill IDs are unique across branches', () => {
    const allSkillIds = Object.values(SKILL_TREE).flatMap(b => b.skills.map(s => s.id));
    expect(new Set(allSkillIds).size).toBe(allSkillIds.length);
  });

  it('skill prerequisites reference valid skills within same branch', () => {
    Object.values(SKILL_TREE).forEach(branch => {
      const branchSkillIds = branch.skills.map(s => s.id);
      branch.skills.forEach(skill => {
        if (skill.requires) {
          expect(branchSkillIds).toContain(skill.requires);
        }
      });
    });
  });

  it('each branch has 4 skills', () => {
    Object.values(SKILL_TREE).forEach(branch => {
      expect(branch.skills).toHaveLength(4);
    });
  });

  it('skill costs are between 1 and 3', () => {
    Object.values(SKILL_TREE).forEach(branch => {
      branch.skills.forEach(skill => {
        expect(skill.cost).toBeGreaterThanOrEqual(1);
        expect(skill.cost).toBeLessThanOrEqual(3);
      });
    });
  });
});

describe('INITIAL_STATE', () => {
  it('starts at level 1', () => {
    expect(INITIAL_STATE.level).toBe(1);
  });

  it('starts with 0 XP', () => {
    expect(INITIAL_STATE.xp).toBe(0);
  });

  it('starts with 0 gold', () => {
    expect(INITIAL_STATE.gold).toBe(0);
  });

  it('starts with 3 skill points', () => {
    expect(INITIAL_STATE.skillPoints).toBe(3);
  });

  it('starts with empty arrays for unlocked, completed, achievements', () => {
    expect(INITIAL_STATE.unlockedSkills).toEqual([]);
    expect(INITIAL_STATE.completedQuests).toEqual([]);
    expect(INITIAL_STATE.achievements).toEqual([]);
  });

  it('has financial stats with realistic defaults', () => {
    expect(INITIAL_STATE.financialStats.creditScore).toBe(620);
    expect(INITIAL_STATE.financialStats.netWorth).toBe(0);
    expect(INITIAL_STATE.financialStats.debtLevel).toBe(45000);
    expect(INITIAL_STATE.financialStats.emergencyFund).toBe(0);
    expect(INITIAL_STATE.financialStats.savingsRate).toBe(0);
  });

  it('has weekly progress initialized to 0', () => {
    expect(INITIAL_STATE.weeklyProgress.quests).toBe(0);
    expect(INITIAL_STATE.weeklyProgress.gold).toBe(0);
    expect(INITIAL_STATE.weeklyProgress.achievements).toBe(0);
  });
});

describe('Design tokens (C)', () => {
  it('has all required color tokens', () => {
    const requiredKeys = ['bg', 'surface', 'card', 'border', 'borderHover',
      'gold', 'goldDim', 'purple', 'purpleLight', 'purpleDim',
      'blue', 'green', 'red', 'orange', 'text', 'muted', 'subtle'];
    requiredKeys.forEach(key => {
      expect(C).toHaveProperty(key);
    });
  });

  it('all color values are strings', () => {
    Object.values(C).forEach(val => {
      expect(typeof val).toBe('string');
    });
  });
});

describe('rarityColors', () => {
  it('has entries for all rarity levels', () => {
    expect(rarityColors).toHaveProperty('common');
    expect(rarityColors).toHaveProperty('rare');
    expect(rarityColors).toHaveProperty('epic');
    expect(rarityColors).toHaveProperty('legendary');
  });

  it('each entry has bg, text, and border colors', () => {
    Object.values(rarityColors).forEach(colors => {
      expect(colors).toHaveProperty('bg');
      expect(colors).toHaveProperty('text');
      expect(colors).toHaveProperty('border');
    });
  });
});

describe('categoryColors', () => {
  it('has colors for all quest categories', () => {
    const categories = [...new Set(QUESTS.map(q => q.category))];
    categories.forEach(cat => {
      expect(categoryColors).toHaveProperty(cat);
    });
  });
});
