/**
 * @typedef {import('../services/AIService').AIResponse} AIResponse
 * @typedef {import('../services/AIService').AIRequestPayload} AIRequestPayload
 * @typedef {{id:string,role:'assistant'|'user',text:string}} ChatMessage
 */

import { useEffect, useRef, useState } from 'react';
import { aiService } from '../services';
import { sanitizeUserPrompt } from '../utils/inputValidation';

const DEFAULT_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant',
    text: 'Hi, I am EcoBuddy AI. Complete the assessment, then ask me how to reduce your footprint.',
  },
];

/**
 * Manage chat state and AI coach interactions.
 * @param {object} params
 * @param {object} params.assessment
 * @param {object} params.result
 * @param {Array<ChatMessage>} [params.initialMessages]
 */
export function useCoach({ assessment, result, initialMessages }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [chatMessages, setChatMessages] = useState(initialMessages ?? DEFAULT_MESSAGES);
  const listRef = useRef(null);
  const requestHistory = useRef([]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatMessages, loading]);

  async function sendMessage(messageText = input) {
    const sanitizedMessage = sanitizeUserPrompt(messageText);
    if (!sanitizedMessage || loading) {
      return;
    }

    const now = Date.now();
    requestHistory.current = requestHistory.current.filter((timestamp) => now - timestamp < 60_000);
    if (requestHistory.current.length >= 5) {
      setError('Too many AI requests. Please wait a moment before asking again.');
      return;
    }

    requestHistory.current.push(now);

    const userMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      text: sanitizedMessage,
    };

    setInput('');
    setError('');
    setLoading(true);
    setChatMessages((messages) => [...messages, userMessage]);

    try {
      const answer = await aiService.ask({ message: sanitizedMessage, assessment, result });
      setChatMessages((messages) => [
        ...messages,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text: answer.text,
        },
      ]);
    } catch (err) {
      const safeMessage = err instanceof Error ? err.message : 'Unexpected error while sending message.';
      setError(safeMessage);
      setChatMessages((messages) => [
        ...messages,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          text:
            'I could not reach Gemini right now. Your highest source is still the best place to start: focus on ' +
            result.highestSource.key +
            '.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return {
    chatMessages,
    setChatMessages,
    listRef,
    input,
    setInput,
    loading,
    error,
    sendMessage,
    handleSubmit,
  };
}
