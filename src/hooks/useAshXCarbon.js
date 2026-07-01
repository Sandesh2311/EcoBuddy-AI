import { useEffect, useState } from 'react';
import { weeklyChallenges } from '../data/challenges';
import { STORAGE_KEY, LEGACY_STORAGE_KEYS, MAX_CHAT_HISTORY, MAX_ASSESSMENT_HISTORY } from '../config/appConfig';
import { useAssessment } from './useAssessment';
import { useCoach } from './useCoach';
import { useRecommendations } from './useRecommendations';
import { sanitizeSavedState } from '../utils/inputValidation';

const defaultCompleted = Object.fromEntries(weeklyChallenges.map((challenge) => [challenge.id, false]));

function loadState() {
  try {
    const stored = [STORAGE_KEY, ...LEGACY_STORAGE_KEYS]
      .map((key) => localStorage.getItem(key))
      .find(Boolean);
    return stored ? sanitizeSavedState(JSON.parse(stored)) : null;
  } catch {
    return null;
  }
}

function createHistoryEntry(assessment, result) {
  return {
    recordedAt: new Date().toISOString(),
    assessment,
    total: result.total,
    totalTonnes: result.totalTonnes,
    category: result.category,
    ecoScore: result.ecoScore,
    highestSource: result.highestSource,
  };
}

function shouldAddHistory(currentHistory, nextEntry) {
  const lastEntry = currentHistory[currentHistory.length - 1];
  if (!lastEntry) {
    return true;
  }
  return (
    lastEntry.total !== nextEntry.total ||
    lastEntry.category !== nextEntry.category ||
    lastEntry.highestSource.key !== nextEntry.highestSource.key
  );
}

/**
 * Developed by AshX Labs.
 * Consolidated application state for assessment, recommendations, coach, and challenges.
 */
export function useAshXCarbon() {
  const saved = loadState();

  const assessmentState = useAssessment(saved?.assessment);
  const coachState = useCoach({
    assessment: assessmentState.assessment,
    result: assessmentState.result,
    initialMessages: saved?.chatMessages,
  });
  const recommendationState = useRecommendations(assessmentState.result);
  const [completedChallenges, setCompletedChallenges] = useState(saved?.completedChallenges ?? defaultCompleted);
  const [assessmentHistory, setAssessmentHistory] = useState(saved?.assessmentHistory ?? []);

  useEffect(() => {
    const nextEntry = createHistoryEntry(assessmentState.assessment, assessmentState.result);
    setAssessmentHistory((current) => {
      if (!shouldAddHistory(current, nextEntry)) {
        return current;
      }
      return [...current, nextEntry].slice(-MAX_ASSESSMENT_HISTORY);
    });
  }, [assessmentState.assessment, assessmentState.result]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        assessment: assessmentState.assessment,
        completedChallenges,
        chatMessages: coachState.chatMessages.slice(-MAX_CHAT_HISTORY),
        assessmentHistory,
      }),
    );
  }, [assessmentState.assessment, completedChallenges, coachState.chatMessages, assessmentHistory]);

  function toggleChallenge(id) {
    setCompletedChallenges((current) => ({
      ...current,
      [id]: !current[id],
    }));
  }

  return {
    assessment: assessmentState.assessment,
    updateAssessment: assessmentState.updateAssessment,
    resetAssessment: assessmentState.resetAssessment,
    result: assessmentState.result,
    recommendations: recommendationState.recommendations,
    topActions: recommendationState.topActions,
    scoreInsight: recommendationState.scoreInsight,
    weeklyGoal: recommendationState.weeklyGoal,
    reductionPotential: recommendationState.reductionPotential,
    assessmentHistory,
    completedChallenges,
    toggleChallenge,
    chatMessages: coachState.chatMessages,
    setChatMessages: coachState.setChatMessages,
    listRef: coachState.listRef,
    input: coachState.input,
    setInput: coachState.setInput,
    loading: coachState.loading,
    error: coachState.error,
    sendMessage: coachState.sendMessage,
    handleSubmit: coachState.handleSubmit,
  };
}
