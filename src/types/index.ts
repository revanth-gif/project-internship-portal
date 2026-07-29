export type UserRole = 'student' | 'faculty' | 'placement' | 'admin' | 'company_verifier';

export type ApplicationStage = 
  | 'Submitted' 
  | 'Under Review' 
  | 'Approved' 
  | 'Rejected' 
  | 'Offer Released' 
  | 'Internship Active' 
  | 'Completed';

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  verified: boolean;
  credentialUrl?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone: string;
  department: string; // CS, DS, ECE, ME, BA, CE
  academicYear: string;
  cgpa: number;
  skills: string[];
  resumeUrl?: string;
  portfolioUrl?: string;
  transcriptUrl?: string;
  certifications: Certification[];
  completionPercentage: number;
  careerGoal: string;
}

export interface Internship {
  id: string;
  title: string;
  companyName: string;
  companyId: string;
  location: string;
  type: 'Remote' | 'On-site' | 'Hybrid';
  stipend: string;
  duration: string;
  requiredSkills: string[];
  description: string;
  department: string;
  deadline: string;
  status: 'active' | 'closed';
  authenticityScore: number; // 0 - 100
  verifiedCompany: boolean;
  matchScore?: number;
}

export interface WeeklyLog {
  id: string;
  weekNumber: number;
  startDate: string;
  endDate: string;
  hoursWorked: number;
  tasksCompleted: string;
  keyLearnings: string;
  githubUrl?: string;
  screenshotUrl?: string;
  submittedDate: string;
  status: 'Pending' | 'Approved' | 'Changes Requested';
  aiQualityScore: number; // 0 - 100
  aiFeedback: string;
  facultyScore?: number;
  facultyFeedback?: string;
}

export interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  completed: boolean;
  current: boolean;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  department: string;
  internshipId: string;
  internshipTitle: string;
  companyName: string;
  appliedDate: string;
  stage: ApplicationStage;
  healthScore: number; // 0 - 100
  offerLetterUrl?: string;
  verificationStatus: 'Pending' | 'Verified' | 'Flagged';
  weeklyLogs: WeeklyLog[];
  timeline: TimelineEvent[];
}

export interface CompanyVerificationRequest {
  id: string;
  token: string;
  companyName: string;
  companyEmail: string;
  studentName: string;
  studentId: string;
  internshipTitle: string;
  status: 'Pending_Company_Action' | 'Offer_Verified' | 'Evaluation_Submitted' | 'Rejected';
  registrationNumber: string;
  isBlacklisted: boolean;
  verificationScore: number;
  offerLetterFile?: string;
  completionLetterFile?: string;
  supervisorRating?: number;
  supervisorFeedback?: string;
  createdAt: string;
}

export interface RiskAlert {
  id: string;
  studentId: string;
  studentName: string;
  department: string;
  riskScore: number; // 0 - 100
  riskLevel: 'High' | 'Medium' | 'Low';
  reasons: string[];
  suggestedIntervention: string;
  lastActivityDate: string;
}

export interface Certificate {
  id: string;
  serialNumber: string;
  studentId: string;
  studentName: string;
  internshipTitle: string;
  companyName: string;
  issueDate: string;
  duration: string;
  blockchainHash: string;
  qrCodeUrl: string;
  verified: boolean;
}

export interface CompanyEntry {
  id: string;
  name: string;
  registrationNo: string;
  status: 'Verified' | 'Blacklisted' | 'Suspended' | 'Under Review';
  complaintsCount: number;
  historicalApprovalRate: number;
  trustScore: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'reminder' | 'verification' | 'approval' | 'risk' | 'system';
  read: boolean;
  channel: 'Email' | 'SMS' | 'Push';
}

export interface SkillGapItem {
  skill: string;
  requiredFor: string;
  currentLevel: 'Missing' | 'Beginner' | 'Intermediate' | 'Proficient';
  recommendedCourse: string;
  estimatedTimeHours: number;
  learningResourceUrl: string;
}
