import { describe, expect, it } from 'vitest';
import { buildRecommendations, buildTopActions, estimateWeeklyGoal, getReductionPotential, getScoreExplanation } from '../utils/recommendations';

describe('recommendation utilities', () => {
  it('prioritizes recommendations from the highest emission source', () => {
    const result = { highestSource: { key: 'flights', value: 500 } };
    const recommendations = buildRecommendations(result);

    expect(recommendations[0].title).toBe('Flights priority');
    expect(recommendations.length).toBeGreaterThanOrEqual(1);
  });

  it('returns strong momentum message for high scores', () => {
    expect(getScoreExplanation(80, 'Moderate')).toContain('Excellent momentum');
  });

  it('returns a solid baseline message for medium scores', () => {
    expect(getScoreExplanation(60, 'Moderate')).toContain('Solid baseline');
  });

  it('returns a high-impact opportunity message for lower scores', () => {
    expect(getScoreExplanation(30, 'High')).toContain('High-impact opportunity');
  });

  it('builds top actions from the highest emission source', () => {
    const result = { highestSource: { key: 'electricity', value: 900 } };
    const topActions = buildTopActions(result);

    expect(topActions).toHaveLength(3);
    expect(topActions[0].title).toContain('Top action');
  });

  it('creates a weekly reduction target from the current footprint', () => {
    const goal = estimateWeeklyGoal({ total: 4200 });

    expect(goal.weeklyKg).toBeGreaterThan(0);
    expect(goal.description).toContain('kg CO2e');
  });

  it('estimates reduction potential for the highest source', () => {
    const estimate = getReductionPotential({ highestSource: { key: 'diet', value: 1900 } });

    expect(estimate).toContain('kg CO2e');
  });
});
