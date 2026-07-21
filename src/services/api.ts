import { ResumeAnalysis } from '../types';

/**
 * Sends the resume file and job description to the backend API for analysis.
 * @param resumeFile The uploaded resume file (PDF or DOCX)
 * @param jobDescription The job description text
 */
export async function analyzeResume(resumeFile: File, jobDescription: string): Promise<ResumeAnalysis> {
  const formData = new FormData();
  formData.append('resume', resumeFile);
  formData.append('jobDescription', jobDescription);

  const response = await fetch('/api/analyze', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    let errorMessage = 'An error occurred while analyzing the resume.';
    try {
      const errorPayload = await response.json();
      if (errorPayload && errorPayload.error) {
        errorMessage = errorPayload.error;
      }
    } catch (parseError) {
      errorMessage = `Server returned status ${response.status}: ${response.statusText}`;
    }
    throw new Error(errorMessage);
  }

  return response.json() as Promise<ResumeAnalysis>;
}
