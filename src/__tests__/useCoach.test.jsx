import { act, render, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { aiService } from '../services';
import { useCoach } from '../hooks/useCoach';

function HookTester({ assessment, result, initialMessages, onReady }) {
  const hookState = useCoach({ assessment, result, initialMessages });
  onReady(hookState);
  return null;
}

describe('useCoach hook', () => {
  const assessment = {
    transportation: { dailyDistanceKm: 10, vehicleType: 'car' },
    electricity: { monthlyKwh: 150, acHoursPerDay: 2, appliances: 5 },
    food: { dietType: 'omnivore' },
    flights: { flightsPerYear: 1 },
    lifestyle: { plasticUsage: 'medium', waterUsage: 'moderate' },
  };

  const result = {
    total: 6000,
    totalTonnes: 6,
    category: 'moderate',
    ecoScore: 55,
    highestSource: { key: 'electricity', value: 2600 },
  };

  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('does not call aiService when the input is blank or loading', async () => {
    const askSpy = vi.spyOn(aiService, 'ask').mockResolvedValue({ text: 'OK' });
    let hookState;

    render(
      <HookTester
        assessment={assessment}
        result={result}
        onReady={(value) => {
          hookState = value;
        }}
      />,
    );

    await waitFor(() => expect(hookState).toBeDefined());

    act(() => {
      hookState.setInput('   ');
    });

    act(() => {
      hookState.sendMessage();
    });

    expect(askSpy).not.toHaveBeenCalled();
  });

  it('appends assistant replies and resets loading on successful send', async () => {
    const askSpy = vi.spyOn(aiService, 'ask').mockResolvedValue({ text: 'Great question. Try biking more.' });
    let hookState;

    render(
      <HookTester
        assessment={assessment}
        result={result}
        onReady={(value) => {
          hookState = value;
        }}
      />,
    );

    await waitFor(() => expect(hookState).toBeDefined());

    act(() => {
      hookState.setInput('How can I reduce electricity use?');
    });

    act(() => {
      hookState.sendMessage();
    });

    await waitFor(() => expect(askSpy).toHaveBeenCalled());
    await waitFor(() => expect(hookState.loading).toBe(false));
    expect(hookState.error).toBe('');
    expect(hookState.chatMessages.some((message) => message.role === 'assistant' && message.text.includes('Try biking more.'))).toBe(true);
  });

  it('records an error and fallback assistant response when aiService.ask rejects', async () => {
    const askSpy = vi.spyOn(aiService, 'ask').mockRejectedValue(new Error('Network unavailable'));
    let hookState;

    render(
      <HookTester
        assessment={assessment}
        result={result}
        onReady={(value) => {
          hookState = value;
        }}
      />,
    );

    await waitFor(() => expect(hookState).toBeDefined());

    act(() => {
      hookState.setInput('Can you help me?');
    });

    act(() => {
      hookState.sendMessage();
    });

    await waitFor(() => expect(askSpy).toHaveBeenCalled());
    await waitFor(() => expect(hookState.loading).toBe(false));
    expect(hookState.error).toBe('Network unavailable');
    expect(hookState.chatMessages.some((message) => message.role === 'assistant' && message.text.includes('electricity'))).toBe(true);
  });

  it('prevents default form submission when handleSubmit is invoked', async () => {
    let hookState;
    const preventDefault = vi.fn();

    render(
      <HookTester
        assessment={assessment}
        result={result}
        onReady={(value) => {
          hookState = value;
        }}
      />,
    );

    await waitFor(() => expect(hookState).toBeDefined());

    act(() => {
      hookState.handleSubmit({ preventDefault });
    });

    expect(preventDefault).toHaveBeenCalled();
  });
});
