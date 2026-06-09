export const defaultAssessment = {
  transportation: {
    dailyDistanceKm: 12,
    vehicleType: 'bus',
  },
  electricity: {
    monthlyKwh: 180,
    acHoursPerDay: 3,
    appliances: 8,
  },
  food: {
    dietType: 'vegetarian',
  },
  flights: {
    flightsPerYear: 1,
  },
  lifestyle: {
    plasticUsage: 'medium',
    waterUsage: 'mindful',
  },
};

const transportFactorsKgPerKm = {
  walking: 0,
  bicycle: 0,
  bike: 0.075,
  car: 0.192,
  bus: 0.089,
  metro: 0.041,
};

const dietAnnualKg = {
  vegan: 900,
  vegetarian: 1200,
  mixed: 1900,
  heavyMeat: 2800,
};

const plasticAnnualKg = {
  low: 60,
  medium: 140,
  high: 260,
};

const waterAnnualKg = {
  conservative: 30,
  mindful: 70,
  excessive: 150,
};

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

const round = (value) => Math.round(value * 10) / 10;

/**
 * Round and format emission values consistently.
 * @param {number} value
 * @returns {number}
 */

export function calculateTransportation(transportation) {
  const distance = Number(transportation.dailyDistanceKm) || 0;
  const factor = transportFactorsKgPerKm[transportation.vehicleType] ?? 0;
  return round(distance * factor * 260);
}

/**
 * Estimate annual electricity and cooling emissions from household usage.
 * @param {{monthlyKwh:number, acHoursPerDay:number, appliances:number}} electricity
 * @returns {number}
 */
export function calculateElectricity(electricity) {
  const monthlyKwh = Number(electricity.monthlyKwh) || 0;
  const acHours = Number(electricity.acHoursPerDay) || 0;
  const appliances = Number(electricity.appliances) || 0;
  const gridEmissions = monthlyKwh * 12 * 0.71;
  const acLoad = acHours * 365 * 0.85;
  const standbyLoad = appliances * 12;
  return round(gridEmissions + acLoad + standbyLoad);
}

/**
 * Return an annual food emission estimate based on diet type.
 * @param {{dietType:string}} food
 * @returns {number}
 */
export function calculateDiet(food) {
  return dietAnnualKg[food.dietType] ?? dietAnnualKg.mixed;
}

/**
 * Return flight emissions based on annual flight count.
 * @param {{flightsPerYear:number}} flights
 * @returns {number}
 */
export function calculateFlights(flights) {
  const count = Number(flights.flightsPerYear) || 0;
  return round(count * 250);
}

/**
 * Return lifestyle emissions from plastic use and water habits.
 * @param {{plasticUsage:string, waterUsage:string}} lifestyle
 * @returns {number}
 */
export function calculateLifestyle(lifestyle) {
  const plastic = plasticAnnualKg[lifestyle.plasticUsage] ?? plasticAnnualKg.medium;
  const water = waterAnnualKg[lifestyle.waterUsage] ?? waterAnnualKg.mindful;
  return round(plastic + water);
}

/**
 * Return the footprint category for a total annual emission estimate.
 * @param {number} totalKg
 * @returns {'Low'|'Moderate'|'High'}
 */
export function getFootprintCategory(totalKg) {
  if (totalKg < 2500) return 'Low';
  if (totalKg < 5500) return 'Moderate';
  return 'High';
}

/**
 * Calculate a normalized eco score from 0 to 100.
 * @param {number} totalKg
 * @returns {number}
 */
export function calculateEcoScore(totalKg) {
  const score = 100 - (totalKg / 7500) * 100;
  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * Calculate the full footprint report for the current assessment.
 * @param {{transportation: object, electricity: object, food: object, flights: object, lifestyle: object}} assessment
 * @returns {{total:number, totalTonnes:number, category:string, ecoScore:number, breakdown:object, highestSource:{key:string,value:number}}}
 */
export function calculateFootprint(assessment) {
  const breakdown = {
    transportation: calculateTransportation(assessment.transportation),
    electricity: calculateElectricity(assessment.electricity),
    diet: calculateDiet(assessment.food),
    flights: calculateFlights(assessment.flights),
    lifestyle: calculateLifestyle(assessment.lifestyle),
  };

  const total = round(Object.values(breakdown).reduce((sum, value) => sum + value, 0));
  const ecoScore = calculateEcoScore(total);
  const highestSource = Object.entries(breakdown).sort((a, b) => b[1] - a[1])[0];

  return {
    total,
    totalTonnes: round(total / 1000),
    category: getFootprintCategory(total),
    ecoScore,
    breakdown,
    highestSource: {
      key: highestSource[0],
      value: highestSource[1],
    },
  };
}

/**
 * Format a numeric value as kilograms of CO2 equivalent.
 * @param {number|string} value
 * @returns {string}
 */
export function formatKg(value) {
  return `${Number(value).toLocaleString(undefined, { maximumFractionDigits: 1 })} kg CO2e`;
}
