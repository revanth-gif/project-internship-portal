import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserRole, 
  StudentProfile, 
  Application, 
  CompanyVerificationRequest, 
  CompanyEntry, 
  RiskAlert, 
  NotificationItem, 
  Certificate,
  WeeklyLog,
  Internship
} from '../types';
import { 
  MOCK_STUDENT, 
  MOCK_APPLICATIONS, 
  MOCK_COMPANY_VERIFICATIONS, 
  MOCK_COMPANIES_DB, 
  MOCK_RISK_ALERTS, 
  MOCK_NOTIFICATIONS, 
  MOCK_CERTIFICATES,
  MOCK_INTERNSHIPS 
} from '../mock/data';
import { ApiClient } from '../services/api';

interface AppContextType {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  student: StudentProfile;
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  internships: Internship[];
  applications: Application[];
  applyForInternship: (internshipId: string) => void;
  addWeeklyLog: (appId: string, log: Omit<WeeklyLog, 'id' | 'status' | 'aiQualityScore' | 'aiFeedback'>) => void;
  approveWeeklyLog: (appId: string, logId: string, facultyScore: number, facultyFeedback: string) => void;
  companyVerifications: CompanyVerificationRequest[];
  activeVerificationToken: string;
  setActiveVerificationToken: (token: string) => void;
  submitCompanyVerification: (tokenId: string, action: 'approve' | 'reject', offerFileName?: string, supervisorRating?: number, supervisorFeedback?: string) => void;
  companiesDb: CompanyEntry[];
  blacklistCompany: (companyId: string) => void;
  verifyCompany: (companyId: string) => void;
  riskAlerts: RiskAlert[];
  dismissRiskAlert: (alertId: string) => void;
  notifications: NotificationItem[];
  markNotificationRead: (notifId: string) => void;
  certificates: Certificate[];
  issueCertificate: (studentName: string, studentId: string, title: string, company: string, duration: string) => Certificate;
  // Mandatory Constraint 1 Notification Engine Trigger
  triggerDeadlineNotifications: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setRole] = useState<UserRole>('student');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [student, setStudent] = useState<StudentProfile>(MOCK_STUDENT);
  const [internships] = useState<Internship[]>(MOCK_INTERNSHIPS);
  const [applications, setApplications] = useState<Application[]>(MOCK_APPLICATIONS);
  const [companyVerifications, setCompanyVerifications] = useState<CompanyVerificationRequest[]>(MOCK_COMPANY_VERIFICATIONS);
  const [activeVerificationToken, setActiveVerificationToken] = useState<string>('token-openai-alex2026');
  const [companiesDb, setCompaniesDb] = useState<CompanyEntry[]>(MOCK_COMPANIES_DB);
  const [riskAlerts, setRiskAlerts] = useState<RiskAlert[]>(MOCK_RISK_ALERTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);
  const [certificates, setCertificates] = useState<Certificate[]>(MOCK_CERTIFICATES);

  // Sync dark class on body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const updateStudentProfile = (updates: Partial<StudentProfile>) => {
    setStudent(prev => {
      const updated = { ...prev, ...updates };
      // Recalculate profile completion percentage
      let score = 40;
      if (updated.resumeUrl) score += 20;
      if (updated.portfolioUrl) score += 15;
      if (updated.transcriptUrl) score += 15;
      if (updated.certifications.length > 0) score += 10;
      updated.completionPercentage = Math.min(100, score);
      return updated;
    });
  };

  const applyForInternship = (internshipId: string) => {
    const internship = internships.find(i => i.id === internshipId);
    if (!internship) return;

    // Constraint 2 check: Verified Company Check
    const compEntry = companiesDb.find(c => c.name.toLowerCase() === internship.companyName.toLowerCase());
    if (compEntry && compEntry.status === 'Blacklisted') {
      alert(`⚠️ Cannot apply: ${internship.companyName} is blacklisted for security compliance!`);
      return;
    }

    const newApp: Application = {
      id: `APP-${Math.floor(1000 + Math.random() * 9000)}`,
      studentId: student.id,
      studentName: student.name,
      department: student.department,
      internshipId: internship.id,
      internshipTitle: internship.title,
      companyName: internship.companyName,
      appliedDate: new Date().toISOString().split('T')[0],
      stage: 'Submitted',
      healthScore: 75,
      verificationStatus: 'Pending',
      weeklyLogs: [],
      timeline: [
        { id: `t-${Date.now()}-1`, title: 'Application Submitted', date: new Date().toISOString().split('T')[0], description: 'Submitted application profile to placement cell.', completed: true, current: true },
        { id: `t-${Date.now()}-2`, title: 'Faculty & Employer Verification', date: 'Pending', description: 'Pending secure token link verification.', completed: false, current: false },
        { id: `t-${Date.now()}-3`, title: 'Internship Active', date: 'Pending', description: 'Weekly logging and attendance.', completed: false, current: false }
      ]
    };

    setApplications(prev => [newApp, ...prev]);

    // Create automatic company verification token
    const newToken = `token-${internship.companyName.toLowerCase().replace(/\s+/g, '')}-${Date.now().toString().slice(-4)}`;
    const newVerifRequest: CompanyVerificationRequest = {
      id: `VERIF-${Math.floor(1000 + Math.random() * 9000)}`,
      token: newToken,
      companyName: internship.companyName,
      companyEmail: `verification@${internship.companyName.toLowerCase().replace(/\s+/g, '')}.com`,
      studentName: student.name,
      studentId: student.id,
      internshipTitle: internship.title,
      status: 'Pending_Company_Action',
      registrationNumber: `REG-${Math.floor(100000 + Math.random() * 900000)}`,
      isBlacklisted: false,
      verificationScore: internship.authenticityScore,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setCompanyVerifications(prev => [newVerifRequest, ...prev]);

    // Send Automated Notification (Constraint 1)
    setNotifications(prev => [
      {
        id: `NOTIF-${Date.now()}`,
        title: '🚀 Application Submitted Successfully',
        message: `Your application for ${internship.title} at ${internship.companyName} has been recorded. Employer verification link generated.`,
        date: 'Just now',
        type: 'system',
        read: false,
        channel: 'Email'
      },
      ...prev
    ]);
  };

  const addWeeklyLog = (appId: string, logData: Omit<WeeklyLog, 'id' | 'status' | 'aiQualityScore' | 'aiFeedback'>) => {
    // AI Report Checker analysis algorithm simulation
    const textLength = logData.tasksCompleted.length + logData.keyLearnings.length;
    let aiScore = 70;
    let aiFeedback = 'Good standard report.';

    if (textLength > 150) {
      aiScore = 94;
      aiFeedback = 'High technical depth detected! Detailed tasks and specific technical learnings identified.';
    } else if (textLength < 50) {
      aiScore = 45;
      aiFeedback = '⚠️ Low quality report detected: Very brief summary provided. Please elaborate on tasks completed.';
    }

    if (logData.githubUrl && logData.githubUrl.includes('github.com')) {
      aiScore = Math.min(100, aiScore + 6);
      aiFeedback += ' GitHub commit URL verified successfully.';
    }

    const newLog: WeeklyLog = {
      ...logData,
      id: `LOG-${Date.now()}`,
      status: 'Pending',
      aiQualityScore: aiScore,
      aiFeedback
    };

    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        const updatedLogs = [...app.weeklyLogs, newLog];
        // recalculate health score
        const avgAiScore = updatedLogs.reduce((acc, l) => acc + l.aiQualityScore, 0) / updatedLogs.length;
        const newHealth = Math.round(Math.min(100, (avgAiScore * 0.7) + (updatedLogs.length * 8)));
        return {
          ...app,
          healthScore: newHealth,
          weeklyLogs: updatedLogs
        };
      }
      return app;
    }));

    // Trigger Notification
    setNotifications(prev => [
      {
        id: `NOTIF-LOG-${Date.now()}`,
        title: `📝 Week ${logData.weekNumber} Log Submitted`,
        message: `AI Quality Score: ${aiScore}%. Sent to Faculty Mentor for final review.`,
        date: 'Just now',
        type: 'approval',
        read: false,
        channel: 'Push'
      },
      ...prev
    ]);
  };

  const approveWeeklyLog = (appId: string, logId: string, facultyScore: number, facultyFeedback: string) => {
    setApplications(prev => prev.map(app => {
      if (app.id === appId) {
        const updatedLogs = app.weeklyLogs.map(log => {
          if (log.id === logId) {
            return {
              ...log,
              status: 'Approved' as const,
              facultyScore,
              facultyFeedback
            };
          }
          return log;
        });
        return {
          ...app,
          weeklyLogs: updatedLogs
        };
      }
      return app;
    }));
  };

  const submitCompanyVerification = (
    tokenId: string, 
    action: 'approve' | 'reject', 
    offerFileName?: string,
    supervisorRating?: number,
    supervisorFeedback?: string
  ) => {
    setCompanyVerifications(prev => prev.map(req => {
      if (req.token === tokenId) {
        return {
          ...req,
          status: action === 'approve' ? 'Offer_Verified' : 'Rejected',
          offerLetterFile: offerFileName || req.offerLetterFile || 'Verified_Employer_Offer.pdf',
          supervisorRating: supervisorRating || 5,
          supervisorFeedback: supervisorFeedback || 'Student verified as authentic hire.'
        };
      }
      return req;
    }));

    // Update corresponding application
    const verif = companyVerifications.find(v => v.token === tokenId);
    if (verif) {
      setApplications(prev => prev.map(app => {
        if (app.studentId === verif.studentId && app.companyName === verif.companyName) {
          const newStage = action === 'approve' ? 'Offer Released' : 'Rejected';
          return {
            ...app,
            stage: newStage,
            verificationStatus: action === 'approve' ? 'Verified' : 'Flagged',
            offerLetterUrl: offerFileName ? `/documents/${offerFileName}` : app.offerLetterUrl
          };
        }
        return app;
      }));
    }
  };

  const blacklistCompany = (companyId: string) => {
    setCompaniesDb(prev => prev.map(c => c.id === companyId ? { ...c, status: 'Blacklisted', trustScore: 0 } : c));
  };

  const verifyCompany = (companyId: string) => {
    setCompaniesDb(prev => prev.map(c => c.id === companyId ? { ...c, status: 'Verified', trustScore: 98 } : c));
  };

  const dismissRiskAlert = (alertId: string) => {
    setRiskAlerts(prev => prev.filter(r => r.id !== alertId));
  };

  const markNotificationRead = (notifId: string) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  const issueCertificate = (studentName: string, studentId: string, title: string, company: string, duration: string): Certificate => {
    const serial = `INSP-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const hash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('');
    const newCert: Certificate = {
      id: `CERT-${Date.now()}`,
      serialNumber: serial,
      studentId,
      studentName,
      internshipTitle: title,
      companyName: company,
      issueDate: new Date().toISOString().split('T')[0],
      duration,
      blockchainHash: hash,
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${serial}`,
      verified: true
    };
    setCertificates(prev => [newCert, ...prev]);
    return newCert;
  };

  // Constraint 1 Engine: Automated Multi-Channel Deadline Reminders
  const triggerDeadlineNotifications = async () => {
    // Invoke Live Backend Express REST API
    await ApiClient.triggerDeadlineCron();

    const reminders: NotificationItem[] = [
      {
        id: `DEADLINE-7D-${Date.now()}`,
        title: '📅 7-Day Deadline Reminder',
        message: 'Upcoming: OpenAI Technologies Internship Final Report due in 7 days.',
        date: 'Scheduled Alert',
        type: 'reminder',
        read: false,
        channel: 'Email'
      },
      {
        id: `DEADLINE-3D-${Date.now()}`,
        title: '⏰ 3-Day Deadline Alert',
        message: 'Action Required: Mid-term evaluation form submission due in 3 days.',
        date: 'Scheduled Alert',
        type: 'reminder',
        read: false,
        channel: 'SMS'
      },
      {
        id: `DEADLINE-1D-${Date.now()}`,
        title: '🚨 1-Day Urgent Deadline Warning',
        message: 'Urgent: Log submission window closes tomorrow at midnight!',
        date: 'Scheduled Alert',
        type: 'reminder',
        read: false,
        channel: 'Push'
      }
    ];

    setNotifications(prev => [...reminders, ...prev]);
  };


  return (
    <AppContext.Provider
      value={{
        currentRole,
        setRole,
        darkMode,
        toggleDarkMode,
        student,
        updateStudentProfile,
        internships,
        applications,
        applyForInternship,
        addWeeklyLog,
        approveWeeklyLog,
        companyVerifications,
        activeVerificationToken,
        setActiveVerificationToken,
        submitCompanyVerification,
        companiesDb,
        blacklistCompany,
        verifyCompany,
        riskAlerts,
        dismissRiskAlert,
        notifications,
        markNotificationRead,
        certificates,
        issueCertificate,
        triggerDeadlineNotifications
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
