export const WORK_DAYS_PER_YEAR = 260;
export const MONTHS_PER_YEAR = 12;
export const DAYS_PER_YEAR = 365;

export const GRID_EMISSION_FACTOR_KG_PER_KWH = 0.71;
export const AC_EMISSION_FACTOR_KG_PER_HOUR = 0.85;
export const STANDBY_EMISSION_PER_APPLIANCE_MONTH = 12;
export const FLIGHT_EMISSION_FACTOR_KG = 250;
export const ECO_SCORE_BASELINE_KG = 7500;

export const FOOTPRINT_CATEGORY_THRESHOLDS = {
  low: 2500,
  moderate: 5500,
};

export const TRANSPORT_FACTORS_KG_PER_KM = {
  walking: 0,
  bicycle: 0,
  bike: 0.075,
  car: 0.192,
  bus: 0.089,
  metro: 0.041,
};

export const DIET_ANNUAL_KG = {
  vegan: 900,
  vegetarian: 1200,
  mixed: 1900,
  heavyMeat: 2800,
};

export const PLASTIC_ANNUAL_KG = {
  low: 60,
  medium: 140,
  high: 260,
};

export const WATER_ANNUAL_KG = {
  conservative: 30,
  mindful: 70,
  excessive: 150,
};

export const DEFAULT_ASSESSMENT = {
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
