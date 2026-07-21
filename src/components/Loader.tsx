import React, { useEffect, useState } from 'react';
import { Search, Brain, ShieldCheck, ClipboardCheck } from 'lucide-react';

const MESSAGES = [
  { text: 'Extracting clean document text from resume...', icon: Search },
  { text: 'Mapping job requirements and keywords...', icon: Brain },
  { text: 'Evaluating semantic skills alignment...', icon: ShieldCheck },
  { text: 'Running professional ATS parser simulator...', icon: ClipboardCheck },
];

export const Loader: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % MESSAGES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const CurrentIcon = MESSAGES[index].icon;

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center animate-fade-in" id="loader-wrapper">
      <div className="relative mb-6">
        {/* Outer pulse rings */}
        <div className="absolute inset-0 rounded-full bg-gray-100 animate-ping opacity-60 scale-110" />
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gray-900 text-white shadow-md">
          <CurrentIcon className="h-6 w-6 animate-pulse transition-all duration-300" />
        </div>
      </div>

      <h3 className="font-sans text-lg font-bold tracking-tight text-gray-900 mb-1.5">
        Analyzing Document Compatibility
      </h3>
      
      {/* Cycling descriptive messages */}
      <div className="h-6 overflow-hidden">
        <p className="font-sans text-sm text-gray-500 animate-slide-up" key={index}>
          {MESSAGES[index].text}
        </p>
      </div>

      <div className="mt-6 w-48 h-1 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full bg-gray-900 rounded-full animate-progress" />
      </div>

      <style>{`
        @keyframes progress {
          0% { width: 0%; transform: translateX(-20%); }
          50% { width: 50%; }
          100% { width: 100%; transform: translateX(100%); }
        }
        .animate-progress {
          animation: progress 2.2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};
