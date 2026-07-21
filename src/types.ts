export interface ResumeAnalysis {
  score: number;
  atsScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  summary: string;
}

export interface AnalyzeRequest {
  resume: File;
  jobDescription: string;
}
