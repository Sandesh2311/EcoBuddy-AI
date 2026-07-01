# Architecture

AshX Carbon is built as a client-side single-page application with a small, focused service layer and state management hook.

## Key layers

- `src/App.jsx`
  - Root component for page navigation and layout
  - Uses `ErrorBoundary` to catch runtime rendering problems and preserve the user experience

- `src/hooks/useAshXCarbon.js`
  - Central application state layer
  - Persists assessment state, chat history, and challenge completion via `localStorage`
  - Computes carbon footprint results and recommendations using utility modules

- `src/utils/carbonCalculator.js`
  - Contains emission factors and footprint calculation logic
  - Calculates per-category emissions, total footprint, carbon intelligence score, and source ranking

- `src/utils/recommendations.js`
  - Generates clear coaching recommendations from the highest emission source
  - Provides score explanations for dashboard summaries

- `src/services/gemini.js`
  - Isolates Gemini API integration and local fallback responses
  - Normalizes user queries, matches local knowledge, and builds contextual prompts for AI coaching

- `src/pages/*`
  - Separate route views for home, assessment, dashboard, and AI coaching
  - Maintain stable navigation and content structure without redesigning the user experience

## Deployment flow

1. User starts the app in the browser.
2. `App.jsx` renders the selected page and wraps it in `ErrorBoundary`.
3. `useAshXCarbon` manages the assessment data and live results.
4. `carbonCalculator.js` computes emissions and carbon intelligence score.
5. `recommendations.js` builds a prioritized recommendation list.
6. `gemini.js` resolves local response patterns or calls Gemini when configured.

## Error handling and stability

- Error boundary catches render-time exceptions.
- The chat system gracefully falls back to a local coaching response when Gemini is unavailable.
- `localStorage` persistence is isolated and protected with error handling.
