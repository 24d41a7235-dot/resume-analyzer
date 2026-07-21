import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-gray-100 bg-white py-6" id="app-footer">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-sans text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Resume Analyzer. All rights reserved. 
        </p>
        <p className="font-mono text-[9px] uppercase tracking-widest text-gray-300 mt-1">
          ATS Matching Engine &bull; Private &bull; Secure
        </p>
      </div>
    </footer>
  );
};
