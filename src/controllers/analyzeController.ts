import { Request, Response } from 'express';
import fs from 'fs';
import { parseResume } from '../services/parserService';
import { analyzeResumeWithAI } from '../services/geminiService';

/**
 * Controller to orchestrate the resume parsing and AI analysis.
 */
export async function analyzeResume(req: Request, res: Response): Promise<void> {
  const file = req.file;
  const { jobDescription } = req.body;

  // Basic validation
  if (!file) {
    res.status(400).json({ error: 'Please upload a resume file (.pdf or .docx).' });
    return;
  }

  if (!jobDescription || jobDescription.trim().length === 0) {
    // Delete file immediately before returning
    if (fs.existsSync(file.path)) {
      try {
        await fs.promises.unlink(file.path);
      } catch (err) {
        console.error('Failed to clean up uploaded file after validation failure:', err);
      }
    }
    res.status(400).json({ error: 'Please provide a job description to analyze against.' });
    return;
  }

  let wasFileDeleted = false;

  try {
    // 1. Extract text content from the file
    const resumeText = await parseResume(file.path);

    if (!resumeText || resumeText.trim().length === 0) {
      throw new Error('Could not extract any readable text from the uploaded document. Please check if the file is empty, encrypted, or password-protected.');
    }

    // 2. Delete the file immediately after parsing is complete
    try {
      await fs.promises.unlink(file.path);
      wasFileDeleted = true;
    } catch (err) {
      console.error('Failed to delete temporary file during standard cleanup:', err);
    }

    // 3. Query Gemini AI with the parsed content and requirements
    const analysisResult = await analyzeResumeWithAI(resumeText, jobDescription);

    // 4. Return successful analysis payload
    res.json(analysisResult);

  } catch (error: any) {
    console.error('Error during resume analysis process:', error);
    res.status(500).json({
      error: error.message || 'An unexpected error occurred while analyzing the document.'
    });
  } finally {
    // Backup safeguard to guarantee file deletion in any failure path
    if (!wasFileDeleted && file && fs.existsSync(file.path)) {
      try {
        await fs.promises.unlink(file.path);
      } catch (err) {
        console.error('Failed to run final cleanup for file:', file.path, err);
      }
    }
  }
}
