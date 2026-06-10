/**
 * @typedef {Object} AIRequestPayload
 * @property {string} message
 * @property {object} assessment
 * @property {object} result
 */

/**
 * @typedef {Object} AIResponse
 * @property {string} text
 * @property {boolean} [fallback]
 */

/**
 * @typedef {Object} AIService
 * @property {(payload: AIRequestPayload) => Promise<AIResponse>} ask
 */

/**
 * Abstract AI service interface.
 * @type {AIService}
 */
export const AIService = {
  ask: async () => {
    throw new Error('AIService.ask() must be implemented by a concrete service');
  },
};
