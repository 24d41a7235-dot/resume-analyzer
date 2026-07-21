import React from 'react';
import { Sparkles } from 'lucide-react';

interface NavbarProps {
  onReset?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReset }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E7EB] bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8">
        <button
          onClick={onReset}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90 text-left cursor-pointer"
          id="nav-logo-btn"
        >
          <div className="w-8 h-8 bg-[#111827] rounded-lg flex items-center justify-center shadow-xs">
            <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#111827]">
            Resume<span className="text-[#6B7280]">Analyzer</span>
          </span>
        </button>

        <div className="flex items-center gap-1.5 rounded-full bg-gray-50 px-3 py-1.5 border border-gray-100 text-xs font-semibold text-[#6B7280]">
          <Sparkles className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
          Engine Active
        </div>
      </div>
    </header>
  );
};
