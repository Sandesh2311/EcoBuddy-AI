import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import AssessmentPage from '../pages/AssessmentPage';

describe('AssessmentPage', () => {
  const assessment = {
    transportation: { dailyDistanceKm: 12, vehicleType: 'bus' },
    electricity: { monthlyKwh: 180, acHoursPerDay: 3, appliances: 8 },
    food: { dietType: 'vegetarian' },
    flights: { flightsPerYear: 1 },
    lifestyle: { plasticUsage: 'medium', waterUsage: 'mindful' },
  };

  const result = {
    ecoScore: 80,
    totalTonnes: 3.4,
    category: 'Moderate',
  };

  it('renders assessment controls and responds to interactions', () => {
    const updateAssessment = vi.fn();
    const resetAssessment = vi.fn();
    const navigate = vi.fn();

    render(
      <AssessmentPage
        assessment={assessment}
        updateAssessment={updateAssessment}
        resetAssessment={resetAssessment}
        result={result}
        navigate={navigate}
      />,
    );

    fireEvent.change(screen.getByLabelText(/Daily travel distance/i), { target: { value: '20' } });
    expect(updateAssessment).toHaveBeenCalledWith('transportation', 'dailyDistanceKm', 20);

    fireEvent.click(screen.getByRole('button', { name: /Reset/i }));
    expect(resetAssessment).toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /View dashboard/i }));
    expect(navigate).toHaveBeenCalledWith('dashboard');
  });
});
