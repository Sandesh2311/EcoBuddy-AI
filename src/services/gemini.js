import { buildRecommendations } from '../utils/recommendations';
import { AI_SERVICE_CONFIG } from '../config/appConfig';
import { FUZZY_MATCH_THRESHOLD } from '../constants/aiResponses';

// Developed by AshX Labs

/**
 * @typedef {import('./AIService').AIRequestPayload} AIRequestPayload
 * @typedef {import('./AIService').AIResponse} AIResponse
 */

const PREDEFINED_RESPONSES = {
  'what is a carbon footprint':
    'A carbon footprint is the total greenhouse gas emissions from your activities, like travel, electricity, food, and waste. Small daily changes can reduce it over time.',
  'what increases carbon footprint':
    'Higher travel miles, frequent flying, energy-intensive diets, inefficient heating and cooling, and lots of single-use plastics all increase your carbon footprint.',
  'what decreases carbon footprint':
    'Reducing car trips, using efficient appliances, eating more plants, switching to renewables, and avoiding waste all decrease your carbon footprint.',
  'how do i calculate carbon footprint':
    'Calculate your carbon footprint by measuring travel, electricity, heating, diet, waste, and other energy use to estimate total emissions in CO2e.',
  'why carbon footprint matters':
    'Carbon footprint matters because it shows how your daily habits contribute to climate change and where you can cut emissions for a healthier planet.',
  'how can i reduce my carbon footprint':
    'Focus on reducing travel emissions, using less electricity, eating more plants, cutting plastics, and avoiding waste to lower your carbon footprint.',
  'how do i lower travel emissions':
    'Choose walking, cycling, shared rides, or public transit for short trips, and combine errands to reduce travel emissions.',
  'is train better than car':
    'Yes — trains usually emit less carbon per passenger than private cars, especially for medium and long distances.',
  'is metro eco friendly':
    'Yes, metro systems are generally eco-friendly because they move many people efficiently with lower emissions than cars.',
  'should i carpool':
    'Carpooling reduces the number of vehicles on the road and cuts per-person emissions, so it is a good green option.',
  'how much carbon does a bike produce':
    'Biking produces virtually no direct carbon emissions, making it one of the lowest-impact transportation choices available.',
  'walking vs driving':
    'Walking produces no emissions and is healthier, while driving creates carbon emissions and is best reserved for longer trips or heavy loads.',
  'cycling vs motorcycle':
    'Cycling emits far less than a motorcycle and is the greener choice for short to medium trips.',
  'what are the best ways to reduce electricity usage':
    'Turn off unused devices, switch to LED bulbs, unplug chargers, and use energy-saving settings on appliances.',
  'how can i reduce electricity bill':
    'Lower your bill by using LEDs, unplugging idle electronics, setting thermostats carefully, and running full loads in washers and dryers.',
  'why does ac consume so much power':
    'AC uses a lot of power because it cools or heats large volumes of air continuously, and constant temperature control requires energy.',
  'best way to save electricity':
    'The best way to save electricity is to reduce use, choose efficient devices, unplug idle items, and use natural light and ventilation when possible.',
  'energy efficient appliances':
    'Energy-efficient appliances use less electricity to perform the same task, which lowers both your bill and your carbon footprint.',
  'standby power consumption':
    'Standby power is the small energy devices use while off or idle; unplugging them or using smart outlets can eliminate this waste.',
  'laptop vs desktop power usage':
    'Laptops typically use much less electricity than desktops because they are designed for efficiency and battery operation.',
  'how can i use less ac at home':
    'Raise the thermostat a few degrees, use fans, close curtains during hot afternoons, and keep filters clean to use less AC energy.',
  'how do i conserve water':
    'Take shorter showers, repair leaks, reuse water for plants, and install faucet aerators to save water at home.',
  'how to save water daily':
    'Save water daily by taking shorter showers, turning off taps while brushing teeth, and using a broom instead of a hose outdoors.',
  'why water conservation matters':
    'Water conservation matters because freshwater is limited, and saving it reduces energy use, pollution, and stress on ecosystems.',
  'rainwater harvesting':
    'Rainwater harvesting collects runoff for garden or cleaning use, which reduces demand on treated water supplies.',
  'water saving tips':
    'Install low-flow fixtures, fix leaks quickly, water plants in the morning, and use efficient appliances to save water.',
  'how can i reduce food waste':
    'Plan meals, store leftovers properly, compost scraps, and buy only what you will eat to reduce food waste.',
  'vegetarian vs meat emissions':
    'Vegetarian diets generally produce lower emissions than meat-heavy diets because plant foods usually require less energy and land to grow.',
  'sustainable diet':
    'A sustainable diet emphasizes plant-based foods, local produce, less food waste, and fewer highly processed items.',
  'reducing food waste':
    'Reducing food waste saves money and emissions; use leftovers, freeze extras, and shop with a list to avoid overbuying.',
  'composting benefits':
    'Composting turns food scraps into soil instead of landfill methane, making it a highly sustainable waste solution.',
  'what are simple ways to reduce plastic':
    'Use reusable bags, bottles, and containers, avoid single-use plastics, and choose products with less packaging.',
  'alternatives to plastic bags':
    'Alternatives include reusable cloth bags, paper bags, and baskets for shopping instead of disposable plastic bags.',
  'reusable products':
    'Reusable products like bottles, containers, and cutlery reduce plastic waste and are often cheaper over time.',
  'plastic pollution impact':
    'Plastic pollution harms wildlife, clogs waterways, and adds carbon emissions from production and disposal.',
  'should i switch to renewable energy':
    'Renewable energy like solar or wind reduces emissions and can lower your household energy footprint when it is available.',
  'solar energy benefits':
    'Solar energy cuts reliance on fossil fuels, produces clean electricity, and can lower home energy costs over time.',
  'wind energy benefits':
    'Wind energy generates clean power with no direct emissions and supports a more sustainable electricity system.',
  'renewable energy advantages':
    'Renewable energy reduces pollution, stabilizes energy prices, and helps fight climate change by lowering greenhouse gases.',
  'are electric vehicles better for the environment':
    'Electric vehicles can cut tailpipe emissions, especially when charged with clean electricity, and are often more efficient than gas cars.',
  'ev benefits':
    'EVs reduce local air pollution and can lower carbon emissions when powered by clean electricity, especially for city driving.',
  'ev charging emissions':
    'EV charging emissions depend on your electricity source; charging from renewables is the cleanest option.',
  'ev vs petrol car':
    'EVs generally emit less greenhouse gas than petrol cars over their lifetime, especially with cleaner electricity sources.',
  'why is public transport greener':
    'Public transit moves more people with less fuel per passenger than most cars, so it usually produces fewer emissions.',
  'are led bulbs worth it':
    'Yes — LED bulbs use far less energy and last much longer than incandescent bulbs, saving money and carbon over time.',
  'how can students live more sustainably':
    'Students can save energy, bike or walk to class, reuse items, and support recycling programs to live more sustainably.',
  'sustainable college life':
    'Sustainable college life includes using reusable supplies, minimizing laundry energy, and eating lower-impact meals.',
  'eco friendly study habits':
    'Eco-friendly study habits include turning off lights, reducing paper use, and choosing reusable notebooks and water bottles.',
  'reducing campus waste':
    'Reducing campus waste means recycling correctly, choosing reusable drinkware, and avoiding single-use packaging.',
  'what are easy home sustainability habits':
    'Simple habits include turning off lights, reducing plastic use, saving water, recycling, and choosing energy-efficient appliances.',
  'green home ideas':
    'Green home ideas include improving insulation, using LED lights, adding plants, and choosing energy-efficient appliances.',
  'insulation benefits':
    'Good insulation keeps heat in during winter and out during summer, reducing heating and cooling energy use.',
  'solar panel benefits':
    'Solar panels produce clean electricity, reduce your power bill, and lower your home’s carbon footprint over time.',
  'how can cycling help reduce emissions':
    'Cycling replaces short car trips, lowers emissions, improves health, and makes your daily travel much greener.',
  'what are the best energy saving tips':
    'Use efficient lighting, unplug idle electronics, seal drafts, and run full laundry or dishwasher loads to save energy.',
  'how should i recycle properly':
    'Rinse containers, separate recyclables by local rules, and avoid contaminated items to make recycling effective.',
  'what can be recycled':
    'Common recyclables include paper, cardboard, glass, clean plastics, and some metals, depending on local rules.',
  'recycling mistakes':
    'Avoid putting dirty or mixed materials in recycling, and check local guidelines so your recyclables do not get rejected.',
  'what are eco friendly habits':
    'Eco-friendly habits include conserving energy and water, choosing reusable products, eating more plants, and reducing waste.',
  'how do i make my lifestyle greener':
    'Choose low-impact travel, reduce single-use items, save energy and water, and prioritize sustainable purchases.',
  'what is sustainable living':
    'Sustainable living means using fewer resources, producing less waste, and making choices that protect the environment for the long term.',
  'how do i reduce my home carbon footprint':
    'Improve insulation, switch to LEDs, limit heating and cooling use, and cut appliance standby power to shrink your home footprint.',
  'what can i do about food waste at home':
    'Freeze extras, meal plan, use leftovers creatively, and compost scraps to reduce food waste at home.',
  'what is the benefit of renewable energy':
    'Renewable energy lowers reliance on fossil fuels, cuts emissions, and can support a cleaner power grid.',
  'global warming':
    'Global warming refers to the long-term rise in Earth’s average temperature, mostly from burning fossil fuels and greenhouse gas emissions.',
  'greenhouse gases':
    'Greenhouse gases trap heat in the atmosphere; reducing emissions from energy, transport, and agriculture helps slow climate change.',
  'climate change solutions':
    'Climate change solutions include energy efficiency, renewables, sustainable transportation, tree planting, and reducing waste and emissions.',
  'eco friendly shopping':
    'Eco-friendly shopping means choosing reusable, repairable, low-waste products and avoiding fast fashion and disposable items.',
  'sustainable fashion':
    'Sustainable fashion focuses on durable clothing, secondhand shopping, and brands that use less water and lower-impact materials.',
  'reduce waste at home':
    'Reduce waste at home by choosing reusable items, composting food scraps, recycling properly, and avoiding single-use packaging.',
  'zero waste lifestyle':
    'A zero waste lifestyle emphasizes reusing, repairing, recycling, and choosing products with minimal packaging.',
  'green habits':
    'Green habits include turning off lights, conserving water, using reusable items, and choosing sustainable travel and food options.',
};

