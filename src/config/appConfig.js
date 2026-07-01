/**
 * Central application configuration values.
 * These values are intentionally isolated from UI and business logic
 * to support consistent references and future environment-based overrides.
 */

export const NAV_PAGES = [
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'assessment', label: 'Assessment', icon: 'Leaf' },
  { id: 'dashboard', label: 'Dashboard', icon: 'Gauge' },
  { id: 'coach', label: 'AI Coach', icon: 'Bot' },
];

export const STORAGE_KEY = 'ashx-carbon-state-v1';
export const LEGACY_STORAGE_KEYS = ['ecobuddy-state-v1'];
export const MAX_CHAT_HISTORY = 12;
export const MAX_ASSESSMENT_HISTORY = 12;

export const SUGGESTED_COACH_PROMPTS = [
  'How can I reduce my footprint?',
  'Best eco-friendly habits?',
  'How much impact does my travel have?',
  'How can students become sustainable?',
];

export const AI_SERVICE_CONFIG = {
  temperature: 0.6,
  topP: 0.9,
  maxOutputTokens: 420,
};
