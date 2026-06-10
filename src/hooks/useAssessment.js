/**
 * @typedef {Object} AssessmentSection
 * @property {number} dailyDistanceKm
 * @property {string} vehicleType
 * @property {number} monthlyKwh
 * @property {number} acHoursPerDay
 * @property {number} appliances
 * @property {string} dietType
 * @property {number} flightsPerYear
 * @property {string} plasticUsage
 * @property {string} waterUsage
 */

import { useMemo, useState } from 'react';
import { calculateFootprint } from '../utils/carbonCalculator';
import { DEFAULT_ASSESSMENT } from '../constants/emissionFactors';
import { sanitizeAssessmentValue } from '../utils/inputValidation';

function getInitialAssessment(initialAssessment) {
  if (!initialAssessment || typeof initialAssessment !== 'object') {
    return DEFAULT_ASSESSMENT;
  }

  return {
    transportation: {
      ...DEFAULT_ASSESSMENT.transportation,
      ...initialAssessment.transportation,
    },
    electricity: {
      ...DEFAULT_ASSESSMENT.electricity,
      ...initialAssessment.electricity,
    },
    food: {
      ...DEFAULT_ASSESSMENT.food,
      ...initialAssessment.food,
    },
    flights: {
      ...DEFAULT_ASSESSMENT.flights,
      ...initialAssessment.flights,
    },
    lifestyle: {
      ...DEFAULT_ASSESSMENT.lifestyle,
      ...initialAssessment.lifestyle,
    },
  };
}

/**
 * Manage the assessment object and footprint result.
 * @param {typeof defaultAssessment} [initialAssessment]
 */
export function useAssessment(initialAssessment) {
  const [assessment, setAssessment] = useState(getInitialAssessment(initialAssessment));

  const result = useMemo(() => calculateFootprint(assessment), [assessment]);

  function updateAssessment(section, field, value) {
    setAssessment((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: sanitizeAssessmentValue(section, field, value, current[section]?.[field]),
      },
    }));
  }

  function resetAssessment() {
    setAssessment(DEFAULT_ASSESSMENT);
  }

  return {
    assessment,
    result,
    updateAssessment,
    resetAssessment,
  };
}
