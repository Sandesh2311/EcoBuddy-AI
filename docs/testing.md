# Testing

This project uses Vitest for unit testing and `@testing-library/react` for accessibility-focused component verification.

## Test files

- `src/__tests__/carbonCalculator.test.js`
  - Verifies transportation, electricity, diet, flights, lifestyle, score generation, and category calculations

- `src/__tests__/recommendations.test.js`
  - Verifies recommendation order and score explanation outputs

- `src/__tests__/gemini.test.js`
  - Verifies local response matching, fuzzy phrase matching, and keyword-based guidance

- `src/__tests__/components.test.js`
  - Verifies accessibility semantics of reusable UI primitives

## How to run tests

```bash
npm test
npm run test:run
npm run coverage
```

## Coverage

- The test suite covers the core carbon logic and AI coaching helpers.
- External API behavior is safely isolated behind local response logic.

## Strategy

- Keep tests deterministic and independent of network access.
- Favor strong input/output verification for calculation utilities.
- Verify component accessibility with DOM queries rather than brittle snapshots.
