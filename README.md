# EcoBuddy AI

EcoBuddy AI is a carbon footprint awareness platform built for hackathon demos and production-ready extension. It estimates lifestyle emissions, turns them into an Eco Score, visualizes category impact, and uses Google Gemini as a contextual sustainability coach.

## Features

- Modern responsive landing page with clear demo flow
- Carbon footprint assessment for transportation, electricity, diet, flights, plastic use, and water habits
- Modular carbon calculation engine with category scoring
- Eco Score from 0-100 with human-readable explanation
- AI Sustainability Coach powered by Gemini and session assessment context
- Interactive chat UI with bubbles, suggested prompts, loading states, typing indicator, and auto-scroll
- Analytics dashboard with Recharts pie and bar charts
- Personalized recommendations based on the highest-emission category
- Weekly sustainability challenges with local completion tracking
- Accessible semantic layout, keyboard-friendly controls, ARIA labels, and reduced-motion support

## Tech Stack

- React 19
- Vite
- TailwindCSS
- Recharts
- Lucide React
- Google Gemini API
- Vercel deployment

## Folder Structure

```text
EcoBuddy AI/
├── .env.example
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    ├── components/
    │   ├── Button.jsx
    │   ├── Card.jsx
    │   ├── Charts.jsx
    │   ├── EcoScoreRing.jsx
    │   ├── FormControls.jsx
    │   ├── MetricCard.jsx
    │   └── SectionHeader.jsx
    ├── data/
    │   ├── challenges.js
    │   └── features.js
    ├── hooks/
    │   └── useEcoBuddy.js
    ├── pages/
    │   ├── AssessmentPage.jsx
    │   ├── CoachPage.jsx
    │   ├── DashboardPage.jsx
    │   └── HomePage.jsx
    ├── services/
    │   └── gemini.js
    ├── styles/
    │   └── index.css
    └── utils/
        ├── carbonCalculator.js
        └── recommendations.js
```

## Architecture

EcoBuddy uses a compact single-page architecture to keep the repository small and Vercel-friendly.

- `src/utils/carbonCalculator.js` contains emission factors, footprint calculations, score generation, and category logic.
- `src/utils/recommendations.js` converts assessment results into contextual recommendations.
- `src/hooks/useEcoBuddy.js` is the app state layer, persisting assessment, chat history, and challenge completion to `localStorage`.
- `src/services/gemini.js` isolates Gemini API calls and builds the sustainability coaching prompt.
- `src/pages/*` define the four required app views.
- `src/components/*` contains reusable UI primitives and data visualization components.

## Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Environment Variables

Create a `.env.local` file:

```bash
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

The app never hardcodes API keys. If the key is missing, the coach displays a helpful local fallback instead of crashing.

## Build

```bash
npm run build
npm run preview
```

## Vercel Deployment

1. Push the project to a public GitHub repository.
2. Import the repository in Vercel.
3. Set the framework preset to `Vite`.
4. Add the environment variable `VITE_GEMINI_API_KEY` in Vercel Project Settings.
5. Use:
   - Build command: `npm run build`
   - Output directory: `dist`
6. Deploy.

The included `vercel.json` already defines the build command and output directory.

## Assumptions

- Emission calculations are estimates using simplified public-style factors suitable for awareness and coaching.
- Flight emissions assume an average short-to-medium haul flight estimate.
- The app stores user state in browser `localStorage` for hackathon simplicity.
- Gemini responses are generated client-side through Vite environment variables. A production version can proxy Gemini through a serverless function for stricter key control.

## Future Improvements

- User accounts and historical progress tracking
- Region-specific electricity grid factors
- Household member profiles for family tracking
- Real commute route estimates through maps APIs
- Carbon budget goals and streaks
- Serverless Gemini proxy with rate limiting
- Exportable impact report for schools and workplaces
