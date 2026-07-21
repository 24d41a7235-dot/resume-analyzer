import path from 'path';
import { createServer as createViteServer } from 'vite';
import app from './src/appServer';

const PORT = 3000;

async function startServer() {
  // Handle API routes via our Express app, then let Vite handle web asset routing
  if (process.env.NODE_ENV !== 'production') {
    console.log('[Resume Analyzer] Integrating Vite Dev Server middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('[Resume Analyzer] Serving production build static files...');
    const distPath = path.join(process.cwd(), 'dist');
    app.use(app.get('env') === 'production' ? (req, res, next) => next() : (req, res, next) => next());
    app.use(app.get('env') === 'production' ? (req, res, next) => next() : (req, res, next) => next());
    
    app.use(path.posix.join('/', ''), app.get('env') === 'production' ? (req, res, next) => next() : (req, res, next) => next());
    // Serve build directory
    app.use(path.posix.join('/', ''), (req, res, next) => {
      next();
    });
    // Static middleware
    app.use(app.get('env') === 'production' ? (req, res, next) => next() : (req, res, next) => next());
    
    const serveStatic = (await import('express')).static(distPath);
    app.use(serveStatic);
    
    // SPA Routing Fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Resume Analyzer] Full-stack application running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('[Resume Analyzer] Failed to start server:', error);
});