const KEYWORD_RESPONSES = [
  { pattern: /\btravel\b/, text: 'Short trips are greener by walking, cycling, or using public transport instead of driving alone.' },
  { pattern: /\btransport\b/, text: 'Public transit, carpooling, and trains often reduce emissions compared with single-occupancy cars.' },
  { pattern: /\belectricity\b/, text: 'Conserve electricity by turning off lights, unplugging idle devices, and using energy-saving settings.' },
  { pattern: /\benergy\b/, text: 'Saving energy through efficient appliances, insulation, and mindful use reduces emissions and costs.' },
  { pattern: /\bac\b/, text: 'Use fans, raise the thermostat slightly, and maintain filters to keep AC energy use lower.' },
  { pattern: /\bdiet\b/, text: 'Eating more plant-based meals and reducing food waste are great diet choices for sustainability.' },
  { pattern: /\bfood\b/, text: 'Plan meals, store food carefully, and compost scraps to reduce waste and carbon impact.' },
  { pattern: /\bplastic\b/, text: 'Choose reusable containers and avoid single-use plastics to cut plastic waste and pollution.' },
  { pattern: /\bwaste\b/, text: 'Reduce what you buy, reuse items, recycle correctly, and compost organic waste whenever possible.' },
  { pattern: /\bwater\b/, text: 'Save water by fixing leaks, shortening showers, and using a bucket for outdoor watering.' },
  { pattern: /\bled\b/, text: 'LED bulbs are energy-efficient and long-lasting, making them a smart choice for any home.' },
  { pattern: /\bsolar\b/, text: 'Solar energy is a clean way to reduce reliance on fossil fuels and lower home energy emissions.' },
  { pattern: /\bwind\b/, text: 'Wind energy produces clean power without direct emissions and supports a greener grid.' },
  { pattern: /\brecycle(?: |d|ing)?\b/, text: 'Recycling reduces waste, conserves resources, and should be done following local guidelines.' },
  { pattern: /\bclimate\b/, text: 'Climate-friendly actions include saving energy, reducing emissions, and choosing sustainable transport.' },
  { pattern: /\bglobal warming\b/, text: 'Global warming is driven by greenhouse gases; reducing emissions and using clean energy helps slow it down.' },
  { pattern: /\bgreenhouse\b/, text: 'Greenhouse gases trap heat, so lowering emissions from transport and energy is key to climate action.' },
  { pattern: /\bcampus\b/, text: 'Campus sustainability often means reducing waste, saving energy, and choosing active transport options.' },
  { pattern: /\bcollege\b/, text: 'College life can be greener with reusable supplies, efficient study spaces, and mindful food and transport choices.' },
  { pattern: /\bshopping\b/, text: 'Shop more sustainably by choosing durable, reusable, and low-packaging products over disposables.' },
  { pattern: /\bfashion\b/, text: 'Sustainable fashion means buying less, choosing secondhand clothing, and caring for garments longer.' },
  { pattern: /\bcompost\b/, text: 'Composting turns food and garden waste into useful soil while keeping it out of landfill.' },
  { pattern: /\bhome\b/, text: 'Home sustainability means saving energy and water, reducing waste, and choosing efficient appliances.' },
  { pattern: /\bappliance\b/, text: 'Efficient appliances use less power, saving money and reducing your household carbon footprint.' },
  { pattern: /\bmotorcycle\b/, text: 'Motorcycles typically emit more per passenger than bikes and are less efficient than trains or buses.' },
  { pattern: /\bmetro\b/, text: 'Metro systems are energy-efficient and lower emissions per passenger compared to many private cars.' },
  { pattern: /\btrain\b/, text: 'Trains are often a low-emission transport choice, especially compared with solo car travel.' },
  { pattern: /\bcarpool\b/, text: 'Carpooling shares the ride and can cut emissions by reducing the number of cars on the road.' },
  { pattern: /\bev\b/, text: 'Electric vehicles can lower emissions, especially when charged with cleaner electricity sources.' },
  { pattern: /\belectric car\b/, text: 'Electric cars reduce tailpipe pollution and can be greener than petrol cars when charged efficiently.' },
  { pattern: /\bpollution\b/, text: 'Reducing energy use, driving less, and cutting plastic waste all help reduce pollution.' },
  { pattern: /\benvironment\b/, text: 'Protecting the environment means using fewer resources, reducing waste, and choosing cleaner energy.' },
  { pattern: /\bsustainable\b/, text: 'Sustainable choices are those that reduce waste, save resources, and lower environmental impact.' },
];

