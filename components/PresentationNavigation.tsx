'use client';

interface PresentationNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
  isFirstSlide: boolean;
  isLastSlide: boolean;
}

export default function PresentationNavigation({
  currentSlide,
  totalSlides,
  onNext,
  onPrev,
  isFirstSlide,
  isLastSlide,
}: PresentationNavigationProps) {
  return (
    <div className="fixed bottom-8 left-0 right-0 flex items-center justify-center gap-4 z-50">
      <button
        onClick={onPrev}
        disabled={isFirstSlide}
        className="bg-white/90 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed text-gray-800 font-bold p-4 rounded-full shadow-xl transition transform hover:scale-110 backdrop-blur-sm"
        aria-label="Slide précédente"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-xl">
        <p className="text-gray-800 font-bold">
          <span className="text-2xl">{currentSlide + 1}</span>
          <span className="text-gray-500 mx-2">/</span>
          <span className="text-gray-600">{totalSlides}</span>
        </p>
      </div>

      <button
        onClick={onNext}
        disabled={isLastSlide}
        className="bg-white/90 hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed text-gray-800 font-bold p-4 rounded-full shadow-xl transition transform hover:scale-110 backdrop-blur-sm"
        aria-label="Slide suivante"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      <div className="ml-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
        <p className="text-xs text-gray-600">
          Utilisez ← → ou Espace pour naviguer
        </p>
      </div>
    </div>
  );
}
