import { describe, expect, it } from 'vitest';
import { getLocalResponse } from '../services/gemini';

describe('Gemini local response matching', () => {
  it('returns a predefined answer for exact normalized questions', () => {
    const response = getLocalResponse('How do I calculate carbon footprint?');
    expect(response).toContain('Calculate your carbon footprint');
  });

  it('falls back to keyword responses when an exact question is not recognized', () => {
    const response = getLocalResponse('Tell me about travel emissions and transport');
    expect(response).toContain('greener');
  });

  it('returns a fuzzy match for related phrase variants', () => {
    const response = getLocalResponse('walking versus driving');
    expect(response).toContain('Walking produces no emissions');
  });

  it('returns null when there is no meaningful match', () => {
    expect(getLocalResponse('I love coding in the park')).toBeNull();
  });
});
