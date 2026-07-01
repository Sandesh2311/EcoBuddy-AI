import { act, render, waitFor } from '@testing-library/react';
import { useAshXCarbon } from '../hooks/useAshXCarbon';

function HookTester({ onReady }) {
  const hookState = useAshXCarbon();
  onReady(hookState);
  return null;
}

describe('useAshXCarbon hook', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('loads saved state from localStorage and persists updates', async () => {
    const saved = {
      assessment: {
        transportation: { dailyDistanceKm: 5, vehicleType: 'car' },
        electricity: { monthlyKwh: 100, acHoursPerDay: 1, appliances: 4 },
        food: { dietType: 'vegan' },
        flights: { flightsPerYear: 0 },
        lifestyle: { plasticUsage: 'low', waterUsage: 'conservative' },
      },
      completedChallenges: { challenge1: true },
      chatMessages: [{ id: 'welcome', role: 'assistant', text: 'Hello' }],
    };

    localStorage.setItem('ashx-carbon-state-v1', JSON.stringify(saved));

    let hookState;
    render(<HookTester onReady={(value) => { hookState = value; }} />);

    await waitFor(() => expect(hookState.assessment.transportation.dailyDistanceKm).toBe(5));

    act(() => {
      hookState.updateAssessment('transportation', 'dailyDistanceKm', 10);
    });

    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem('ashx-carbon-state-v1'));
      expect(stored.assessment.transportation.dailyDistanceKm).toBe(10);
    });
  });

  it('toggles challenge state and saves updates', async () => {
    let hookState;
    render(<HookTester onReady={(value) => { hookState = value; }} />);

    await waitFor(() => expect(hookState).toBeDefined());

    act(() => {
      hookState.toggleChallenge('recycle');
    });

    await waitFor(() => {
      const stored = JSON.parse(localStorage.getItem('ashx-carbon-state-v1'));
      expect(stored.completedChallenges.recycle).toBe(true);
    });
  });

  it('resets assessment to the default values', async () => {
    let hookState;
    render(<HookTester onReady={(value) => { hookState = value; }} />);

    await waitFor(() => expect(hookState).toBeDefined());

    act(() => {
      hookState.resetAssessment();
    });

    await waitFor(() => {
      expect(hookState.assessment.transportation.dailyDistanceKm).toBe(12);
    });
  });

  it('continues with defaults when localStorage throws during load', async () => {
    const getItemSpy = vi.spyOn(globalThis.Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Storage failure');
    });

    let hookState;
    render(<HookTester onReady={(value) => { hookState = value; }} />);

    await waitFor(() => expect(hookState).toBeDefined());
    expect(hookState.assessment.transportation.dailyDistanceKm).toBe(12);

    getItemSpy.mockRestore();
  });
});
