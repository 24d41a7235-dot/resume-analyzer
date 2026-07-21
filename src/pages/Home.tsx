import React, { useState } from 'react';
import { UploadBox } from '../components/UploadBox';
import { JobDescription } from '../components/JobDescription';
import { AnalyzeButton } from '../components/AnalyzeButton';
import { analyzeResume } from '../services/api';
import { ResumeAnalysis } from '../types';
import { ShieldCheck, FileCheck, Award, AlertCircle } from 'lucide-react';

interface HomeProps {
  onAnalysisStart: () => void;
  onAnalysisSuccess: (result: ResumeAnalysis) => void;
  onAnalysisError: (err: string) => void;
  selectedFile: File | null;
  setSelectedFile: (file: File | null) => void;
  jobDescription: string;
  setJobDescription: (jd: string) => void;
}

export const Home: React.FC<HomeProps> = ({
  onAnalysisStart,
  onAnalysisSuccess,
  onAnalysisError,
  selectedFile,
  setSelectedFile,
  jobDescription,
  setJobDescription,
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Please upload your resume first.');
      return;
    }
    if (!jobDescription.trim()) {
      setError('Please enter a target job description.');
      return;
    }

    setError(null);
    setLoading(true);
    onAnalysisStart();

    try {
      const result = await analyzeResume(selectedFile, jobDescription);
      onAnalysisSuccess(result);
    } catch (err: any) {
      const msg = err.message || 'An unexpected error occurred during analysis.';
      setError(msg);
      onAnalysisError(msg);
    } finally {
      setLoading(false);
    }
  };

  const isButtonDisabled = !selectedFile || !jobDescription.trim();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12 animate-fade-in" id="home-view">
      <div className="text-center mb-10">
        <h2 className="font-sans text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl leading-tight">
          Analyze Resume Compliance
        </h2>
        <p className="mt-3 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Compare your resume with a specific job description instantly using our advanced, AI-powered ATS analyzer. Extract matching metrics, locate missing keywords, and view professional recommendations.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-8 shadow-xs space-y-6 sm:space-y-8">
        <UploadBox selectedFile={selectedFile} onFileSelect={setSelectedFile} />
        
        <JobDescription value={jobDescription} onChange={setJobDescription} />

        {error && (
          <div className="flex items-start gap-2.5 rounded-xl bg-red-50/70 border border-red-100 p-4 text-sm text-red-800 animate-slide-up">
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-500" />
            <div className="font-medium">{error}</div>
          </div>
        )}

        <div className="pt-2">
          <AnalyzeButton
            onClick={handleAnalyze}
            disabled={isButtonDisabled}
            isLoading={loading}
          />
        </div>
      </div>

      {/* Trust & Features Section */}
      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="flex items-start gap-3 p-4 rounded-xl border border-gray-150 bg-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-900 border border-gray-200">
            <ShieldCheck className="h-5 w-5 text-gray-600" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-950">100% Private</h4>
            <p className="mt-1 text-xs text-gray-500 leading-relaxed">
              Your resume files exist purely in memory during analysis, and are deleted immediately after parsing.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-xl border border-gray-150 bg-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-900 border border-gray-200">
            <FileCheck className="h-5 w-5 text-gray-600" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-950">ATS Score Compatibility</h4>
            <p className="mt-1 text-xs text-gray-500 leading-relaxed">
              Checks format layouts, text hierarchies, key headings, and styling elements against standard applicant trackers.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-xl border border-gray-150 bg-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-50 text-gray-900 border border-gray-200">
            <Award className="h-5 w-5 text-gray-600" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-gray-950">Intelligent Insights</h4>
            <p className="mt-1 text-xs text-gray-500 leading-relaxed">
              Recruiter-designed feedback that highlights concrete gaps and teaches you how to format bullet points.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
