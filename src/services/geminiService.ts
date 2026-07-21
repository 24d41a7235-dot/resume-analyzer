import { GoogleGenAI, Type } from "@google/genai";
import { buildAnalyzePrompt } from "../utils/promptBuilder";
import { ResumeAnalysis } from "../types";

/**
 * Sends extracted resume text and job description to Google's Gemini API
 * to retrieve a structured, professional ATS compatibility analysis.
 */
export async function analyzeResumeWithAI(resumeText: string, jobDescriptionText: string): Promise<ResumeAnalysis> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in the server environment. Please set it in your Secrets or .env file.");
  }

  // Lazy initialize the modern GoogleGenAI client to avoid crashes on module load
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const prompt = buildAnalyzePrompt(resumeText, jobDescriptionText);

  // Call Gemini using the recommended "gemini-3.5-flash" model for optimal reasoning and speed
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: {
            type: Type.INTEGER,
            description: "Match score of the resume against the job description (0 to 100).",
          },
          atsScore: {
            type: Type.INTEGER,
            description: "ATS optimization score representing the technical formatting and parser readability (0 to 100).",
          },
          matchedSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of relevant keywords and skills found in both the resume and the job description.",
          },
          missingSkills: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of key skills or requirements from the job description not present on the resume.",
          },
          strengths: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Key strengths or high-alignment highlights found on the resume.",
          },
          weaknesses: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Critical gaps, weak framing, or missing experiences relative to the job specification.",
          },
          suggestions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "Actionable steps to rewrite or optimize the resume to fit standard ATS parsers.",
          },
          summary: {
            type: Type.STRING,
            description: "A comprehensive, professional summary explaining compatibility, overall recruiter feedback, and interview readiness.",
          },
        },
        required: [
          "score",
          "atsScore",
          "matchedSkills",
          "missingSkills",
          "strengths",
          "weaknesses",
          "suggestions",
          "summary",
        ],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to retrieve a response from the Gemini API.");
  }

  try {
    return JSON.parse(text.trim()) as ResumeAnalysis;
  } catch (err) {
    console.error("Failed to parse Gemini response as JSON. Raw text:", text);
    throw new Error("The AI model returned an invalid or unparseable JSON response.");
  }
}
