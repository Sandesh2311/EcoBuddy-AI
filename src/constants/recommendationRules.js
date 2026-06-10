/**
 * Recommendation rules and supported score thresholds used by the recommendation engine.
 * This module separates the business payload from UI rendering and keeps
 * recommendation logic centralized for maintainability.
 */

export const SOURCE_LABELS = {
  transportation: 'Transportation',
  electricity: 'Electricity',
  diet: 'Food',
  flights: 'Flights',
  lifestyle: 'Lifestyle',
};

export const RECOMMENDATION_MAP = {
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

export const WEEKLY_GOAL_RATIO = 0.05;
export const MIN_WEEKLY_GOAL_KG = 15;
export const REDUCTION_POTENTIAL_RATIO = 0.14;
export const SCORE_THRESHOLD_EXCELLENT = 75;
export const SCORE_THRESHOLD_SOLID = 45;
