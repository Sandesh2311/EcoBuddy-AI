import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import DashboardPage from '../pages/DashboardPage';

describe('DashboardPage', () => {
  const result = {
    totalTonnes: 4.2,
    ecoScore: 65,
    category: 'Moderate',
    highestSource: { key: 'transportation', value: 1200 },
    total: 4200,
    breakdown: {
      transportation: 1200,
      electricity: 700,
      diet: 1900,
      flights: 250,
      lifestyle: 150,
    },
  };

  const recommendations = [
    { title: 'Transportation priority', text: 'Use public transit', focus: 'transportation' },
    { title: 'Electricity', text: 'Switch off lights', focus: 'electricity' },
  ];

  const completedChallenges = { 'no-plastic-day': false, 'public-transport-week': true };

  it('renders dashboard summary and challenge interactions', () => {
    const toggleChallenge = vi.fn();

    render(
      <DashboardPage
        result={result}
        recommendations={recommendations}
        completedChallenges={completedChallenges}
        toggleChallenge={toggleChallenge}
      />,
    );

    expect(screen.getByText('Your carbon intelligence hub')).toBeInTheDocument();
    expect(screen.getByText('Why this matters')).toBeInTheDocument();
    expect(screen.getByText('Top 3 Actions For You')).toBeInTheDocument();
    expect(screen.getByText('More personalized recommendations')).toBeInTheDocument();
    expect(screen.getByText('Weekly challenges')).toBeInTheDocument();

    const checkbox = screen.getByRole('checkbox', { name: /No Plastic Day/i });
    fireEvent.click(checkbox);
    expect(toggleChallenge).toHaveBeenCalledWith('no-plastic-day');
  });
});
