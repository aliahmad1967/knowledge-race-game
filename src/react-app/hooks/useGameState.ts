import { useState, useEffect } from 'react';
import { GameProgress, ZoneType } from '@/shared/types';

const STORAGE_KEY = 'knowledge-race-progress';

const initialProgress: GameProgress = {
  unlockedZones: ['sports'], // Start with sports zone unlocked
  currentScore: 0,
  botScore: 0,
  completedQuestions: [],
  gameCompleted: false,
};

export function useGameState() {
  const [progress, setProgress] = useState<GameProgress>(initialProgress);
  const [isLoading, setIsLoading] = useState(true);

  // Load progress from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setProgress({ ...initialProgress, ...parsed });
      } else {
        // If no saved progress, ensure at least one zone is unlocked
        setProgress(initialProgress);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProgress));
      }
    } catch (error) {
      console.error('Error loading game progress:', error);
      // Ensure at least one zone is unlocked even if there's an error
      setProgress(initialProgress);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (newProgress: Partial<GameProgress>) => {
    const updated = { ...progress, ...newProgress };
    setProgress(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error saving game progress:', error);
    }
  };

  // Start new game
  const startNewGame = () => {
    const newProgress = {
      ...initialProgress,
      gameStartTime: Date.now(),
    };
    setProgress(newProgress);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
    } catch (error) {
      console.error('Error starting new game:', error);
    }
  };

  // Unlock a zone
  const unlockZone = (zone: ZoneType) => {
    if (!progress.unlockedZones.includes(zone)) {
      saveProgress({
        unlockedZones: [...progress.unlockedZones, zone],
      });
    }
  };

  // Add score
  const addScore = (points: number) => {
    saveProgress({
      currentScore: progress.currentScore + points,
    });
  };

  // Update bot score (simulated)
  const updateBotScore = (points: number) => {
    saveProgress({
      botScore: progress.botScore + points,
    });
  };

  // Mark question as completed
  const markQuestionCompleted = (questionId: number) => {
    if (!progress.completedQuestions.includes(questionId)) {
      saveProgress({
        completedQuestions: [...progress.completedQuestions, questionId],
      });
    }
  };

  // Complete game
  const completeGame = () => {
    saveProgress({
      gameCompleted: true,
    });
  };

  // Reset game
  const resetGame = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setProgress(initialProgress);
    } catch (error) {
      console.error('Error resetting game:', error);
    }
  };

  return {
    progress,
    isLoading,
    startNewGame,
    unlockZone,
    addScore,
    updateBotScore,
    markQuestionCompleted,
    completeGame,
    resetGame,
  };
}
