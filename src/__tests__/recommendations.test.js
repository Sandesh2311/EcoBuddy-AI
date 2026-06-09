import { describe, expect, it } from 'vitest';
import { buildRecommendations, getScoreExplanation } from '../utils/recommendations';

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
});
