import React from 'react';
import { Sparkles, Check, AlertCircle } from 'lucide-react';

interface SkillMatchProps {
  matchedSkills: string[];
  missingSkills: string[];
}

export const SkillMatch: React.FC<SkillMatchProps> = ({ matchedSkills, missingSkills }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="skills-match-grid">
      {/* Matched Skills Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-xs flex flex-col h-[280px]">
        <div className="flex justify-between items-center mb-4 flex-shrink-0">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280]">
            Matched Skills
          </h3>
          <span className="px-2.5 py-1 bg-green-50 text-[#22C55E] text-[10px] font-bold rounded-md font-mono border border-green-100/50">
            {matchedSkills.length} FOUND
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 flex flex-wrap content-start gap-2 scrollbar-thin">
          {matchedSkills.length > 0 ? (
            matchedSkills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-green-50 text-[#22C55E] text-xs font-semibold rounded-lg border border-green-100 flex items-center gap-1 hover:bg-green-100/40 transition-colors"
              >
                <Check className="h-3.5 w-3.5 shrink-0" />
                {skill}
              </span>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full text-center text-[#6B7280]">
              <Sparkles className="h-6 w-6 text-gray-300 mb-2 animate-pulse" />
              <p className="text-xs">No explicit matching keywords identified.</p>
            </div>
          )}
        </div>
      </div>

      {/* Missing Skills Card */}
      <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-xs flex flex-col h-[280px]">
        <div className="flex justify-between items-center mb-4 flex-shrink-0">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280]">
            Missing Skills
          </h3>
          <span className="px-2.5 py-1 bg-red-50 text-[#EF4444] text-[10px] font-bold rounded-md font-mono border border-red-100/50">
            {missingSkills.length} MISSING
          </span>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 flex flex-wrap content-start gap-2 scrollbar-thin">
          {missingSkills.length > 0 ? (
            missingSkills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-red-50 text-[#EF4444] text-xs font-semibold rounded-lg border border-red-100 flex items-center gap-1 hover:bg-red-100/40 transition-colors"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {skill}
              </span>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center w-full h-full text-center text-green-600">
              <Check className="h-6 w-6 mb-2" />
              <p className="text-xs font-medium">Amazing! No missing core keywords.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
