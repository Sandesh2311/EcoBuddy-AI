import { describe, expect, it } from 'vitest';
import {
  calculateTransportation,
  calculateElectricity,
  calculateDiet,
  calculateFlights,
  calculateLifestyle,
  getFootprintCategory,
  calculateEcoScore,
  calculateFootprint,
  formatKg,
} from '../utils/carbonCalculator';

describe('carbon calculator utilities', () => {
  it('calculates transportation emissions with bus travel', () => {
    expect(calculateTransportation({ dailyDistanceKm: 10, vehicleType: 'bus' })).toBe(231.4);
  });

  it('calculates annual electricity emissions with AC and appliances', () => {
    expect(
      calculateElectricity({ monthlyKwh: 200, acHoursPerDay: 4, appliances: 10 }),
    ).toBe(3065);
  });

  it('calculates diet emissions for vegan and mixed patterns', () => {
    expect(calculateDiet({ dietType: 'vegan' })).toBe(900);
    expect(calculateDiet({ dietType: 'mixed' })).toBe(1900);
  });

  it('calculates flight emissions from annual flight count', () => {
    expect(calculateFlights({ flightsPerYear: 2 })).toBe(500);
  });

  it('calculates lifestyle emissions from plastic and water usage', () => {
    expect(calculateLifestyle({ plasticUsage: 'low', waterUsage: 'conservative' })).toBe(90);
  });

  it('categorizes footprint totals correctly', () => {
    expect(getFootprintCategory(2400)).toBe('Low');
    expect(getFootprintCategory(3000)).toBe('Moderate');
    expect(getFootprintCategory(6000)).toBe('High');
  });

  it('calculates carbon intelligence score within bounds and clamps values', () => {
    expect(calculateEcoScore(3750)).toBe(50);
    expect(calculateEcoScore(0)).toBe(100);
    expect(calculateEcoScore(20000)).toBe(0);
  });

  it('builds a full footprint report and identifies the highest source', () => {
    const assessment = {
      transportation: { dailyDistanceKm: 20, vehicleType: 'car' },
      electricity: { monthlyKwh: 150, acHoursPerDay: 2, appliances: 6 },
      food: { dietType: 'mixed' },
      flights: { flightsPerYear: 1 },
      lifestyle: { plasticUsage: 'medium', waterUsage: 'mindful' },
    };
    const result = calculateFootprint(assessment);

    expect(result.total).toBeGreaterThan(0);
    expect(result.category).toMatch(/Low|Moderate|High/);
    expect(result.highestSource).toHaveProperty('key');
    expect(result).toHaveProperty('ecoScore');
  });

  it('formats kilogram values for display', () => {
    expect(formatKg(1234.56)).toContain('kg CO2e');
  });
});
