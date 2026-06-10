import {
  RECOMMENDATION_MAP,
  SOURCE_LABELS,
  WEEKLY_GOAL_RATIO,
  MIN_WEEKLY_GOAL_KG,
  REDUCTION_POTENTIAL_RATIO,
  SCORE_THRESHOLD_EXCELLENT,
  SCORE_THRESHOLD_SOLID,
} from '../constants/recommendationRules';

/**
 * @typedef {Object} RecommendationItem
 * @property {string} title
 * @property {string} text
 * @property {string} focus
 * @property {string} [key]
 */

/**
 * @typedef {Object} WeeklyGoal
 * @property {number} weeklyKg
 * @property {string} description
 */

/**
 * Build a prioritized recommendation list based on the current highest emission source.
 * @param {{highestSource:{key:string,value:number}}} result
 * @returns {Array<{title:string,text:string,focus:string}>}
 */
export function buildRecommendations(result) {
  const primary = result.highestSource.key;
  const ordered = RECOMMENDATION_MAP[primary].map((text) => ({
    title: `${SOURCE_LABELS[primary]} priority`,
    text: `Based on your current assessment, ${text.toLowerCase()}`,
    focus: primary,
  }));

  Object.keys(RECOMMENDATION_MAP)
    .filter((key) => key !== primary)
    .forEach((key) => {
      ordered.push({
        title: SOURCE_LABELS[key],
        text: RECOMMENDATION_MAP[key][0],
        focus: key,
      });
    });

  return ordered.slice(0, 7);
}

/**
 * Build a short list of the top 3 actions for the highest emission source.
 * @param {{highestSource:{key:string,value:number}}} result
 * @returns {Array<{title:string,text:string,focus:string,key:string}>}
 */
export function buildTopActions(result) {
  const primary = result.highestSource.key;
  return RECOMMENDATION_MAP[primary].slice(0, 3).map((text, index) => ({
    focus: primary,
    title: `Top action ${index + 1}`,
    text,
    key: `${primary}-${index}`,
  }));
}

/**
 * Return a personalized insight string based on the user's score and dominant source.
 * @param {{ecoScore:number,category:string,highestSource:{key:string}}} result
 * @returns {string}
 */
export function getScoreInsight(result) {
  const { ecoScore, category, highestSource } = result;
  if (ecoScore >= SCORE_THRESHOLD_EXCELLENT) {
    return `Excellent momentum. Your ${category.toLowerCase()} footprint is strong — keep tracking your progress and maintaining gains in ${SOURCE_LABELS[highestSource.key]}.`;
  }
  if (ecoScore >= SCORE_THRESHOLD_SOLID) {
    return `Solid baseline. Your ${category.toLowerCase()} footprint can improve quickly by targeting ${SOURCE_LABELS[highestSource.key]} with weekly actions.`;
  }
  return `High-impact opportunity. A few weekly changes in ${SOURCE_LABELS[highestSource.key]} can create measurable carbon reduction.`;
}

/**
 * Estimate a weekly reduction goal that aligns with a modest annual improvement.
 * @param {{total:number}} result
 * @returns {{weeklyKg:number,description:string}}
 */
export function estimateWeeklyGoal(result) {
  const annualTarget = Math.max(Math.round(result.total * WEEKLY_GOAL_RATIO), MIN_WEEKLY_GOAL_KG * 52);
  const weeklyKg = Math.max(MIN_WEEKLY_GOAL_KG, Math.round(annualTarget / 52));
  return {
    weeklyKg,
    description: `Aim to lower your footprint by about ${weeklyKg} kg CO2e each week to create healthy, trackable momentum.`,
  };
}

/**
 * Estimate carbon reduction potential from focusing on the largest emission source.
 * @param {{highestSource:{key:string,value:number}}} result
 * @returns {string}
 */
export function getReductionPotential(result) {
  const potentialKg = Math.round(result.highestSource.value * REDUCTION_POTENTIAL_RATIO);
  return `Your top source could deliver about ${potentialKg} kg CO2e of annual reduction when you apply focused actions.`;
}

const REDUCTION_ITEMS = {
  transportation: [
    { label: 'Public transport', ratio: 0.18 },
    { label: 'Carpool more', ratio: 0.12 },
    { label: 'Walk or cycle short trips', ratio: 0.10 },
  ],
  electricity: [
    { label: 'LED bulbs', ratio: 0.05 },
    { label: 'Reduce AC usage', ratio: 0.20 },
    { label: 'Unplug idle devices', ratio: 0.10 },
  ],
  diet: [
    { label: 'More plant-based meals', ratio: 0.18 },
    { label: 'Smaller meat portions', ratio: 0.12 },
    { label: 'Reduce food waste', ratio: 0.08 },
  ],
  flights: [
    { label: 'Fewer short flights', ratio: 0.25 },
    { label: 'Combine travel plans', ratio: 0.15 },
    { label: 'Choose rail when possible', ratio: 0.12 },
  ],
  lifestyle: [
    { label: 'Reduce plastic use', ratio: 0.12 },
    { label: 'Mindful water habits', ratio: 0.08 },
    { label: 'Use reusable products', ratio: 0.06 },
  ],
};

/**
 * Build the reduction potential items for the current highest emission source.
 * @param {{highestSource:{key:string,value:number}}} result
 * @returns {{items:Array<{label:string,kg:number,tonnes:number}>,totalTonnes:number}}
 */
export function buildReductionPotentialDetails(result) {
  const source = result.highestSource.key;
  const entries = REDUCTION_ITEMS[source] ?? REDUCTION_ITEMS.transportation;
  const items = entries.map((item) => {
    const kg = Math.round(result.highestSource.value * item.ratio);
    return {
      label: item.label,
      kg,
      tonnes: Number((kg / 1000).toFixed(1)),
    };
  });
  const totalTonnes = Number((items.reduce((sum, item) => sum + item.kg, 0) / 1000).toFixed(1));
  return { items, totalTonnes };
}

/**
 * Build a simple trend from the stored assessment history.
 * @param {Array<{totalTonnes:number}>} history
 * @param {{totalTonnes:number}} result
 * @returns {{previous: {totalTonnes:number}|null, current:{totalTonnes:number}, deltaTonnes:number}}
 */
export function buildJourneyTrend(history, result) {
  const current = history.length > 0 ? history[history.length - 1] : { totalTonnes: result.totalTonnes };
  const previous = history.length > 1 ? history[history.length - 2] : null;
  const deltaTonnes = previous ? Number((current.totalTonnes - previous.totalTonnes).toFixed(1)) : 0;
  return { previous, current, deltaTonnes };
}

/**
 * Provide a short human-readable score narrative for the dashboard.
 * @param {number} score
 * @param {string} category
 * @returns {string}
 */
export function getScoreExplanation(score, category) {
  if (score >= 75) {
    return `Excellent momentum. Your footprint is in the ${category.toLowerCase()} range, so the next win is consistency.`;
  }
  if (score >= 45) {
    return `Solid baseline. Your footprint is ${category.toLowerCase()}, with clear room for targeted weekly improvements.`;
  }
  return `High-impact opportunity. A few focused changes can move your score quickly because your largest source is concentrated.`;
}
