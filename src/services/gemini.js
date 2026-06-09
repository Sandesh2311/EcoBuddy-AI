import { buildRecommendations } from '../utils/recommendations';

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash'];
const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504]);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function buildContextPrompt(message, assessment, result) {
  const recommendations = buildRecommendations(result)
    .map((item) => `- ${item.title}: ${item.text}`)
    .join('\n');

  return `
You are EcoBuddy AI, a practical and encouraging sustainability coach.
Use the user's assessment context and answer with specific, measurable advice.
Keep the answer concise, friendly, and grounded in carbon footprint reduction.

Assessment:
- Total annual footprint: ${result.total} kg CO2e (${result.totalTonnes} tonnes)
- Category: ${result.category}
- Eco score: ${result.ecoScore}/100
- Highest emission source: ${result.highestSource.key} (${result.highestSource.value} kg CO2e)
- Daily travel: ${assessment.transportation.dailyDistanceKm} km by ${assessment.transportation.vehicleType}
- Monthly electricity: ${assessment.electricity.monthlyKwh} kWh
- AC use: ${assessment.electricity.acHoursPerDay} hours/day
- Appliances: ${assessment.electricity.appliances}
- Diet: ${assessment.food.dietType}
- Flights/year: ${assessment.flights.flightsPerYear}
- Plastic usage: ${assessment.lifestyle.plasticUsage}
- Water habits: ${assessment.lifestyle.waterUsage}

Current recommendation shortlist:
${recommendations}

User question: ${message}
`;
}

export async function askGemini({ message, assessment, result }) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    return {
      text:
        'Gemini is not configured yet. Add VITE_GEMINI_API_KEY to your environment and I can provide live AI coaching. Based on your current result, start with your highest source: ' +
        `${result.highestSource.key}.`,
      fallback: true,
    };
  }

  const body = JSON.stringify({
    contents: [
      {
        role: 'user',
        parts: [{ text: buildContextPrompt(message, assessment, result) }],
      },
    ],
    generationConfig: {
      temperature: 0.6,
      topP: 0.9,
      maxOutputTokens: 420,
    },
  });

  let lastError = null;

  for (const model of GEMINI_MODELS) {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const response = await fetch(`${GEMINI_BASE_URL}/${model}:generateContent`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
        body,
      });

      if (!response.ok) {
        const errorBody = await response.text();
        lastError = new Error(
          `Gemini ${model} failed with HTTP ${response.status}. ${errorBody}`,
        );

        if (RETRYABLE_STATUS_CODES.has(response.status)) {
          await wait(700 * (attempt + 1));
          continue;
        }

        throw lastError;
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!text) {
        lastError = new Error(`Gemini ${model} returned an empty response.`);
        break;
      }

      return { text, fallback: model !== GEMINI_MODELS[0] };
    }
  }

  throw lastError ?? new Error('Gemini is temporarily unavailable. Please try again.');
}
