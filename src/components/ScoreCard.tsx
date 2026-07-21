import React from 'react';

interface ScoreCardProps {
  score: number;
  atsScore: number;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({ score, atsScore }) => {
  // Determine match label & colors
  const getMatchLabel = (val: number) => {
    if (val >= 85) return { label: 'Excellent', color: '#22C55E', textClass: 'text-green-600', bgClass: 'bg-green-50 text-green-600' };
    if (val >= 70) return { label: 'Good Match', color: '#F59E0B', textClass: 'text-amber-600', bgClass: 'bg-amber-50 text-amber-600' };
    return { label: 'Needs Improvement', color: '#EF4444', textClass: 'text-red-600', bgClass: 'bg-red-50 text-red-600' };
  };

  const getATSLabel = (val: number) => {
    if (val >= 85) return { label: 'Highly Optimized', color: 'bg-[#22C55E]', text: 'text-[#22C55E]', bg: 'bg-green-50/70 text-[#22C55E]' };
    if (val >= 70) return { label: 'Moderate Layout', color: 'bg-[#F59E0B]', text: 'text-[#F59E0B]', bg: 'bg-amber-50/70 text-[#F59E0B]' };
    return { label: 'Critical Errors', color: 'bg-[#EF4444]', text: 'text-[#EF4444]', bg: 'bg-red-50/70 text-[#EF4444]' };
  };

  const overall = getMatchLabel(score);
  const ats = getATSLabel(atsScore);

  // Circle dimensions
  const radius = 70;
  const circumference = 2 * Math.PI * radius; // 439.82 -> ~440
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col gap-6" id="scores-container">
      {/* Overall Match Score Card (Circular) */}
      <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-xs flex flex-col items-center justify-center text-center">
        <h3 className="text-[11px] font-bold text-[#6B7280] uppercase tracking-widest mb-6">
          Overall Match Score
        </h3>
        
        <div className="relative w-40 h-40 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#F3F4F6"
              strokeWidth="11"
              fill="transparent"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={overall.color}
              strokeWidth="11"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-bold tracking-tighter text-[#111827]">
              {score}%
            </span>
            <span className="text-[9px] text-[#6B7280] font-bold uppercase tracking-wider mt-0.5">
              {overall.label}
            </span>
          </div>
        </div>
      </div>

      {/* ATS Compatibility Card (Linear Progress) */}
      <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-xs">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-bold text-[#111827] tracking-tight">
            ATS Compatibility
          </h3>
          <span className={`text-xs font-bold px-2.5 py-1 rounded-md font-mono ${ats.bg}`}>
            {atsScore}/100
          </span>
        </div>

        <div className="w-full bg-[#F3F4F6] h-2.5 rounded-full overflow-hidden">
          <div
            className={`${ats.color} h-full rounded-full transition-all duration-1000 ease-out`}
            style={{ width: `${atsScore}%` }}
          />
        </div>

        <p className="mt-4 text-xs text-[#6B7280] leading-relaxed">
          {atsScore >= 85
            ? 'The resume structure is highly optimized for modern parsing algorithms with excellent text hierarchy and formatting compliance.'
            : atsScore >= 70
            ? 'The layout has basic ATS readability. Consider simplifying table cells, complex columns, or customized divider icons.'
            : 'Critical issues detected. Major visual styling, unparseable elements, or missing headings are obstructing standard recruiter filters.'}
        </p>
      </div>
    </div>
  );
};
