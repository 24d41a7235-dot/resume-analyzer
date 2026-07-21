import { Router } from 'express';
import { upload } from '../middleware/upload';
import { analyzeResume } from '../controllers/analyzeController';

const router = Router();

// POST /api/analyze - Accepts 'resume' file and 'jobDescription' field
router.post('/analyze', upload.single('resume'), analyzeResume);

export default router;
