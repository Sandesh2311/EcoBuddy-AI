# Testing Guide

AshX Carbon uses Vitest and Testing Library for automated verification.

## Available commands

- `npm test` — launch Vitest in watch mode.
- `npm run test:run` — execute the full suite once.
- `npm run coverage` — run tests and generate coverage reports.

## What is covered

- Carbon calculator functions
- Carbon intelligence score and footprint category logic
- Recommendation generation
- Gemini local response matching
- Core accessible button rendering

## Recommendations

- Run `npm run coverage` before deployment to ensure all expected logic remains covered.
- Use `@testing-library/react` for UI changes that involve keyboard focus or aria semantics.
