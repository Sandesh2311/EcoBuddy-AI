/**
 * @typedef {import('../utils/recommendations').RecommendationItem} RecommendationItem
 * @typedef {import('../utils/recommendations').WeeklyGoal} WeeklyGoal
 */

import { useMemo } from 'react';
import {
  buildRecommendations,
  buildTopActions,
  estimateWeeklyGoal,
  getReductionPotential,
  getScoreInsight,
} from '../utils/recommendations';

/**
 * Provide recommendation state derived from the current footprint result.
 * @param {object} result
 */
export function useRecommendations(result) {
  const recommendations = useMemo(() => buildRecommendations(result), [result]);
  const topActions = useMemo(() => buildTopActions(result), [result]);
  const scoreInsight = useMemo(() => getScoreInsight(result), [result]);
  const weeklyGoal = useMemo(() => estimateWeeklyGoal(result), [result]);
  const reductionPotential = useMemo(() => getReductionPotential(result), [result]);

  return {
    recommendations,
    topActions,
    scoreInsight,
    weeklyGoal,
    reductionPotential,
  };
}
