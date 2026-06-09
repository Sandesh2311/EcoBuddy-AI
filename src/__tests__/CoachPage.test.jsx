import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { vi } from 'vitest';

vi.mock('../services/gemini', () => ({ askGemini: vi.fn() }));
import * as gemini from '../services/gemini';
import CoachPage from '../pages/CoachPage';

const askGeminiMock = gemini.askGemini;

function CoachWrapper({ result, assessment }) {
  const [chatMessages, setChatMessages] = useState([
    { id: 'welcome', role: 'assistant', text: 'Hello from EcoBuddy.' },
  ]);

  return (
    <CoachPage
      assessment={assessment}
      result={result}
      chatMessages={chatMessages}
      setChatMessages={setChatMessages}
    />
  );
}

const originalScrollTo = HTMLElement.prototype.scrollTo;

describe('CoachPage', () => {
  const assessment = {
    transportation: { dailyDistanceKm: 10, vehicleType: 'bus' },
    electricity: { monthlyKwh: 180, acHoursPerDay: 3, appliances: 8 },
    food: { dietType: 'vegetarian' },
    flights: { flightsPerYear: 1 },
    lifestyle: { plasticUsage: 'medium', waterUsage: 'mindful' },
  };

  const result = {
    category: 'Moderate',
    totalTonnes: 3.4,
    ecoScore: 80,
    highestSource: { key: 'transportation', value: 1500 },
  };

  beforeEach(() => {
    HTMLElement.prototype.scrollTo = vi.fn();
    vi.spyOn(global.crypto, 'randomUUID').mockReturnValue('test-id');
  });

  afterEach(() => {
    HTMLElement.prototype.scrollTo = originalScrollTo;
    vi.restoreAllMocks();
    askGeminiMock.mockReset();
  });

  it('renders the AI coach and sends a message successfully', async () => {
    askGeminiMock.mockResolvedValueOnce({ text: 'Try walking more.' });

    render(<CoachWrapper assessment={assessment} result={result} />);

    fireEvent.change(screen.getByPlaceholderText(/Ask about travel, diet, energy/i), {
      target: { value: 'What should I change?' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send/i }));

    await waitFor(() => expect(screen.getByText('Try walking more.')).toBeInTheDocument());
    expect(askGeminiMock).toHaveBeenCalledWith({ message: 'What should I change?', assessment, result });
  });

  it('shows an error state when Gemini fails', async () => {
    askGeminiMock.mockRejectedValueOnce(new Error('Gemini unreachable'));

    render(<CoachWrapper assessment={assessment} result={result} />);
    fireEvent.click(screen.getByRole('button', { name: /How can I reduce my footprint\?/i }));

    await waitFor(() => expect(screen.getByText(/Gemini unreachable/i)).toBeInTheDocument());
    expect(screen.getByText(/focus on transportation/i)).toBeInTheDocument();
  });
});
