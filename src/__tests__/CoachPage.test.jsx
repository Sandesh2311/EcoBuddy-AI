import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { vi } from 'vitest';
import CoachPage from '../pages/CoachPage';

function CoachWrapper({ result, onSend }) {
  const chatMessages = [
    { id: 'welcome', role: 'assistant', text: 'Hello from AshX Carbon.' },
  ];
  const [input, setInput] = useState('');

  return (
    <CoachPage
      result={result}
      chatMessages={chatMessages}
      listRef={{ current: null }}
      loading={false}
      error=""
      input={input}
      setInput={setInput}
      sendMessage={onSend}
      handleSubmit={(event) => {
        event.preventDefault();
        onSend();
      }}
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
  });

  afterEach(() => {
    HTMLElement.prototype.scrollTo = originalScrollTo;
    vi.restoreAllMocks();
  });

  it('renders the AI coach and calls sendMessage when the form submits', () => {
    const sendMessage = vi.fn();

    render(<CoachWrapper assessment={assessment} result={result} onSend={sendMessage} />);

    fireEvent.change(screen.getByPlaceholderText(/Ask about travel, diet, energy/i), {
      target: { value: 'What should I change?' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send/i }));

    expect(sendMessage).toHaveBeenCalled();
  });

  it('passes prompt button text into sendMessage', () => {
    const sendMessage = vi.fn();

    render(<CoachWrapper assessment={assessment} result={result} onSend={sendMessage} />);

    fireEvent.click(screen.getByRole('button', { name: /How can I reduce my footprint\?/i }));

    expect(sendMessage).toHaveBeenCalledWith('How can I reduce my footprint?');
  });
});