/**
 * Match a normalized user question to a nearest predefined answer.
 * @param {string} normalizedMessage
 * @returns {string|null}
 */
function getFuzzyResponse(normalizedMessage) {
  const normalizedKeys = Object.keys(PREDEFINED_RESPONSES);
  const inputTokens = normalizedMessage.split(' ');
  let bestMatch = null;
  let bestScore = 0;

  for (const key of normalizedKeys) {
    if (normalizedMessage.includes(key) || key.includes(normalizedMessage)) {
      return PREDEFINED_RESPONSES[key];
    }

    const keyTokens = key.split(' ');
    const commonTokens = keyTokens.filter((token) => inputTokens.includes(token));
    const score = commonTokens.length / Math.max(keyTokens.length, inputTokens.length);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = key;
    }
  }

  return bestScore >= FUZZY_MATCH_THRESHOLD ? PREDEFINED_RESPONSES[bestMatch] : null;
}

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';
const GEMINI_MODELS = ['gemini-2.5-flash', 'gemini-2.0-flash'];
const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504]);
const REQUEST_TIMEOUT_MS = 7000;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getApiKey() {
  return globalThis.process?.env?.VITE_GEMINI_API_KEY ?? import.meta.env.VITE_GEMINI_API_KEY;
}

async function fetchWithTimeout(resource, options = {}) {
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    return await fetch(resource, { ...options, signal: controller.signal });
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

/**
 * Normalize text for local keyword matching and fuzzy matching.
 * @param {string} message
 * @returns {string}
 */
function normalizeUserMessage(message) {
  return message
    .trim()
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Return a matching local response from predefined data or keyword patterns.
 * @param {string} message
 * @returns {{text:string,fallback:boolean}|string|null}
 */
function getLocalResponse(message) {
  const normalized = normalizeUserMessage(message);
  if (!normalized) {
    return null;
  }

  if (Object.prototype.hasOwnProperty.call(PREDEFINED_RESPONSES, normalized)) {
    return PREDEFINED_RESPONSES[normalized];
  }

  const fuzzyResponse = getFuzzyResponse(normalized);
  if (fuzzyResponse) {
    return fuzzyResponse;
  }

  for (const { pattern, text } of KEYWORD_RESPONSES) {
    if (pattern.test(normalized)) {
      return text;
    }
  }

  return null;
}

export { getLocalResponse };

/**
 * Build a Gemini prompt that incorporates assessment context and current recommendations.
 * @param {string} message
 * @param {object} assessment
 * @param {object} result
 * @returns {string}
 */
function buildContextPrompt(message, assessment, result) {
  const recommendations = buildRecommendations(result)
    .map((item) => `- ${item.title}: ${item.text}`)
    .join('\n');

  return `
You are AshX Carbon, a practical and encouraging sustainability coach by AshX Labs.
Use the user's assessment context and answer with specific, measurable advice.
Keep the answer concise, friendly, and grounded in carbon footprint reduction.

Assessment:
- Total annual footprint: ${result.total} kg CO2e (${result.totalTonnes} tonnes)
- Category: ${result.category}
- Carbon intelligence score: ${result.ecoScore}/100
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

/**
 * Return either a local fallback response or a live Gemini coaching response.
 * @param {{message:string,assessment:object,result:object}} params
 * @returns {Promise<{text:string,fallback:boolean}>}
 */
export async function askGemini({ message, assessment, result }) {
  const localResponse = getLocalResponse(message);
  if (localResponse) {
    return { text: localResponse, fallback: false };
  }

  const apiKey = getApiKey();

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
      temperature: AI_SERVICE_CONFIG.temperature,
      topP: AI_SERVICE_CONFIG.topP,
      maxOutputTokens: AI_SERVICE_CONFIG.maxOutputTokens,
    },
  });

  let lastError = null;

  for (const model of GEMINI_MODELS) {
    for (let attempt = 0; attempt < 3; attempt += 1) {
        let response;
        try {
          response = await fetchWithTimeout(`${GEMINI_BASE_URL}/${model}:generateContent`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': apiKey,
            },
            body,
          });
        } catch {
          if (attempt < 2) {
            await wait(700 * (attempt + 1));
            continue;
          }

          lastError = new Error(`Gemini ${model} request timed out or returned a network error.`);
          break;
        }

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

/**
 * Concrete Gemini service implementation following the AIService contract.
 * @type {import('./AIService').AIService}
 */
export const GeminiService = {
  ask: askGemini,
};

export const aiService = GeminiService;
