/**
 * @typedef {Object} AssessmentInput
 * @property {Object} transportation
 * @property {number} transportation.dailyDistanceKm
 * @property {string} transportation.vehicleType
 * @property {Object} electricity
 * @property {number} electricity.monthlyKwh
 * @property {number} electricity.acHoursPerDay
 * @property {number} electricity.appliances
 * @property {Object} food
 * @property {string} food.dietType
 * @property {Object} flights
 * @property {number} flights.flightsPerYear
 * @property {Object} lifestyle
 * @property {string} lifestyle.plasticUsage
 * @property {string} lifestyle.waterUsage
 */

/**
 * @typedef {Object} FootprintResult
 * @property {number} total
 * @property {number} totalTonnes
 * @property {'Low'|'Moderate'|'High'} category
 * @property {number} ecoScore
 * @property {Object} breakdown
 * @property {{key:string,value:number}} highestSource
 */

import {
  DEFAULT_ASSESSMENT,
  DIET_ANNUAL_KG,
  FLIGHT_EMISSION_FACTOR_KG,
  FOOTPRINT_CATEGORY_THRESHOLDS,
  GRID_EMISSION_FACTOR_KG_PER_KWH,
  PLASTIC_ANNUAL_KG,
  TRANSPORT_FACTORS_KG_PER_KM,
  WATER_ANNUAL_KG,
  WORK_DAYS_PER_YEAR,
  AC_EMISSION_FACTOR_KG_PER_HOUR,
  STANDBY_EMISSION_PER_APPLIANCE_MONTH,
  ECO_SCORE_BASELINE_KG,
} from '../constants/emissionFactors';

export const vehicleOptions = [
  { value: 'walking', label: 'Walking' },
  { value: 'bicycle', label: 'Bicycle' },
  { value: 'bike', label: 'Bike' },
  { value: 'car', label: 'Car' },
  { value: 'bus', label: 'Bus' },
  { value: 'metro', label: 'Metro' },
];

export const dietOptions = [
  { value: 'vegan', label: 'Vegan' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'mixed', label: 'Mixed' },
  { value: 'heavyMeat', label: 'Heavy meat consumption' },
];

export const plasticOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export const waterOptions = [
  { value: 'conservative', label: 'Conservative' },
  { value: 'mindful', label: 'Mindful' },
  { value: 'excessive', label: 'Excessive' },
];

function roundValue(value) {
  return Math.round(value * 10) / 10;
}

function parseNumericValue(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

/**
 * Estimate annual transportation emissions based on daily travel habits.
 * @param {{dailyDistanceKm:number,vehicleType:string}} transportation
 * @returns {number}
 */
export function calculateTransportation(transportation) {
  const distance = parseNumericValue(transportation.dailyDistanceKm);
  const factor = TRANSPORT_FACTORS_KG_PER_KM[transportation.vehicleType] ?? 0;
  return roundValue(distance * factor * WORK_DAYS_PER_YEAR);
}

/**
 * Estimate annual household emissions from electricity and cooling use.
 * @param {{monthlyKwh:number,acHoursPerDay:number,appliances:number}} electricity
 * @returns {number}
 */
export function calculateElectricity(electricity) {
  const monthlyKwh = parseNumericValue(electricity.monthlyKwh);
  const acHours = parseNumericValue(electricity.acHoursPerDay);
  const appliances = parseNumericValue(electricity.appliances);

  const gridEmissions = monthlyKwh * 12 * GRID_EMISSION_FACTOR_KG_PER_KWH;
  const acEmissions = acHours * 365 * AC_EMISSION_FACTOR_KG_PER_HOUR;
  const applianceEmissions = appliances * STANDBY_EMISSION_PER_APPLIANCE_MONTH;

  return roundValue(gridEmissions + acEmissions + applianceEmissions);
}

/**
 * Return annual food emissions for the chosen dietary pattern.
 * @param {{dietType:string}} food
 * @returns {number}
 */
export function calculateDiet(food) {
  return DIET_ANNUAL_KG[food.dietType] ?? DIET_ANNUAL_KG.mixed;
}

/**
 * Estimate annual emissions for flight travel.
 * @param {{flightsPerYear:number}} flights
 * @returns {number}
 */
export function calculateFlights(flights) {
  const count = parseNumericValue(flights.flightsPerYear);
  return roundValue(count * FLIGHT_EMISSION_FACTOR_KG);
}

/**
 * Estimate lifestyle emissions from plastic and water habits.
 * @param {{plasticUsage:string,waterUsage:string}} lifestyle
 * @returns {number}
 */
export function calculateLifestyle(lifestyle) {
  const plastic = PLASTIC_ANNUAL_KG[lifestyle.plasticUsage] ?? PLASTIC_ANNUAL_KG.medium;
  const water = WATER_ANNUAL_KG[lifestyle.waterUsage] ?? WATER_ANNUAL_KG.mindful;
  return roundValue(plastic + water);
}

/**
 * Categorize an annual footprint into a simple guidance tier.
 * @param {number} totalKg
 * @returns {'Low'|'Moderate'|'High'}
 */
export function getFootprintCategory(totalKg) {
  if (totalKg < FOOTPRINT_CATEGORY_THRESHOLDS.low) {
    return 'Low';
  }

  if (totalKg < FOOTPRINT_CATEGORY_THRESHOLDS.moderate) {
    return 'Moderate';
  }

  return 'High';
}

/**
 * Convert a total annual emission estimate into a 0-100 carbon intelligence score.
 * @param {number} totalKg
 * @returns {number}
 */
export function calculateEcoScore(totalKg) {
  const score = 100 - (totalKg / ECO_SCORE_BASELINE_KG) * 100;
  return Math.max(0, Math.min(100, Math.round(score)));
}

function getHighestSource(breakdown) {
  return Object.entries(breakdown).reduce(
    (best, [key, value]) => (value > best.value ? { key, value } : best),
    { key: '', value: 0 },
  );
}

/**
 * Produce the complete footprint profile and highest contributor for the assessment.
 * @param {{transportation:object,electricity:object,food:object,flights:object,lifestyle:object}} assessment
 * @returns {{total:number,totalTonnes:number,category:string,ecoScore:number,breakdown:object,highestSource:{key:string,value:number}}}
 */
export function calculateFootprint(assessment) {
  const breakdown = {
    transportation: calculateTransportation(assessment.transportation),
    electricity: calculateElectricity(assessment.electricity),
    diet: calculateDiet(assessment.food),
    flights: calculateFlights(assessment.flights),
    lifestyle: calculateLifestyle(assessment.lifestyle),
  };

  const total = roundValue(Object.values(breakdown).reduce((sum, value) => sum + value, 0));
  const ecoScore = calculateEcoScore(total);
  const highestSource = getHighestSource(breakdown);

  return {
    total,
    totalTonnes: roundValue(total / 1000),
    category: getFootprintCategory(total),
    ecoScore,
    breakdown,
    highestSource,
  };
}

export function formatKg(value) {
  return `${Number(value).toLocaleString(undefined, { maximumFractionDigits: 1 })} kg CO2e`;
}

export const defaultAssessment = DEFAULT_ASSESSMENT;
