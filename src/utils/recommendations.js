const sourceLabels = {
  transportation: 'Transportation',
  electricity: 'Electricity',
  diet: 'Food',
  flights: 'Flights',
  lifestyle: 'Lifestyle',
};

const recommendationMap = {
  transportation: [
    'Swap one commute day each week to metro, bus, bicycle, or walking.',
    'Batch short errands into one route to cut repeated trips.',
    'Try a carpool routine for two fixed days so the habit is easy to keep.',
  ],
  electricity: [
    'Set AC to 24-26°C and use fans first when the room is already cool.',
    'Shift heavy appliance use away from peak hours where possible.',
    'Unplug idle chargers and use smart strips for entertainment devices.',
  ],
  diet: [
    'Choose plant-forward meals for three dinners each week.',
    'Replace one high-impact protein with lentils, tofu, beans, or paneer.',
    'Plan groceries around leftovers to reduce food waste emissions.',
  ],
  flights: [
    'Replace one short-haul flight with rail or bus travel when practical.',
    'Combine nearby trips so one flight serves multiple purposes.',
    'Choose direct flights because takeoff and landing increase emissions.',
  ],
  lifestyle: [
    'Carry a refillable bottle, tote, and compact cutlery kit.',
    'Buy concentrated refills or bulk packs to reduce packaging waste.',
    'Use low-flow habits: shorter showers, full laundry loads, and leak checks.',
  ],
};

const WEEKLY_GOAL_RATIO = 0.05;
const MIN_WEEKLY_GOAL_KG = 15;
const REDUCTION_POTENTIAL_RATIO = 0.14;

/**
 * Build a prioritized recommendation list based on the current highest emission source.
 * @param {{highestSource:{key:string,value:number}}} result
 * @returns {Array<{title:string,text:string,focus:string}>}
 */
export function buildRecommendations(result) {
  const primary = result.highestSource.key;
  const ordered = recommendationMap[primary].map((text) => ({
    title: `${sourceLabels[primary]} priority`,
    text: `Based on your current assessment, ${text.toLowerCase()}`,
    focus: primary,
  }));

  Object.keys(recommendationMap)
    .filter((key) => key !== primary)
    .forEach((key) => {
      ordered.push({
        title: sourceLabels[key],
        text: recommendationMap[key][0],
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
  return recommendationMap[primary].slice(0, 3).map((text, index) => ({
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
  if (ecoScore >= 75) {
    return `Excellent momentum. Your ${category.toLowerCase()} footprint is strong — keep tracking your progress and maintaining gains in ${sourceLabels[highestSource.key]}.`;
  }
  if (ecoScore >= 45) {
    return `Solid baseline. Your ${category.toLowerCase()} footprint can improve quickly by targeting ${sourceLabels[highestSource.key]} with weekly actions.`;
  }
  return `High-impact opportunity. A few weekly changes in ${sourceLabels[highestSource.key]} can create measurable carbon reduction.`;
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
