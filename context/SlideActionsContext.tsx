'use client';

import { createContext, useContext, useState, useCallback, ReactNode, useEffect, useRef } from 'react';

interface SlideActionsContextType {
  currentActionIndex: number;
  totalActions: number;
  setTotalActions: (count: number) => void;
  resetActions: () => void;
  hasNextAction: () => boolean;
  hasPrevAction: () => boolean;
  nextAction: () => boolean; // Returns true if action was performed
  prevAction: () => boolean; // Returns true if action was performed
}

const SlideActionsContext = createContext<SlideActionsContextType | undefined>(undefined);

export function SlideActionsProvider({ children }: { children: ReactNode }) {
  const [currentActionIndex, setCurrentActionIndex] = useState(0);
  const [totalActions, setTotalActionsState] = useState(0);
  const prevTotalActionsRef = useRef(0);

  // Reset action index when totalActions changes
  useEffect(() => {
    if (totalActions !== prevTotalActionsRef.current) {
      setCurrentActionIndex(0);
      prevTotalActionsRef.current = totalActions;
    }
  }, [totalActions]);

  const setTotalActions = useCallback((count: number) => {
    setTotalActionsState(count);
  }, []);

  const resetActions = useCallback(() => {
    setCurrentActionIndex(0);
    setTotalActionsState(0);
  }, []);

  const hasNextAction = useCallback(() => {
    return currentActionIndex < totalActions;
  }, [currentActionIndex, totalActions]);

  const hasPrevAction = useCallback(() => {
    return currentActionIndex > 0;
  }, [currentActionIndex]);

  const nextAction = useCallback(() => {
    if (currentActionIndex < totalActions) {
      setCurrentActionIndex((prev) => prev + 1);
      return true;
    }
    return false;
  }, [currentActionIndex, totalActions]);

  const prevAction = useCallback(() => {
    if (currentActionIndex > 0) {
      setCurrentActionIndex((prev) => prev - 1);
      return true;
    }
    return false;
  }, [currentActionIndex]);

  return (
    <SlideActionsContext.Provider
      value={{
        currentActionIndex,
        totalActions,
        setTotalActions,
        resetActions,
        hasNextAction,
        hasPrevAction,
        nextAction,
        prevAction,
      }}
    >
      {children}
    </SlideActionsContext.Provider>
  );
}

export function useSlideActions() {
  const context = useContext(SlideActionsContext);
  if (!context) {
    throw new Error('useSlideActions must be used within SlideActionsProvider');
  }
  return context;
}
