import express from 'express';
import cors from 'cors';
import analyzeRoutes from './routes/analyzeRoutes';

const app = express();

// Standard middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Register API routes
app.use('/api', analyzeRoutes);

export default app;
