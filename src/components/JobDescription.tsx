import React from 'react';
import { AlignLeft } from 'lucide-react';

interface JobDescriptionProps {
  value: string;
  onChange: (value: string) => void;
}

export const JobDescription: React.FC<JobDescriptionProps> = ({ value, onChange }) => {
  const charCount = value.length;
  const wordCount = value.trim() === '' ? 0 : value.trim().split(/\s+/).length;

  return (
    <div className="w-full" id="job-desc-container">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-semibold tracking-tight text-gray-900 flex items-center gap-1.5">
          <AlignLeft className="h-4 w-4 text-gray-400" />
          Job Description
        </label>
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-gray-500">
          <span>{wordCount} Words</span>
          <span className="h-3 w-[1px] bg-gray-200" />
          <span>{charCount} Characters</span>
        </div>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the official target job description here..."
          className="min-h-[180px] w-full rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none focus:ring-0 transition-all duration-200 leading-relaxed resize-y"
          id="job-desc-textarea"
        />
      </div>
    </div>
  );
};
