import { 
  StudentProfile, 
  Internship, 
  Application, 
  CompanyVerificationRequest, 
  RiskAlert, 
  Certificate, 
  CompanyEntry, 
  NotificationItem,
  SkillGapItem
} from '../types';

export const MOCK_STUDENT: StudentProfile = {
  id: 'STU-2026-884',
  name: 'Alex Rivera',
  email: 'alex.rivera@university.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
  phone: '+1 (555) 382-9102',
  department: 'Computer Science',
  academicYear: 'Final Year (2026)',
  cgpa: 3.88,
  skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'Git'],
  resumeUrl: '/documents/Alex_Rivera_Resume.pdf',
  portfolioUrl: 'https://alexrivera.dev',
  transcriptUrl: '/documents/Official_Transcript_2026.pdf',
  certifications: [
    {
      id: 'CERT-101',
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: 'Jan 2026',
      verified: true,
      credentialUrl: 'https://aws.amazon.com/verify/101928'
    },
    {
      id: 'CERT-102',
      title: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      date: 'Nov 2025',
      verified: true,
      credentialUrl: 'https://coursera.org/verify/META994'
    }
  ],
  completionPercentage: 88,
  careerGoal: 'Full-Stack Software Engineer & AI Systems Developer'
};

export const MOCK_DEPARTMENTS = [
  'Computer Science',
  'Data Science & AI',
  'Electrical & Computer Engineering',
  'Mechanical Engineering',
  'Business Analytics',
  'Civil Engineering'
];

export const MOCK_INTERNSHIPS: Internship[] = [
  {
    id: 'INT-801',
    title: 'AI Full-Stack Engineering Intern',
    companyName: 'OpenAI Technologies',
    companyId: 'COMP-101',
    location: 'San Francisco, CA (Hybrid)',
    type: 'Hybrid',
    stipend: '$4,800 / month',
    duration: '12 Weeks',
    requiredSkills: ['React', 'TypeScript', 'Node.js', 'Python', 'OpenAI API', 'Vector Databases', 'Docker'],
    description: 'Work directly with our application engineering team building modern user interfaces for next-generation frontier AI models and real-time agent workflows.',
    department: 'Computer Science',
    deadline: '2026-08-15',
    status: 'active',
    authenticityScore: 98,
    verifiedCompany: true,
    matchScore: 92
  },
  {
    id: 'INT-802',
    title: 'Frontend React Developer Intern',
    companyName: 'Stripe Payments',
    companyId: 'COMP-102',
    location: 'Remote',
    type: 'Remote',
    stipend: '$4,200 / month',
    duration: '10 Weeks',
    requiredSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Web Performance', 'GraphQL'],
    description: 'Help build scalable, ultra-fast merchant dashboard components with a focus on accessible, responsive web interfaces and micro-animations.',
    department: 'Computer Science',
    deadline: '2026-08-20',
    status: 'active',
    authenticityScore: 96,
    verifiedCompany: true,
    matchScore: 89
  },
  {
    id: 'INT-803',
    title: 'Data Science & Machine Learning Intern',
    companyName: 'Databricks Cloud',
    companyId: 'COMP-103',
    location: 'Seattle, WA',
    type: 'On-site',
    stipend: '$4,500 / month',
    duration: '12 Weeks',
    requiredSkills: ['Python', 'PyTorch', 'SQL', 'Spark', 'Machine Learning', 'Data Pipelines'],
    description: 'Construct automated data pipelines and model evaluation suites for enterprise LLM workloads and automated predictive analytics.',
    department: 'Data Science & AI',
    deadline: '2026-08-10',
    status: 'active',
    authenticityScore: 97,
    verifiedCompany: true,
    matchScore: 78
  },
  {
    id: 'INT-804',
    title: 'Cloud DevOps & Systems Intern',
    companyName: 'Microsoft Azure',
    companyId: 'COMP-104',
    location: 'Redmond, WA',
    type: 'Hybrid',
    stipend: '$4,600 / month',
    duration: '12 Weeks',
    requiredSkills: ['Kubernetes', 'Docker', 'Go', 'Terraform', 'Azure SDK', 'CI/CD'],
    description: 'Optimize high-throughput microservice infrastructure, CI/CD pipelines, and cloud observability metrics across global datacenters.',
    department: 'Electrical & Computer Engineering',
    deadline: '2026-08-25',
    status: 'active',
    authenticityScore: 99,
    verifiedCompany: true,
    matchScore: 65
  },
  {
    id: 'INT-805',
    title: 'Business Intelligence & Operations Intern',
    companyName: 'Snowflake Inc.',
    companyId: 'COMP-105',
    location: 'Remote',
    type: 'Remote',
    stipend: '$3,800 / month',
    duration: '10 Weeks',
    requiredSkills: ['SQL', 'Tableau', 'Python', 'Financial Modeling', 'ETL'],
    description: 'Analyze real-time enterprise metrics, construct C-suite analytics dashboards, and optimize customer acquisition analytics.',
    department: 'Business Analytics',
    deadline: '2026-08-30',
    status: 'active',
    authenticityScore: 95,
    verifiedCompany: true,
    matchScore: 70
  }
];

