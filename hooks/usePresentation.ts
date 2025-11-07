'use client';

import { useState, useEffect, useCallback } from 'react';
import { SlideType } from '@/types/presentation';
import { useSlideActions } from '@/context/SlideActionsContext';

const slides: SlideType[] = [
  'intro',
  'motivation',
  'http-basics',
  'http-flow-demo',
  'websocket-basics',
  'websocket-flow-demo',
  'comparison',
  'polling-explanation',
  'chat-demo-http',
  'websocket-technical',
  'websocket-secure',
  'websocket-tls',
  'websocket-advanced',
  'websocket-auth',
  'websocket-pingpong',
  'use-cases',
  'when-to-use',
  'java-implementation',
  'conclusion',
];

export function usePresentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { hasNextAction, hasPrevAction, nextAction, prevAction, resetActions } = useSlideActions();

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const newSlide = Math.min(prev + 1, slides.length - 1);
      if (newSlide !== prev) {
        resetActions();
      }
      return newSlide;
    });
  }, [resetActions]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => {
      const newSlide = Math.max(prev - 1, 0);
      if (newSlide !== prev) {
        resetActions();
      }
      return newSlide;
    });
  }, [resetActions]);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlide(index);
      resetActions();
    }
  }, [resetActions]);

  const handleNext = useCallback(() => {
    // If there are actions to perform, do them
    const actionPerformed = nextAction();
    // If no action was performed (no more actions or no actions at all), move to next slide
    if (!actionPerformed) {
      nextSlide();
    }
  }, [nextAction, nextSlide]);

  const handlePrev = useCallback(() => {
    // If there are actions to undo, undo them
    const actionPerformed = prevAction();
    // If no action was performed (no more actions to undo or no actions at all), move to previous slide
    if (!actionPerformed) {
      prevSlide();
    }
  }, [prevAction, prevSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore keyboard shortcuts if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return {
    currentSlide,
    currentSlideType: slides[currentSlide],
    totalSlides: slides.length,
    nextSlide,
    prevSlide,
    goToSlide,
    isFirstSlide: currentSlide === 0,
    isLastSlide: currentSlide === slides.length - 1,
  };
}
