import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from './config/index.js';
import apiRoutes from './routes/apiRoutes.js';
import { startDeadlineCronJob } from './cron/deadlineCron.js';

const app = express();

// Security & Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: config.corsOrigin, credentials: true }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', serverTime: new Date().toISOString(), system: 'InternSphere AI Enterprise Backend 2.0' });
});

// API Routes
app.use('/api', apiRoutes);

// Start Cron Scheduler for Constraint 1
startDeadlineCronJob();

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

app.listen(config.port, () => {
  console.log(`🚀 [InternSphere AI Server] Enterprise Backend running on http://localhost:${config.port}`);
  console.log(`🛡️ [Constraint 1] Deadline Notification Cron Engine initialized.`);
  console.log(`🛡️ [Constraint 2] Company Verification Engine active.`);
});

export default app;
