import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface AnalyzeButtonProps {
  onClick: () => void;
  disabled: boolean;
  isLoading: boolean;
}

export const AnalyzeButton: React.FC<AnalyzeButtonProps> = ({ onClick, disabled, isLoading }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`relative flex w-full items-center justify-center gap-2.5 rounded-xl py-4 px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 cursor-pointer ${
        isLoading
          ? 'bg-gray-800 pointer-events-none'
          : disabled
          ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none border border-gray-100'
          : 'bg-gray-900 hover:bg-gray-800 hover:shadow-md hover:scale-[1.01] active:scale-[0.99]'
      }`}
      id="analyze-submit-button"
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Processing & Analyzing...
        </span>
      ) : (
        <>
          <span>Analyze Compatibility</span>
          <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
          <ArrowRight className="h-4 w-4 shrink-0 text-gray-200" />
        </>
      )}
    </button>
  );
};
