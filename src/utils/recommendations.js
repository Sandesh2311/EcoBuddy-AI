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

/**
 * Build a prioritized recommendation list based on the current highest emission source.
 * @param {{highestSource:{key:string,value:number}}} result
 * @returns {Array<{title:string,text:string,focus:string}>}
 */
export function buildRecommendations(result) {
  const primary = result.highestSource.key;
  const ordered = [
    ...recommendationMap[primary].map((text) => ({
      title: `${sourceLabels[primary]} priority`,
      text,
      focus: primary,
    })),
  ];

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
