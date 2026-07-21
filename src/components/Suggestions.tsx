import React from 'react';
import { CheckSquare } from 'lucide-react';

interface SuggestionsProps {
  suggestions: string[];
}

export const Suggestions: React.FC<SuggestionsProps> = ({ suggestions }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-xs flex-1 flex flex-col" id="suggestions-box">
      <div className="flex items-center gap-2 mb-4 flex-shrink-0">
        <div className="w-2.5 h-2.5 bg-[#F59E0B] rounded-full" />
        <h3 className="text-sm font-bold text-[#111827] tracking-tight">
          Key Suggestions & Actionable Recommendations
        </h3>
      </div>

      {suggestions.length > 0 ? (
        <ul className="text-sm text-[#6B7280] space-y-3 list-none">
          {suggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-2.5 leading-relaxed">
              <span className="text-[#F59E0B] font-bold select-none shrink-0">&bull;</span>
              <span>{suggestion}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center justify-center py-8 text-center text-gray-400 my-auto">
          <CheckSquare className="h-5 w-5 text-gray-300 mb-1" />
          <p className="text-xs">No improvements needed. Your resume is highly optimized!</p>
        </div>
      )}
    </div>
  );
};
