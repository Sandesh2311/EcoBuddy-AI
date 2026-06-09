import { render, screen } from '@testing-library/react';
import { EmissionsBar, EmissionsPie } from '../components/Charts';

describe('Charts', () => {
  const data = [
    { key: 'transportation', name: 'Transportation', value: 1200 },
    { key: 'electricity', name: 'Electricity', value: 800 },
  ];

  it('renders the pie chart container', () => {
    render(<EmissionsPie data={data} />);
    expect(screen.getByLabelText(/Emission breakdown pie chart/i)).toBeInTheDocument();
  });

  it('renders the bar chart container', () => {
    render(<EmissionsBar data={data} />);
    expect(screen.getByLabelText(/Emission breakdown bar chart/i)).toBeInTheDocument();
  });
});
