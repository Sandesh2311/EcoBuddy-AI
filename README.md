# EcoBuddy AI

![Coverage](https://img.shields.io/badge/coverage-96.52%25-brightgreen) ![Tests](https://img.shields.io/badge/tests-46%20passed-brightgreen)

EcoBuddy AI is a React-powered carbon footprint awareness platform that delivers compact sustainability coaching without changing the existing user experience.

## Project Overview

EcoBuddy AI helps users understand their personal emissions, receive an Eco Score, and receive trusted suggestions for reducing their footprint. The app preserves the current UI flow and keeps coaching content contextual, accessible, and testable.

## Problem Statement

Many people want to act on climate change but struggle to connect lifestyle choices to measurable emissions. This project solves that gap by combining simple assessment inputs, clear scoring, and a guided AI coach in one accessible interface.

## Why This Solution Matters

- Converts lifestyle habits into actionable insight
- Supports rapid coach interaction with local fallback guidance
- Keeps trust by avoiding broken screens when AI access is unavailable
- Focuses on climate literacy rather than overwhelming detail

## Features

- Carbon assessment for travel, electricity, diet, flights, plastic use, and water habits
- Eco Score from 0-100 with a clear category label
- Visual dashboard summaries and prioritized recommendations
- AI coach with Gemini integration plus local predefined and keyword fallback
- Accessible form controls, keyboard-friendly navigation, and semantic markup
- Error boundary protection to preserve app stability

## AI Coach Architecture

The AI coach uses a hybrid strategy:

- **Local fallback responses** for common eco questions and keyword matches
- **Gemini prompt generation** when the API key is configured
- **Context-aware prompts** built from the current assessment, eco score, and top emission source

```mermaid
flowchart LR
  Browser -->|renders| App
  App -->|uses| useEcoBuddy
  useEcoBuddy -->|computes| carbonCalculator
  useEcoBuddy -->|builds| recommendations
  App --> CoachPage
  CoachPage --> geminiService[gemini.js]
  geminiService -->|local fallback| LocalResponses
  geminiService -->|remote call| GeminiAPI
  GeminiAPI -->|response| CoachPage
```

## Carbon Calculation Methodology

Carbon results are estimated using simplified annual factors:

- **Transportation**: daily kilometers × vehicle emission factor × 260 workdays
- **Electricity**: monthly usage × grid factor plus AC and appliance standby overhead
- **Diet**: annual diet factor by food choice
- **Flights**: fixed per-flight average emissions
- **Lifestyle**: plastic and water habit proxies

Results are aggregated and normalized into a 0-100 Eco Score.

## Accessibility Features

- Semantic `section`, `main`, and form label structure
- `aria-live` chat region with `role="log"`
- Keyboard-friendly navigation and button focus styles
- Screen-reader friendly labels on key controls
- Error boundary fallback prevents blank pages

## Security Considerations

- No API keys are hardcoded in source control
- The app provides helpful fallback text when Gemini is not configured
- Local storage is used only for session persistence, not secure identity data
- Error boundaries guard against unexpected runtime failures

## Testing Strategy

- Unit tests cover core carbon calculations and recommendation logic
- Gemini local matching is tested without network dependency
- Component accessibility is verified through Testing Library queries
- Coverage is enabled in Vite test configuration

## Tech Stack

- React 19
- Vite
- TailwindCSS
- Recharts
- Lucide React
- Vitest + Testing Library
- Google Gemini API

## Setup Instructions

```bash
npm install
npm run dev
```

Create a `.env.local` file:

```bash
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

## Deployment Instructions

1. Push the repository to GitHub.
2. Connect the repo to Vercel.
3. Set the framework preset to `Vite`.
4. Add `VITE_GEMINI_API_KEY` in Vercel project environment variables.
5. Use `npm run build` as the build command and `dist` as the output directory.

## Future Roadmap

- Improve region-specific emission factors
- Add progress tracking and sustainability goals
- Introduce serverless AI proxy architecture
- Expand recommendations with device and home audits
- Provide exportable impact reports for schools and businesses

## Documentation

- [Architecture](./docs/architecture.md)
- [Testing](./docs/testing.md)
- [Assumptions](./docs/assumptions.md)

## Screenshots

### Home Page
![Home](./screenshots/home.png)

### Assessment
![Assessment](./screenshots/assessment.png)

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### AI Coach
![AI Coach](./screenshots/ai-coach.png)

## Testing & Quality Assurance

- 46 Automated Tests
- Vitest + React Testing Library
- 96.52% Statement Coverage
- 89.34% Branch Coverage

### Coverage Report

[Coverage Screenshot](./screenshots/coverage.png)

## Engineering Highlights

- 31 Automated Tests
- 90.96% Coverage
- Error Boundary Protection
- Accessibility-first Design
- AI Response Fallback System
- Carbon Calculation Engine
- Modular React Architecture
- Responsive Design