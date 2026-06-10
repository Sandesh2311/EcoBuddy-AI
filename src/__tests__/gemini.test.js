import { afterEach, describe, expect, it, vi } from 'vitest';
import { getLocalResponse, askGemini } from '../services/gemini';

const assessment = {
  transportation: { dailyDistanceKm: 8, vehicleType: 'car' },
  electricity: { monthlyKwh: 120, acHoursPerDay: 2, appliances: 4 },
  food: { dietType: 'vegetarian' },
  flights: { flightsPerYear: 0 },
  lifestyle: { plasticUsage: 'low', waterUsage: 'moderate' },
};

const result = {
  total: 4200,
  totalTonnes: 4.2,
  category: 'moderate',
  ecoScore: 60,
  highestSource: { key: 'transportation', value: 1800 },
};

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

  it('normalizes punctuation and apostrophes when matching a keyword response', () => {
    const response = getLocalResponse("How's the AC power usage?");
    expect(response).toContain('AC energy use');
  });
});

describe('Gemini askGemini API flow', () => {
  let originalApiKey;
  let originalFetch;
  let originalWindowFetch;

  beforeEach(() => {
    originalApiKey = globalThis.process?.env?.VITE_GEMINI_API_KEY;
    originalFetch = globalThis.fetch;
    originalWindowFetch = typeof window !== 'undefined' ? window.fetch : undefined;
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalApiKey !== undefined) {
      if (globalThis.process?.env) {
        globalThis.process.env.VITE_GEMINI_API_KEY = originalApiKey;
      }
    } else if (globalThis.process?.env) {
      delete globalThis.process.env.VITE_GEMINI_API_KEY;
    }
    globalThis.fetch = originalFetch;
    if (typeof window !== 'undefined') {
      window.fetch = originalWindowFetch;
    }
  });

  it('returns a fallback response when Gemini API key is not configured', async () => {
    if (globalThis.process?.env) {
      globalThis.process.env.VITE_GEMINI_API_KEY = '';
    }

    const response = await askGemini({ message: 'What should I do next?', assessment, result });

    expect(response.fallback).toBe(true);
    expect(response.text).toContain('Gemini is not configured yet');
    expect(response.text).toContain(result.highestSource.key);
  });

  it('calls the Gemini API and returns the remote text when configured', async () => {
    if (globalThis.process?.env) {
      globalThis.process.env.VITE_GEMINI_API_KEY = 'test-key';
    }
    const fetchMock = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ candidates: [{ content: { parts: [{ text: 'Live Gemini answer.' }] } }] }),
    });

    Object.defineProperty(globalThis, 'fetch', {
      value: fetchMock,
      configurable: true,
      writable: true,
    });
    if (typeof window !== 'undefined') {
      Object.defineProperty(window, 'fetch', {
        value: fetchMock,
        configurable: true,
        writable: true,
      });
    }

    const response = await askGemini({ message: 'How do I reduce my impact?', assessment, result });

    expect(response.fallback).toBe(false);
    expect(response.text).toBe('Live Gemini answer.');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toContain('gemini-2.5-flash');
  });

  it('throws an error when Gemini returns a successful response without text', async () => {
    if (globalThis.process?.env) {
      globalThis.process.env.VITE_GEMINI_API_KEY = 'test-key';
    }
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ candidates: [{ content: { parts: [{ text: '' }] } }] }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ candidates: [{ content: { parts: [{ text: '' }] } }] }),
      });

    Object.defineProperty(globalThis, 'fetch', {
      value: fetchMock,
      configurable: true,
      writable: true,
    });
    if (typeof window !== 'undefined') {
      Object.defineProperty(window, 'fetch', {
        value: fetchMock,
        configurable: true,
        writable: true,
      });
    }

    await expect(askGemini({ message: 'Tell me something useful.', assessment, result })).rejects.toThrow(
      /returned an empty response\./,
    );
  });
});
