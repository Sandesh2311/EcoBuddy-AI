const labels = {
  transportation: 'Transport',
  electricity: 'Electricity',
  diet: 'Food',
  flights: 'Flights',
  lifestyle: 'Lifestyle',
};

export function makeChartData(breakdown) {
  return Object.entries(breakdown).map(([key, value]) => ({
    key,
    name: labels[key],
    value,
  }));
}
