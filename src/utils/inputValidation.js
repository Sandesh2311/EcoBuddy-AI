import {
  defaultAssessment,
  dietOptions,
  plasticOptions,
  vehicleOptions,
  waterOptions,
} from './carbonCalculator';

const MAX_PROMPT_LENGTH = 1000;
const MAX_ASSESSMENT_VALUES = {
  dailyDistanceKm: { min: 0, max: 1000 },
  monthlyKwh: { min: 0, max: 10000 },
  acHoursPerDay: { min: 0, max: 24 },
  appliances: { min: 0, max: 100 },
  flightsPerYear: { min: 0, max: 200 },
};

const validVehicleTypes = vehicleOptions.map((item) => item.value);
const validDietTypes = dietOptions.map((item) => item.value);
const validPlasticLevels = plasticOptions.map((item) => item.value);
const validWaterLevels = waterOptions.map((item) => item.value);

function sanitizeString(value) {
  if (typeof value !== 'string') {
    return '';
  }

  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/[^\u0020-\u007E\u00A0-\uFFFF]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getOptionValue(value, validOptions, fallback) {
  const sanitized = sanitizeString(value);
  return validOptions.includes(sanitized) ? sanitized : fallback;
}

export function sanitizeUserPrompt(value) {
  const sanitized = sanitizeString(value);
  if (!sanitized) {
    return null;
  }
  return sanitized.slice(0, MAX_PROMPT_LENGTH);
}

export function sanitizeAssessmentValue(section, field, value, currentValue) {
  if (field in MAX_ASSESSMENT_VALUES) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      return currentValue;
    }
    const { min, max } = MAX_ASSESSMENT_VALUES[field];
    return clampNumber(parsed, min, max);
  }

  switch (`${section}.${field}`) {
    case 'transportation.vehicleType':
      return getOptionValue(value, validVehicleTypes, currentValue);
    case 'food.dietType':
      return getOptionValue(value, validDietTypes, currentValue);
    case 'lifestyle.plasticUsage':
      return getOptionValue(value, validPlasticLevels, currentValue);
    case 'lifestyle.waterUsage':
      return getOptionValue(value, validWaterLevels, currentValue);
    default:
      return currentValue;
  }
}

export function sanitizeAssessmentState(source) {
  if (!source || typeof source !== 'object') {
    return defaultAssessment;
  }

  return {
    transportation: {
      dailyDistanceKm: sanitizeAssessmentValue(
        'transportation',
        'dailyDistanceKm',
        source.transportation?.dailyDistanceKm,
        defaultAssessment.transportation.dailyDistanceKm,
      ),
      vehicleType: sanitizeAssessmentValue(
        'transportation',
        'vehicleType',
        source.transportation?.vehicleType,
        defaultAssessment.transportation.vehicleType,
      ),
    },
    electricity: {
      monthlyKwh: sanitizeAssessmentValue(
        'electricity',
        'monthlyKwh',
        source.electricity?.monthlyKwh,
        defaultAssessment.electricity.monthlyKwh,
      ),
      acHoursPerDay: sanitizeAssessmentValue(
        'electricity',
        'acHoursPerDay',
        source.electricity?.acHoursPerDay,
        defaultAssessment.electricity.acHoursPerDay,
      ),
      appliances: sanitizeAssessmentValue(
        'electricity',
        'appliances',
        source.electricity?.appliances,
        defaultAssessment.electricity.appliances,
      ),
    },
    food: {
      dietType: sanitizeAssessmentValue(
        'food',
        'dietType',
        source.food?.dietType,
        defaultAssessment.food.dietType,
      ),
    },
    flights: {
      flightsPerYear: sanitizeAssessmentValue(
        'flights',
        'flightsPerYear',
        source.flights?.flightsPerYear,
        defaultAssessment.flights.flightsPerYear,
      ),
    },
    lifestyle: {
      plasticUsage: sanitizeAssessmentValue(
        'lifestyle',
        'plasticUsage',
        source.lifestyle?.plasticUsage,
        defaultAssessment.lifestyle.plasticUsage,
      ),
      waterUsage: sanitizeAssessmentValue(
        'lifestyle',
        'waterUsage',
        source.lifestyle?.waterUsage,
        defaultAssessment.lifestyle.waterUsage,
      ),
    },
  };
}

export function sanitizeSavedState(saved) {
  if (!saved || typeof saved !== 'object') {
    return {
      assessment: defaultAssessment,
      completedChallenges: {},
      chatMessages: [],
      assessmentHistory: [],
    };
  }

  const messages = Array.isArray(saved.chatMessages)
    ? saved.chatMessages
        .filter((message) =>
          message && typeof message.id === 'string' && (message.role === 'assistant' || message.role === 'user'),
        )
        .map((message) => ({
          id: message.id,
          role: message.role,
          text: sanitizeUserPrompt(message.text) ?? '',
        }))
    : [];

  const completedChallenges = saved.completedChallenges && typeof saved.completedChallenges === 'object'
    ? Object.fromEntries(
        Object.entries(saved.completedChallenges).map(([key, value]) => [key, Boolean(value)]),
      )
    : {};

  const assessmentHistory = Array.isArray(saved.assessmentHistory)
    ? saved.assessmentHistory
        .filter(
          (entry) =>
            entry &&
            typeof entry.recordedAt === 'string' &&
            typeof entry.total === 'number' &&
            typeof entry.totalTonnes === 'number' &&
            typeof entry.category === 'string' &&
            typeof entry.ecoScore === 'number' &&
            entry.highestSource &&
            typeof entry.highestSource.key === 'string' &&
            typeof entry.highestSource.value === 'number',
        )
        .map((entry) => ({
          ...entry,
          recordedAt: entry.recordedAt,
          assessment: sanitizeAssessmentState(entry.assessment),
          category: sanitizeString(entry.category),
          highestSource: {
            key: sanitizeString(entry.highestSource.key),
            value: entry.highestSource.value,
          },
        }))
    : [];

  return {
    assessment: sanitizeAssessmentState(saved.assessment),
    completedChallenges,
    chatMessages: messages,
    assessmentHistory,
  };
}
