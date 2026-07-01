import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import * as useAshXCarbonModule from '../hooks/useAshXCarbon';
import App from '../App';

const stubAshXCarbon = {
  assessment: {
    transportation: { dailyDistanceKm: 12, vehicleType: 'bus' },
    electricity: { monthlyKwh: 180, acHoursPerDay: 3, appliances: 8 },
    food: { dietType: 'vegetarian' },
    flights: { flightsPerYear: 1 },
    lifestyle: { plasticUsage: 'medium', waterUsage: 'mindful' },
  },
  updateAssessment: vi.fn(),
  resetAssessment: vi.fn(),
  result: {
    ecoScore: 80,
    total: 3400,
    totalTonnes: 3.4,
    category: 'Moderate',
    highestSource: { key: 'transportation', value: 2000 },
    breakdown: {
      transportation: 2000,
      electricity: 800,
      diet: 300,
      flights: 200,
      lifestyle: 100,
    },
  },
  recommendations: [],
  completedChallenges: {},
  toggleChallenge: vi.fn(),
  chatMessages: [],
  setChatMessages: vi.fn(),
};

describe('App navigation', () => {
  beforeEach(() => {
    vi.spyOn(useAshXCarbonModule, 'useAshXCarbon').mockReturnValue(stubAshXCarbon);
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('renders the home page by default and switches pages on navigation', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /AshX Carbon/i })).toBeInTheDocument();
    expect(screen.getByText(/AI-powered carbon footprint awareness/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Dashboard/i }));
    expect(screen.getByText('Your carbon intelligence hub')).toBeInTheDocument();
    expect(window.scrollTo).toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: /Assessment/i }));
    expect(screen.getByText('Map your lifestyle footprint')).toBeInTheDocument();
  });

  it('opens the mobile menu and navigates through menu items', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Toggle navigation menu/i }));
    const assessmentButtons = screen.getAllByRole('button', { name: /Assessment/i });
    expect(assessmentButtons.length).toBeGreaterThan(1);

    fireEvent.click(assessmentButtons[1]);
    expect(screen.getByText('Map your lifestyle footprint')).toBeInTheDocument();
  });
});