export const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'APP-9901',
    studentId: 'STU-2026-884',
    studentName: 'Alex Rivera',
    department: 'Computer Science',
    internshipId: 'INT-801',
    internshipTitle: 'AI Full-Stack Engineering Intern',
    companyName: 'OpenAI Technologies',
    appliedDate: '2026-06-01',
    stage: 'Internship Active',
    healthScore: 94,
    offerLetterUrl: '/documents/OpenAI_Offer_Letter_Signed.pdf',
    verificationStatus: 'Verified',
    weeklyLogs: [
      {
        id: 'LOG-1',
        weekNumber: 1,
        startDate: '2026-06-08',
        endDate: '2026-06-14',
        hoursWorked: 40,
        tasksCompleted: 'Configured local dev environment, integrated OpenAI API streaming hooks, fixed layout bugs in student drawer.',
        keyLearnings: 'Mastered SSE (Server-Sent Events) streaming, learned project code structure, built reusable React components.',
        githubUrl: 'https://github.com/alexrivera/ai-dashboard/commit/a8f199',
        screenshotUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
        submittedDate: '2026-06-15',
        status: 'Approved',
        aiQualityScore: 95,
        aiFeedback: 'Excellent detail provided! High technical relevance, valid GitHub commit verified, clear weekly progress.',
        facultyScore: 96,
        facultyFeedback: 'Great start Alex. Very thorough technical reflection.'
      },
      {
        id: 'LOG-2',
        weekNumber: 2,
        startDate: '2026-06-15',
        endDate: '2026-06-21',
        hoursWorked: 40,
        tasksCompleted: 'Built vector search indexing pipeline for PDF document parsing. Added automated unit tests with Jest.',
        keyLearnings: 'Understood cosine similarity in Pinecone DB, handled chunking strategies, optimized database query speed.',
        githubUrl: 'https://github.com/alexrivera/ai-dashboard/commit/b77201',
        screenshotUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
        submittedDate: '2026-06-22',
        status: 'Approved',
        aiQualityScore: 92,
        aiFeedback: 'Strong report. Code link active, tasks clearly mapped to core competencies.',
        facultyScore: 94,
        facultyFeedback: 'Good vector DB application. Keep up the high standard.'
      },
      {
        id: 'LOG-3',
        weekNumber: 3,
        startDate: '2026-06-22',
        endDate: '2026-06-28',
        hoursWorked: 38,
        tasksCompleted: 'Implemented dark mode theme system, built Framer Motion animations for prompt feedback.',
        keyLearnings: 'Css variables vs Tailwind dark class, smooth 60fps micro-animations.',
        githubUrl: 'https://github.com/alexrivera/ai-dashboard/commit/c99022',
        screenshotUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
        submittedDate: '2026-06-29',
        status: 'Approved',
        aiQualityScore: 90,
        aiFeedback: 'Solid UI work. Technical depth is good.',
        facultyScore: 92,
        facultyFeedback: 'Well done on UI polish.'
      }
    ],
    timeline: [
      { id: 'T1', title: 'Application Submitted', date: '2026-06-01', description: 'Applied online via InternSphere AI with verified profile.', completed: true, current: false },
      { id: 'T2', title: 'Faculty Pre-Approval', date: '2026-06-03', description: 'Dr. Sarah Jenkins approved academic alignment.', completed: true, current: false },
      { id: 'T3', title: 'Employer Verification & Offer', date: '2026-06-05', description: 'Employer verified via secure token link & uploaded signed offer letter.', completed: true, current: false },
      { id: 'T4', title: 'Placement Officer Release', date: '2026-06-06', description: 'Official internship approval granted by Placement Office.', completed: true, current: false },
      { id: 'T5', title: 'Internship Active & Weekly Logging', date: '2026-06-08', description: 'Currently active. 3 Weekly Reports submitted & verified.', completed: true, current: true },
      { id: 'T6', title: 'Final Evaluation & Certificate', date: 'Pending', description: 'Company supervisor evaluation & digital passport certificate generation.', completed: false, current: false }
    ]
  }
];

