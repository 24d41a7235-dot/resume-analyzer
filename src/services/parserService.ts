import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const pdf = require('pdf-parse');
import mammoth from 'mammoth';
import fs from 'fs';

/**
 * Extracts raw text content from PDF or DOCX files.
 * @param filePath Path to the uploaded document on disk
 */
export async function parseResume(filePath: string): Promise<string> {
  const fileBuffer = await fs.promises.readFile(filePath);
  const ext = filePath.split('.').pop()?.toLowerCase();

  if (ext === 'pdf') {
    const parsedData = await pdf(fileBuffer);
    return parsedData.text || '';
  } else if (ext === 'docx') {
    const result = await mammoth.extractRawText({ buffer: fileBuffer });
    return result.value || '';
  } else {
    throw new Error('Unsupported file extension. Only PDF and DOCX files are allowed.');
  }
}
