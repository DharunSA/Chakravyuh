import React, { createContext, useContext, useState, useEffect } from 'react';

const ChallengeContext = createContext();

export const useChallengeContext = () => {
  const context = useContext(ChallengeContext);
  if (!context) {
    throw new Error('useChallengeContext must be used within ChallengeProvider');
  }
  return context;
};

export const ChallengeProvider = ({ children }) => {
  // Initialize state from localStorage or use defaults
  const [progress, setProgress] = useState(() => {
    const savedProgress = localStorage.getItem('chakravyuh_progress');
    if (savedProgress) {
      return JSON.parse(savedProgress);
    }
    return {
      stage1: { completed: false, stoneValue: null },
      stage2: { completed: false, stoneValue: null },
      stage3: { completed: false, stoneValue: null },
      stage4: { completed: false, stoneValue: null },
      stage5: { completed: false, stoneValue: null },
      stage6: { completed: false, stoneValue: null },
      currentStage: 1,
    };
  });

  // Save to localStorage whenever progress changes
  useEffect(() => {
    localStorage.setItem('chakravyuh_progress', JSON.stringify(progress));
  }, [progress]);

  // Complete a stage and unlock the next one
  const completeStage = (stageNumber, stoneValue) => {
    setProgress((prev) => ({
      ...prev,
      [`stage${stageNumber}`]: {
        completed: true,
        stoneValue,
      },
      currentStage: Math.max(prev.currentStage, stageNumber + 1),
    }));
  };

  // Check if a stage is accessible
  const canAccessStage = (stageNumber) => {
    if (stageNumber === 1) return true; // Stage 1 is always accessible
    return progress[`stage${stageNumber - 1}`]?.completed || false;
  };

  // Check if a specific stage is completed
  const isStageCompleted = (stageNumber) => {
    return progress[`stage${stageNumber}`]?.completed || false;
  };

  // Get stone value for a stage
  const getStoneValue = (stageNumber) => {
    return progress[`stage${stageNumber}`]?.stoneValue || null;
  };

  // Reset all progress (for testing or reset functionality)
  const resetProgress = () => {
    const initialProgress = {
      stage1: { completed: false, stoneValue: null },
      stage2: { completed: false, stoneValue: null },
      stage3: { completed: false, stoneValue: null },
      stage4: { completed: false, stoneValue: null },
      stage5: { completed: false, stoneValue: null },
      stage6: { completed: false, stoneValue: null },
      currentStage: 1,
    };
    setProgress(initialProgress);
    localStorage.setItem('chakravyuh_progress', JSON.stringify(initialProgress));
  };

  const value = {
    progress,
    completeStage,
    canAccessStage,
    isStageCompleted,
    getStoneValue,
    resetProgress,
  };

  return (
    <ChallengeContext.Provider value={value}>
      {children}
    </ChallengeContext.Provider>
  );
};
