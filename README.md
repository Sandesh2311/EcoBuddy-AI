# AshX Carbon

![Coverage](https://img.shields.io/badge/coverage-96.52%25-brightgreen) ![Tests](https://img.shields.io/badge/tests-46%20passed-brightgreen)

AshX Carbon is a smart carbon intelligence platform developed by AshX Labs. It helps users understand emissions, track sustainability progress, reduce their carbon footprint, and receive AI-powered recommendations.

## About

AshX Carbon is an AI-powered carbon footprint intelligence platform developed by AshX Labs. The app combines a lifestyle assessment, carbon analytics dashboard, personalized recommendations, weekly challenges, and an AI Coach in a responsive web experience.

## Why AshX Carbon

Many people want to make sustainable choices but struggle to connect daily habits to measurable emissions. AshX Carbon turns transportation, electricity, diet, flights, and lifestyle inputs into practical intelligence that supports real-world behavior change.

## Features

- Carbon assessment for travel, electricity, diet, flights, plastic use, and water habits
- Carbon intelligence score from 0-100 with a clear category label
- Visual dashboard summaries and prioritized recommendations
- AI Coach with Gemini integration plus local predefined and keyword fallback
- Weekly challenges and progress tracking
- Accessible form controls, keyboard-friendly navigation, and semantic markup
- Error boundary protection to preserve app stability

## AI Coach

The AI Coach uses the current assessment, score, and highest emission source to deliver contextual sustainability guidance. If Gemini is unavailable or not configured, the app continues to respond with local fallback guidance for common carbon and sustainability questions.

## Carbon Intelligence Engine

Carbon results are estimated using simplified annual factors:

- Transportation: daily kilometers x vehicle emission factor x 260 workdays
- Electricity: monthly usage x grid factor plus AC and appliance standby overhead
- Diet: annual diet factor by food choice
- Flights: fixed per-flight average emissions
- Lifestyle: plastic and water habit proxies

Results are aggregated and normalized into a 0-100 carbon intelligence score.

## Technology Stack

- React 19
- Vite
- TailwindCSS
- Recharts
- Lucide React
- Vitest + Testing Library
- Google Gemini API

## Project Architecture

```mermaid
flowchart LR
  Browser -->|renders| App
  App -->|uses| useAshXCarbon
  useAshXCarbon -->|computes| carbonCalculator
  useAshXCarbon -->|builds| recommendations
  App --> CoachPage
  CoachPage --> geminiService[gemini.js]
  geminiService -->|local fallback| LocalResponses
  geminiService -->|remote call| GeminiAPI
  GeminiAPI -->|response| CoachPage
```

Key directories:

- `src/pages`: Home, assessment, dashboard, and AI Coach views
- `src/components`: Shared UI components and dashboard widgets
- `src/hooks`: State orchestration for assessment, recommendations, coach, and challenges
- `src/utils`: Carbon calculation, chart data, validation, and recommendation utilities
- `src/services`: Gemini-backed AI service implementation
- `docs`: Architecture, testing, assumptions, and project notes

## Testing

The project uses Vitest and Testing Library.

```bash
npm run test
npm run coverage
```

Coverage focuses on carbon calculations, recommendations, Gemini fallback behavior, component rendering, accessibility queries, and page-level flows.

## Security

- No API keys are hardcoded in source control
- Gemini API access is read from environment variables
- Chat prompts are sanitized and length-limited
- Persisted state is validated before being restored
- Error boundaries prevent unexpected render failures from blanking the app

## Accessibility

- Semantic `section`, `main`, and form label structure
- `aria-live` chat region with `role="log"`
- Keyboard-friendly navigation and button focus styles
- Screen-reader friendly labels on key controls
- Error boundary fallback prevents blank pages

## Deployment

1. Push the repository to GitHub.
2. Connect the repo to Vercel.
3. Set the framework preset to `Vite`.
4. Add `VITE_GEMINI_API_KEY` in Vercel project environment variables.
5. Use `npm run build` as the build command and `dist` as the output directory.

## Screenshots

### AshX Carbon Home
![AshX Carbon Home](./screenshots/home.png)

### AshX Carbon Assessment
![AshX Carbon Assessment](./screenshots/assessment.png)

### AshX Carbon Dashboard
![AshX Carbon Dashboard](./screenshots/dashboard.png)

### AshX Carbon AI Coach
![AshX Carbon AI Coach](./screenshots/ai-coach.png)

### Coverage Report
![AshX Carbon Coverage](./screenshots/coverage.png)

## Future Roadmap

- Improve region-specific emission factors
- Add richer sustainability goal planning
- Introduce serverless AI proxy architecture
- Expand recommendations with device and home audits
- Provide exportable impact reports for schools and businesses
- Add team and classroom sustainability programs

## About AshX Labs

AshX Labs is an AI-first software studio focused on building modern web applications, developer tools, AI assistants, SaaS platforms and intelligent automation systems.

Mission: Building AI products that create real-world impact.

Website: https://ash-x-labs.vercel.app/

LinkedIn: https://www.linkedin.com/company/ashxlabs/
