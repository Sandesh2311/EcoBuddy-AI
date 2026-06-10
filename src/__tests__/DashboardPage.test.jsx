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
    const assessmentHistory = [
      { totalTonnes: 4.8, total: 4800, category: 'Moderate', ecoScore: 60, highestSource: { key: 'transportation', value: 1200 } },
      { totalTonnes: 4.2, total: 4200, category: 'Moderate', ecoScore: 65, highestSource: { key: 'transportation', value: 1200 } },
    ];

    render(
      <DashboardPage
        result={result}
        recommendations={recommendations}
        completedChallenges={completedChallenges}
        toggleChallenge={toggleChallenge}
        assessmentHistory={assessmentHistory}
      />,
    );

    expect(screen.getByText('Your carbon intelligence hub')).toBeInTheDocument();
    expect(screen.getByText('Why this matters')).toBeInTheDocument();
    expect(screen.getByText('Your Sustainability Journey')).toBeInTheDocument();
    expect(screen.getByText('Potential reduction')).toBeInTheDocument();
    expect(screen.getByText('Top 3 Actions For You')).toBeInTheDocument();
    expect(screen.getByText('More personalized recommendations')).toBeInTheDocument();
    expect(screen.getByText('Weekly challenges')).toBeInTheDocument();

    const checkbox = screen.getByRole('checkbox', { name: /No Plastic Day/i });
    fireEvent.click(checkbox);
    expect(toggleChallenge).toHaveBeenCalledWith('no-plastic-day');
  });
});
