import { Request, Response } from 'express';
import { AIService } from '../services/aiService.js';
import { generateCertificatePDFBuffer } from '../utils/pdfGenerator.js';
import { runDeadlineChecks } from '../cron/deadlineCron.js';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt.js';
import { StorageService } from '../services/storageService.js';
import { AnalyticsService } from '../services/analyticsService.js';

export class ApiController {
  
  // Auth: Login
  static async login(req: Request, res: Response) {
    const { email, password } = req.body;
    const accessToken = generateAccessToken({ userId: 'USR-101', email: email || 'alex@uni.edu', role: 'STUDENT' });
    const refreshToken = generateRefreshToken({ userId: 'USR-101', email: email || 'alex@uni.edu', role: 'STUDENT' });

    res.json({
      success: true,
      data: {
        token: accessToken,
        refreshToken,
        user: { id: 'USR-101', email, role: 'STUDENT', name: 'Alex Rivera' }
      }
    });
  }

  // AI: Resume Analysis
  static async analyzeResume(req: Request, res: Response) {
    const { resumeText, targetRole } = req.body;
    const result = await AIService.analyzeResume(resumeText || 'Alex Rivera fullstack engineer resume text...', targetRole || 'AI Full-Stack Engineering Intern');
    res.json({ success: true, data: result });
  }

  // AI: Skill Gap Detection
  static async detectSkillGap(req: Request, res: Response) {
    const { studentSkills, requiredSkills, roleTitle } = req.body;
    const result = await AIService.detectSkillGap(
      studentSkills || ['React', 'TypeScript', 'Node.js'],
      requiredSkills || ['React', 'TypeScript', 'OpenAI API', 'Vector Databases'],
      roleTitle || 'AI Developer'
    );
    res.json({ success: true, data: result });
  }

  // AI: Weekly Report Review
  static async evaluateWeeklyReport(req: Request, res: Response) {
    const { tasks, learnings, githubUrl } = req.body;
    const result = await AIService.evaluateWeeklyReport(tasks || '', learnings || '', githubUrl);
    res.json({ success: true, data: result });
  }

  // AI: Command Center Strategic Insights
  static async getCommandCenterInsights(req: Request, res: Response) {
    const insights = await AIService.generateCommandCenterInsights([], []);
    res.json({ success: true, data: insights });
  }

  // Admin Internship Command Center Data
  static async getCommandCenterData(req: Request, res: Response) {
    const insights = await AIService.generateCommandCenterInsights([], []);
    
    res.json({
      success: true,
      data: {
        pipeline: [
          { stage: 'Submitted', count: 14 },
          { stage: 'Under Review', count: 9 },
          { stage: 'Approved', count: 28 },
          { stage: 'Offer Released', count: 19 },
          { stage: 'Internship Active', count: 42 },
          { stage: 'Completed', count: 24 }
        ],
        studentsAtRiskCount: 3,
        pendingFacultyApprovalsCount: 5,
        upcomingEvaluations30DaysCount: 12,
        completionHeatmap: [
          { department: 'Computer Science', active: 42, completed: 38, completionRate: 90 },
          { department: 'Data Science & AI', active: 30, completed: 26, completionRate: 86 },
          { department: 'ECE', active: 25, completed: 19, completionRate: 76 },
          { department: 'Mechanical Engineering', active: 20, completed: 19, completionRate: 95 },
          { department: 'Business Analytics', active: 18, completed: 15, completionRate: 83 }
        ],
        aiInsights: insights
      }
    });
  }

  // File Upload Endpoint
  static async uploadFile(req: Request, res: Response) {
    const { fileName, fileSize, category } = req.body;
    const validation = StorageService.validateFile(fileName || 'document.pdf', fileSize || 1024 * 1024);

    if (!validation.valid) {
      return res.status(400).json({ success: false, message: validation.error });
    }

    const fileUrl = StorageService.uploadFile(fileName || 'document.pdf', category || 'resumes');
    res.json({ success: true, fileUrl, message: 'File validated and uploaded to Cloudinary storage' });
  }

  // Export Analytics CSV Endpoint
  static async exportAnalyticsCSV(req: Request, res: Response) {
    const sampleData = [
      { department: 'Computer Science', active: 42, placed: 38, conversion: 90 },
      { department: 'Data Science & AI', active: 30, placed: 26, conversion: 86 },
      { department: 'Electrical Engineering', active: 25, placed: 19, conversion: 76 },
      { department: 'Mechanical Engineering', active: 20, placed: 19, conversion: 95 }
    ];

    const csvContent = AnalyticsService.generateDepartmentCSV(sampleData);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=Department_Analytics_Export.csv');
    res.send(csvContent);
  }

  // Certificates: Generate & Download PDF
  static async generateCertificatePDF(req: Request, res: Response) {
    const { studentName, internshipTitle, companyName, duration, serialNumber } = req.body;
    
    const certData = {
      serialNumber: serialNumber || `INSP-2026-CS-${Math.floor(100000 + Math.random() * 900000)}`,
      studentName: studentName || 'Alex Rivera',
      internshipTitle: internshipTitle || 'AI Full-Stack Engineering Intern',
      companyName: companyName || 'OpenAI Technologies',
      duration: duration || '12 Weeks (480 Hours)',
      issueDate: new Date().toISOString().split('T')[0]
    };

    const { buffer, hash } = await generateCertificatePDFBuffer(certData);

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Certificate_${certData.serialNumber}.pdf`);
    res.setHeader('X-Blockchain-Hash', hash);
    res.send(buffer);
  }

  // Trigger Notification Cron Runner
  static async triggerNotificationCron(req: Request, res: Response) {
    const alerts = runDeadlineChecks();
    res.json({ success: true, message: 'Constraint 1 Deadline Cron executed successfully', data: alerts });
  }

}
