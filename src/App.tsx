import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Result } from './pages/Result';
import { Loader } from './components/Loader';
import { ResumeAnalysis } from './types';

type ViewState = 'home' | 'loading' | 'result';

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [result, setResult] = useState<ResumeAnalysis | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState<string>('');

  const handleAnalysisStart = () => {
    setView('loading');
  };

  const handleAnalysisSuccess = (analysisResult: ResumeAnalysis) => {
    setResult(analysisResult);
    setView('result');
  };

  const handleAnalysisError = (err: string) => {
    // Go back to home so they can view and repair errors
    setView('home');
  };

  const handleReset = () => {
    setView('home');
    setResult(null);
    setSelectedFile(null);
    setJobDescription('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FAFB] text-gray-900 selection:bg-gray-900 selection:text-white font-sans antialiased" id="app-root-container">
      {/* Universal navigation */}
      <Navbar onReset={handleReset} />

      {/* Main viewport */}
      <main className="flex-1">
        {view === 'home' && (
          <Home
            onAnalysisStart={handleAnalysisStart}
            onAnalysisSuccess={handleAnalysisSuccess}
            onAnalysisError={handleAnalysisError}
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
            jobDescription={jobDescription}
            setJobDescription={setJobDescription}
          />
        )}

        {view === 'loading' && (
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
            <div className="rounded-2xl border border-gray-150 bg-white p-8 shadow-xs">
              <Loader />
            </div>
          </div>
        )}

        {view === 'result' && result && (
          <Result result={result} onReset={handleReset} />
        )}
      </main>

      {/* Universal branding footer */}
      <Footer />
    </div>
  );
}