export const MOCK_COMPANY_VERIFICATIONS: CompanyVerificationRequest[] = [
  {
    id: 'VERIF-701',
    token: 'token-openai-alex2026',
    companyName: 'OpenAI Technologies',
    companyEmail: 'internships-verify@openai.com',
    studentName: 'Alex Rivera',
    studentId: 'STU-2026-884',
    internshipTitle: 'AI Full-Stack Engineering Intern',
    status: 'Offer_Verified',
    registrationNumber: 'US-CA-9948210',
    isBlacklisted: false,
    verificationScore: 99,
    offerLetterFile: 'OpenAI_Official_Offer_Alex_Rivera.pdf',
    createdAt: '2026-06-04'
  },
  {
    id: 'VERIF-702',
    token: 'token-stripe-maya2026',
    companyName: 'Stripe Payments',
    companyEmail: 'university-relations@stripe.com',
    studentName: 'Maya Lin',
    studentId: 'STU-2026-412',
    internshipTitle: 'Frontend React Developer Intern',
    status: 'Pending_Company_Action',
    registrationNumber: 'US-DE-3310928',
    isBlacklisted: false,
    verificationScore: 97,
    createdAt: '2026-07-25'
  },
  {
    id: 'VERIF-703',
    token: 'token-fakecorp-ethan',
    companyName: 'FakeCorp Phantom LLC',
    companyEmail: 'admin@fakecorp-phishing.xyz',
    studentName: 'Ethan Vance',
    studentId: 'STU-2026-119',
    internshipTitle: 'Unverified Crypto Analyst',
    status: 'Rejected',
    registrationNumber: 'INVALID-99',
    isBlacklisted: true,
    verificationScore: 12,
    createdAt: '2026-07-20'
  }
];

export const MOCK_FACULTY_STUDENTS = [
  {
    id: 'STU-2026-884',
    name: 'Alex Rivera',
    department: 'Computer Science',
    cgpa: 3.88,
    internshipTitle: 'AI Full-Stack Engineering Intern',
    company: 'OpenAI Technologies',
    status: 'Active',
    healthScore: 94,
    pendingReports: 0,
    riskLevel: 'Low' as const,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU-2026-412',
    name: 'Maya Lin',
    department: 'Data Science & AI',
    cgpa: 3.92,
    internshipTitle: 'Data Science & Machine Learning Intern',
    company: 'Databricks Cloud',
    status: 'Active',
    healthScore: 88,
    pendingReports: 1,
    riskLevel: 'Low' as const,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU-2026-119',
    name: 'Ethan Vance',
    department: 'Electrical & Computer Engineering',
    cgpa: 2.74,
    internshipTitle: 'Unverified Crypto Analyst',
    company: 'FakeCorp Phantom LLC',
    status: 'At Risk',
    healthScore: 42,
    pendingReports: 3,
    riskLevel: 'High' as const,
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU-2026-903',
    name: 'Sophia Patel',
    department: 'Business Analytics',
    cgpa: 3.65,
    internshipTitle: 'Business Intelligence Intern',
    company: 'Snowflake Inc.',
    status: 'Active',
    healthScore: 82,
    pendingReports: 1,
    riskLevel: 'Medium' as const,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU-2026-551',
    name: 'Marcus Brody',
    department: 'Mechanical Engineering',
    cgpa: 3.41,
    internshipTitle: 'Robotics Design Trainee',
    company: 'Tesla Motors',
    status: 'Completed',
    healthScore: 98,
    pendingReports: 0,
    riskLevel: 'Low' as const,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU-2026-302',
    name: 'Chloe Zhang',
    department: 'Civil Engineering',
    cgpa: 3.10,
    internshipTitle: 'Structural Modeling Assistant',
    company: 'Arup Engineering',
    status: 'Active',
    healthScore: 76,
    pendingReports: 2,
    riskLevel: 'Medium' as const,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80'
  }
];

export const MOCK_RISK_ALERTS: RiskAlert[] = [
  {
    id: 'RISK-01',
    studentId: 'STU-2026-119',
    studentName: 'Ethan Vance',
    department: 'Electrical & Computer Engineering',
    riskScore: 88,
    riskLevel: 'High',
    reasons: [
      'Missed 3 consecutive weekly work log submissions',
      'Unverified employer domain (fakecorp-phishing.xyz)',
      'Low faculty engagement & unread warnings'
    ],
    suggestedIntervention: 'Schedule emergency faculty mentor 1-on-1 interview and trigger company verification re-audit.',
    lastActivityDate: '18 days ago'
  },
  {
    id: 'RISK-02',
    studentId: 'STU-2026-903',
    studentName: 'Sophia Patel',
    department: 'Business Analytics',
    riskScore: 54,
    riskLevel: 'Medium',
    reasons: [
      'Weekly report quality dropped below 60%',
      '1 overdue report reminder pending'
    ],
    suggestedIntervention: 'Send automated reminder and offer AI report formatting guidance.',
    lastActivityDate: '5 days ago'
  }
];

