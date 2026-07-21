/**
 * Constructs a structured ATS-recruiter hybrid analysis prompt.
 */
export function buildAnalyzePrompt(resumeText: string, jobDescriptionText: string): string {
  return `You are a world-class ATS (Applicant Tracking System) Expert, an elite HR Recruiter, an expert Technical Interviewer, and an experienced Resume Reviewer. Your task is to perform an extremely thorough, precise, and professional analysis comparing the candidate's Resume with the provided Job Description.

Analyze the resume for key skill matching, formatting compliance, formatting errors, critical gaps, missing keywords, and general match quality.

Resume Text:
"""
${resumeText}
"""

Job Description Text:
"""
${jobDescriptionText}
"""

You MUST evaluate the match and return a strict JSON response conforming to the exact schema specified in the request. Do not include any markdown styling like \`\`\`json or \`\`\` wrappers. Return ONLY valid, parseable JSON.

The response JSON must conform to the following schema:
{
  "score": <number from 0 to 100 representing overall suitability and match percentage>,
  "atsScore": <number from 0 to 100 representing formatting quality, key sections found, spelling correctness, and general ATS system-friendliness>,
  "matchedSkills": [<array of strings of skills/keywords found in both the resume and the job description>],
  "missingSkills": [<array of strings of critical skills/keywords that are in the job description but missing from the resume>],
  "strengths": [<array of strings of key achievements, strong experience points, or notable highlights found in the resume matching the job specification>],
  "weaknesses": [<array of strings of experience gaps, weak formatting elements, or insufficient detail areas compared to the job description>],
  "suggestions": [<array of strings of highly specific, actionable, and professional ATS-optimized recommendations to improve the resume>],
  "summary": <a professional, highly tailored summary of the match, detailing overall suitability, specific recommendations, and interview viability>
}`;
}
