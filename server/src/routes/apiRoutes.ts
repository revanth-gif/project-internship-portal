import { Router } from 'express';
import { ApiController } from '../controllers/apiController.js';

const router = Router();

// Authentication
router.post('/auth/login', ApiController.login);

// AI Endpoints
router.post('/ai/analyze-resume', ApiController.analyzeResume);
router.post('/ai/skill-gap', ApiController.detectSkillGap);
router.post('/ai/evaluate-report', ApiController.evaluateWeeklyReport);
router.get('/ai/command-insights', ApiController.getCommandCenterInsights);

// Admin Internship Command Center
router.get('/command-center', ApiController.getCommandCenterData);

// Storage & Analytics Exports
router.post('/storage/upload', ApiController.uploadFile);
router.get('/analytics/export-csv', ApiController.exportAnalyticsCSV);

// Certificate PDF Generation
router.post('/certificates/generate-pdf', ApiController.generateCertificatePDF);

// Notification Cron Runner (Constraint 1)
router.post('/notifications/trigger-cron', ApiController.triggerNotificationCron);

export default router;
