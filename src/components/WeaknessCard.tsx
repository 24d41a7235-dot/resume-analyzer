import React from 'react';
import { Sparkles } from 'lucide-react';

interface WeaknessCardProps {
  strengths: string[];
  weaknesses: string[];
}

export const WeaknessCard: React.FC<WeaknessCardProps> = ({ strengths, weaknesses }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="strengths-weaknesses-grid">
      {/* Strengths Column */}
      <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-xs flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-4 flex-shrink-0">
          <div className="w-2.5 h-2.5 bg-[#22C55E] rounded-full" />
          <h3 className="text-sm font-bold text-[#111827] tracking-tight">
            Key Strengths
          </h3>
        </div>

        {strengths.length > 0 ? (
          <ul className="text-sm text-[#6B7280] space-y-3 list-none">
            {strengths.map((strength, index) => (
              <li key={index} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-[#22C55E] font-bold select-none shrink-0">&bull;</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center text-gray-400 my-auto">
            <Sparkles className="h-5 w-5 text-gray-300 mb-1" />
            <p className="text-xs">No explicit strengths identified.</p>
          </div>
        )}
      </div>

      {/* Weaknesses/Gaps Column */}
      <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-xs flex-1 flex flex-col">
        <div className="flex items-center gap-2 mb-4 flex-shrink-0">
          <div className="w-2.5 h-2.5 bg-[#EF4444] rounded-full" />
          <h3 className="text-sm font-bold text-[#111827] tracking-tight">
            Identified Gaps
          </h3>
        </div>

        {weaknesses.length > 0 ? (
          <ul className="text-sm text-[#6B7280] space-y-3 list-none">
            {weaknesses.map((weakness, index) => (
              <li key={index} className="flex items-start gap-2.5 leading-relaxed">
                <span className="text-[#EF4444] font-bold select-none shrink-0">&bull;</span>
                <span>{weakness}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center py-8 text-center text-green-600 my-auto">
            <p className="text-xs font-semibold">Outstanding! No structural gaps found.</p>
          </div>
        )}
      </div>
    </div>
  );
};
