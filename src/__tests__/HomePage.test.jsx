import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import HomePage from '../pages/HomePage';

describe('HomePage', () => {
  const result = {
    ecoScore: 88,
    totalTonnes: 2.1,
    category: 'Low',
    highestSource: { key: 'diet', value: 1200 },
  };

  it('renders the landing hero and triggers navigation buttons', () => {
    const navigate = vi.fn();
    render(<HomePage navigate={navigate} result={result} />);

    expect(screen.getByText('AshX Carbon')).toBeInTheDocument();
    expect(screen.getByText('Start assessment')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Start assessment/i }));
    expect(navigate).toHaveBeenCalledWith('assessment');

    fireEvent.click(screen.getByRole('button', { name: /Ask AI Coach/i }));
    expect(navigate).toHaveBeenCalledWith('coach');
  });
});
