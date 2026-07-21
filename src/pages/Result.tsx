import React, { useState } from 'react';
import { ScoreCard } from '../components/ScoreCard';
import { SkillMatch } from '../components/SkillMatch';
import { WeaknessCard } from '../components/WeaknessCard';
import { Suggestions } from '../components/Suggestions';
import { ResumeAnalysis } from '../types';
import { ArrowLeft, Copy, Check, Download } from 'lucide-react';

interface ResultProps {
  result: ResumeAnalysis;
  onReset: () => void;
}

export const Result: React.FC<ResultProps> = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = `Resume Analysis Results:
Match Score: ${result.score}%
ATS Score: ${result.atsScore}%

Summary:
${result.summary}

Matched Skills:
${result.matchedSkills.join(', ')}

Missing Skills:
${result.missingSkills.join(', ')}

Strengths:
- ${result.strengths.join('\n- ')}

Weaknesses:
- ${result.weaknesses.join('\n- ')}

Actionable Suggestions:
- ${result.suggestions.join('\n- ')}`;

    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy text:', err);
      });
  };

  const handleDownload = () => {
    const dataStr = JSON.stringify(result, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

    const exportFileDefaultName = `resume_analysis_${Date.now()}.json`;

    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    linkElement.remove();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in" id="results-view">
      {/* Top Header Row */}
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-6 mb-8">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-semibold text-[#6B7280] hover:text-[#111827] transition-all hover:bg-gray-50 cursor-pointer"
          id="back-to-home-btn"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>New Scan</span>
        </button>

        <h2 className="hidden md:block font-sans text-lg font-bold tracking-tight text-gray-900">
          Analysis Results Dashboard
        </h2>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
            Secure Session
          </span>
        </div>
      </div>

      {/* 12-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (Aside) - Score & Secondary metrics (col-span-4) */}
        <aside className="lg:col-span-4 flex flex-col gap-6">
          <ScoreCard score={result.score} atsScore={result.atsScore} />
          
          {/* Export / Quick Actions panel inside sidebar */}
          <div className="bg-white rounded-2xl p-5 border border-[#E5E7EB] shadow-xs flex flex-col gap-3">
            <h4 className="text-xs font-bold text-[#6B7280] uppercase tracking-widest border-b border-gray-100 pb-2 mb-1">
              Actions
            </h4>
            
            <div className="flex gap-3">
              <button
                onClick={handleCopy}
                className="flex-1 bg-white border border-[#E5E7EB] p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
                id="copy-analysis-btn"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-green-600 animate-scale-up" />
                    <span className="text-green-700 font-bold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-gray-400" />
                    <span>Copy JSON</span>
                  </>
                )}
              </button>

              <button
                onClick={handleDownload}
                className="flex-1 bg-[#111827] text-white p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold hover:bg-black transition-all shadow-xs cursor-pointer"
                id="download-json-btn"
              >
                <Download className="h-4 w-4 text-gray-300" />
                <span>Download Report</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Right Column (Main) - Summary, Skills, Strengths, Suggestions (col-span-8) */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Executive Professional Summary Card */}
          <div className="bg-white rounded-2xl p-7 border border-[#E5E7EB] shadow-xs">
            <h2 className="text-xl font-bold mb-3 tracking-tight text-[#111827]">
              Professional Summary
            </h2>
            <p className="text-[#6B7280] text-[15px] leading-relaxed whitespace-pre-wrap">
              {result.summary}
            </p>
          </div>

          {/* Matched vs Missing Skills Grid */}
          <SkillMatch matchedSkills={result.matchedSkills} missingSkills={result.missingSkills} />

          {/* Strengths vs Weaknesses (Gaps) */}
          <WeaknessCard strengths={result.strengths} weaknesses={result.weaknesses} />

          {/* Actionable Recommendations */}
          <Suggestions suggestions={result.suggestions} />

        </section>
      </div>
    </div>
  );
};
