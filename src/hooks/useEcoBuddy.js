import { useEffect, useMemo, useState } from 'react';
import { weeklyChallenges } from '../data/challenges';
import { calculateFootprint, defaultAssessment } from '../utils/carbonCalculator';
import { buildRecommendations } from '../utils/recommendations';

const STORAGE_KEY = 'ecobuddy-state-v1';

const defaultCompleted = Object.fromEntries(weeklyChallenges.map((challenge) => [challenge.id, false]));

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export function useEcoBuddy() {
  const saved = loadState();
  const [assessment, setAssessment] = useState(saved?.assessment ?? defaultAssessment);
  const [completedChallenges, setCompletedChallenges] = useState(
    saved?.completedChallenges ?? defaultCompleted,
  );
  const [chatMessages, setChatMessages] = useState(
    saved?.chatMessages ?? [
      {
        id: 'welcome',
        role: 'assistant',
        text: 'Hi, I am EcoBuddy AI. Complete the assessment, then ask me how to reduce your footprint.',
      },
    ],
  );

  const result = useMemo(() => calculateFootprint(assessment), [assessment]);
  const recommendations = useMemo(() => buildRecommendations(result), [result]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        assessment,
        completedChallenges,
        chatMessages: chatMessages.slice(-12),
      }),
    );
  }, [assessment, completedChallenges, chatMessages]);

  function updateAssessment(section, field, value) {
    setAssessment((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));
  }

  function toggleChallenge(id) {
    setCompletedChallenges((current) => ({
      ...current,
      [id]: !current[id],
    }));
  }

  function resetAssessment() {
    setAssessment(defaultAssessment);
  }

  return {
    assessment,
    updateAssessment,
    resetAssessment,
    result,
    recommendations,
    completedChallenges,
    toggleChallenge,
    chatMessages,
    setChatMessages,
  };
}