export const MOCK_COMPANIES_DB: CompanyEntry[] = [
  { id: 'COMP-101', name: 'OpenAI Technologies', registrationNo: 'US-CA-9948210', status: 'Verified', complaintsCount: 0, historicalApprovalRate: 100, trustScore: 99 },
  { id: 'COMP-102', name: 'Stripe Payments', registrationNo: 'US-DE-3310928', status: 'Verified', complaintsCount: 0, historicalApprovalRate: 98, trustScore: 97 },
  { id: 'COMP-103', name: 'Databricks Cloud', registrationNo: 'US-WA-8812903', status: 'Verified', complaintsCount: 0, historicalApprovalRate: 99, trustScore: 98 },
  { id: 'COMP-104', name: 'Microsoft Azure', registrationNo: 'US-WA-1102938', status: 'Verified', complaintsCount: 0, historicalApprovalRate: 100, trustScore: 100 },
  { id: 'COMP-105', name: 'Snowflake Inc.', registrationNo: 'US-DE-7729104', status: 'Verified', complaintsCount: 1, historicalApprovalRate: 96, trustScore: 95 },
  { id: 'COMP-999', name: 'FakeCorp Phantom LLC', registrationNo: 'INVALID-99', status: 'Blacklisted', complaintsCount: 14, historicalApprovalRate: 0, trustScore: 5 },
  { id: 'COMP-998', name: 'Crypto Yield Scam Corp', registrationNo: 'OFFSHORE-007', status: 'Suspended', complaintsCount: 8, historicalApprovalRate: 15, trustScore: 18 }
];

export const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: 'CERT-2026-001',
    serialNumber: 'INSP-2026-CS-884912',
    studentId: 'STU-2026-551',
    studentName: 'Marcus Brody',
    internshipTitle: 'Robotics Design Trainee',
    companyName: 'Tesla Motors',
    issueDate: '2026-07-01',
    duration: '12 Weeks (480 Hours)',
    blockchainHash: '0x8f9a2b7c4d1e3f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=INSP-2026-CS-884912',
    verified: true
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'NOTIF-1',
    title: '⏰ Weekly Report Reminder (3 Days Remaining)',
    message: 'Your Week 4 Work Log for OpenAI Technologies is due on Friday at 11:59 PM.',
    date: '2 hours ago',
    type: 'reminder',
    read: false,
    channel: 'Email'
  },
  {
    id: 'NOTIF-2',
    title: '🛡️ Company Verification Passed',
    message: 'OpenAI Technologies registration & offer letter verified with 99% trust rating.',
    date: 'Yesterday',
    type: 'verification',
    read: false,
    channel: 'Push'
  },
  {
    id: 'NOTIF-3',
    title: '⭐ Weekly Report #3 Approved by Faculty',
    message: 'Dr. Sarah Jenkins graded your report with 94% quality score: "Well done on UI polish."',
    date: '3 days ago',
    type: 'approval',
    read: true,
    channel: 'Email'
  }
];

export const MOCK_SKILL_GAPS: SkillGapItem[] = [
  {
    skill: 'OpenAI API & Agentic Workflows',
    requiredFor: 'AI Full-Stack Engineering Intern @ OpenAI',
    currentLevel: 'Beginner',
    recommendedCourse: 'DeepLearning.AI: Building Systems with the ChatGPT API',
    estimatedTimeHours: 12,
    learningResourceUrl: 'https://www.deeplearning.ai/short-courses/building-systems-with-chatgpt/'
  },
  {
    skill: 'Vector Databases (Pinecone / ChromaDB)',
    requiredFor: 'AI Full-Stack Engineering Intern @ OpenAI',
    currentLevel: 'Intermediate',
    recommendedCourse: 'Pinecone Academy: Semantic Search & Embeddings 101',
    estimatedTimeHours: 8,
    learningResourceUrl: 'https://www.pinecone.io/learn/'
  },
  {
    skill: 'GraphQL & Apollo Client',
    requiredFor: 'Frontend React Developer Intern @ Stripe',
    currentLevel: 'Missing',
    recommendedCourse: 'Odyssey Apollo GraphQL Developer Path',
    estimatedTimeHours: 15,
    learningResourceUrl: 'https://www.apollographql.com/tutorials/'
  },
  {
    skill: 'PyTorch & Distributed Training',
    requiredFor: 'Data Science & Machine Learning Intern @ Databricks',
    currentLevel: 'Missing',
    recommendedCourse: 'PyTorch Deep Learning Official Foundations Course',
    estimatedTimeHours: 25,
    learningResourceUrl: 'https://pytorch.org/tutorials/'
  }
];
