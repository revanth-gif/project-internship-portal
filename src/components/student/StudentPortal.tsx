import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import HealthScoreGauge from '../common/HealthScoreGauge';
import DigitalPassportModal from '../common/DigitalPassportModal';
import SkillGapModal from '../common/SkillGapModal';
import AIResumeAnalyzerModal from '../ai/AIResumeAnalyzerModal';
import CertificateModal from '../certificate/CertificateModal';
import { Internship, ApplicationStage, Application } from '../../types';
import { 
  Sparkles, 
  Target, 
  FileText, 
  Search, 
  CheckCircle2, 
  Clock, 
  Plus, 
  ExternalLink, 
  Award, 
  ShieldCheck, 
  QrCode, 
  Calendar, 
  GitBranch, 
  ImageIcon,
  Building2,
  MapPin,
  DollarSign,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

export const StudentPortal: React.FC = () => {
  const { student, internships, applications, applyForInternship, addWeeklyLog, certificates } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('All');
  const [activeTab, setActiveTab] = useState<'applications' | 'discover' | 'weekly_logs'>('applications');
  
  // Modals
  const [showPassport, setShowPassport] = useState(false);
  const [showSkillGap, setShowSkillGap] = useState(false);
  const [selectedInternshipForGap, setSelectedInternshipForGap] = useState<Internship | undefined>();
  const [showResumeAnalyzer, setShowResumeAnalyzer] = useState(false);
  const [showLogModal, setShowLogModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);

  // New Log Form state
  const [logHours, setLogHours] = useState(40);
  const [logTasks, setLogTasks] = useState('');
  const [logLearnings, setLogLearnings] = useState('');
  const [logGithub, setLogGithub] = useState('');
  const [logWeek, setLogWeek] = useState(4);

  const activeApp = applications[0];

  const stages: ApplicationStage[] = [
    'Submitted',
    'Under Review',
    'Approved',
    'Rejected',
    'Offer Released',
    'Internship Active',
    'Completed'
  ];

  const filteredInternships = internships.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.requiredSkills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDept = selectedDeptFilter === 'All' || item.department === selectedDeptFilter;
    return matchesSearch && matchesDept;
  });

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeApp) return;

    addWeeklyLog(activeApp.id, {
      weekNumber: logWeek,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 6 * 86400000).toISOString().split('T')[0],
      hoursWorked: Number(logHours),
      tasksCompleted: logTasks,
      keyLearnings: logLearnings,
      githubUrl: logGithub || undefined,
      submittedDate: new Date().toISOString().split('T')[0]
    });

    setLogTasks('');
    setLogLearnings('');
    setLogGithub('');
    setShowLogModal(false);
    setLogWeek(prev => prev + 1);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Top Banner & Profile Completion Bar */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <img
              src={student.avatar}
              alt={student.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-400 shadow-xl"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500/40 text-indigo-200 rounded-full border border-indigo-400/30">
                  {student.department}
                </span>
                <span className="text-xs text-indigo-300">CGPA: {student.cgpa}</span>
              </div>
              <h1 className="text-2xl font-bold font-heading mt-0.5 text-white">
                Welcome back, {student.name}!
              </h1>
              <p className="text-xs text-indigo-200 mt-1 max-w-xl">
                Goal: <span className="font-semibold text-white">{student.careerGoal}</span>
              </p>
            </div>
          </div>

          {/* Action Hub Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            
            {/* Skill Gap Feature Button */}
            <button
              onClick={() => {
                setSelectedInternshipForGap(undefined);
                setShowSkillGap(true);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs rounded-xl transition shadow"
            >
              <Target className="w-4 h-4" /> AI Skill Gap Analyzer
            </button>

            {/* AI Resume Parser Button */}
            <button
              onClick={() => setShowResumeAnalyzer(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-xl transition backdrop-blur-md border border-white/20"
            >
              <FileText className="w-4 h-4" /> AI Resume ATS Parser
            </button>

            {/* Digital Passport Card Opener */}
            <button
              onClick={() => setShowPassport(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-xs rounded-xl transition shadow"
            >
              <QrCode className="w-4 h-4" /> Digital Passport
            </button>

          </div>

        </div>

        {/* Profile Completion Bar */}
        <div className="mt-6 pt-4 border-t border-indigo-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="font-semibold text-indigo-200">Profile Completion:</span>
            <div className="flex-1 sm:w-48 bg-white/20 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-400 h-full transition-all duration-500"
                style={{ width: `${student.completionPercentage}%` }}
              />
            </div>
            <span className="font-bold text-emerald-400">{student.completionPercentage}%</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-indigo-200">
            <span>Verified Docs:</span>
            <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-mono">Resume.pdf</span>
            <span className="px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded font-mono">Transcript_2026.pdf</span>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('applications')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
            activeTab === 'applications'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          My Applications & Live Lifecycle
        </button>
        <button
          onClick={() => setActiveTab('discover')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
            activeTab === 'discover'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Internship Discovery & AI Matching
        </button>
        <button
          onClick={() => setActiveTab('weekly_logs')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
            activeTab === 'weekly_logs'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          Weekly Reports & Work Logs ({activeApp ? activeApp.weeklyLogs.length : 0})
        </button>
      </div>

      {/* TAB 1: APPLICATIONS & LIFECYCLE */}
      {activeTab === 'applications' && (
        <div className="space-y-6">
          {applications.map(app => (
            <div key={app.id} className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
              
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 rounded-full">
                      Application #{app.id}
                    </span>
                    <span className="text-xs text-slate-400">Applied on {app.appliedDate}</span>
                  </div>
                  <h2 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 mt-1">
                    {app.internshipTitle}
                  </h2>
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {app.companyName}
                  </p>
                </div>

                {/* Health Score Gauge */}
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Internship Health Score</p>
                    <p className="text-[10px] text-slate-400">Real-time attendance & log quality</p>
                  </div>
                  <HealthScoreGauge score={app.healthScore} />
                </div>
              </div>

              {/* Application 7-Stage Tracker */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                  7-Stage Application Lifecycle Stepper
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                  {stages.map((stg, i) => {
                    const isCurrent = app.stage === stg;
                    const stageIndex = stages.indexOf(app.stage);
                    const isCompleted = i <= stageIndex;

                    return (
                      <div
                        key={stg}
                        className={`p-3 rounded-2xl border text-center transition-all ${
                          isCurrent
                            ? 'bg-indigo-600 text-white border-indigo-500 shadow-lg ring-2 ring-indigo-400/50 scale-105'
                            : isCompleted
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="text-[10px] font-extrabold uppercase tracking-tight">Stage 0{i + 1}</div>
                        <div className="text-xs font-bold mt-1 line-clamp-1">{stg}</div>
                        {isCompleted && (
                          <CheckCircle2 className={`w-3.5 h-3.5 mx-auto mt-1.5 ${isCurrent ? 'text-white' : 'text-emerald-500'}`} />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Timeline */}
              <div className="p-6 bg-slate-50/70 dark:bg-slate-800/50 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-indigo-500" /> Interactive Internship Milestones
                </h3>
                <div className="space-y-4">
                  {app.timeline.map((evt, idx) => (
                    <div key={evt.id} className="flex items-start gap-4">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                        evt.completed ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                      }`}>
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-xs font-bold ${evt.completed ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400'}`}>
                            {evt.title}
                          </h4>
                          <span className="text-[10px] text-slate-400">{evt.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {evt.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certificate Download Trigger */}
              {certificates.length > 0 && (
                <div className="p-4 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Award className="w-6 h-6 text-amber-500" />
                    <div>
                      <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">
                        Official Signed Certificate Issued!
                      </h4>
                      <p className="text-[10px] text-amber-700 dark:text-amber-300">
                        Serial #{certificates[0].serialNumber} • Verified Blockchain Hash
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowCertModal(true)}
                    className="px-3.5 py-1.5 text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white rounded-xl shadow transition"
                  >
                    View & Print Certificate
                  </button>
                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* TAB 2: DISCOVERY & AI MATCHING */}
      {activeTab === 'discover' && (
        <div className="space-y-4">
          
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center gap-3 glass-card p-4 rounded-2xl">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by title, company, or required skill..."
                className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            
            <select
              value={selectedDeptFilter}
              onChange={e => setSelectedDeptFilter(e.target.value)}
              className="text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl px-3 py-2 font-medium"
            >
              <option value="All">All Departments</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Data Science & AI">Data Science & AI</option>
              <option value="Electrical & Computer Engineering">ECE</option>
              <option value="Business Analytics">Business Analytics</option>
            </select>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredInternships.map(item => (
              <div
                key={item.id}
                className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80 flex flex-col justify-between space-y-4 hover:border-indigo-400 transition"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                        {item.department}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 font-heading mt-0.5">
                        {item.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{item.companyName}</p>
                    </div>

                    <div className="text-right">
                      <span className="px-2.5 py-1 text-xs font-black bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 rounded-xl border border-indigo-300 dark:border-indigo-800">
                        {item.matchScore}% AI Match
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.requiredSkills.map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded font-medium"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 text-[11px]">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                    <span className="flex items-center gap-1"><DollarSign className="w-3 h-3 text-emerald-500" /> {item.stipend}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedInternshipForGap(item);
                        setShowSkillGap(true);
                      }}
                      className="px-2.5 py-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 rounded-lg hover:bg-indigo-100 transition"
                    >
                      Skill Gap
                    </button>
                    <button
                      onClick={() => applyForInternship(item.id)}
                      className="px-3 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow transition"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* TAB 3: WEEKLY REPORTS & WORK LOGS */}
      {activeTab === 'weekly_logs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between glass-card p-4 rounded-2xl">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 font-heading">
                Weekly Work Log Entries & Attendance
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Logs are automatically parsed by AI for quality, plagiarism, and technical depth.
              </p>
            </div>
            <button
              onClick={() => setShowLogModal(true)}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow transition"
            >
              <Plus className="w-4 h-4" /> Submit Week {logWeek} Work Log
            </button>
          </div>

          {activeApp && activeApp.weeklyLogs.length > 0 ? (
            <div className="space-y-3">
              {activeApp.weeklyLogs.map(log => (
                <div
                  key={log.id}
                  className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-indigo-600 text-white rounded-md">
                          Week {log.weekNumber}
                        </span>
                        <span className="text-xs text-slate-400">{log.startDate} to {log.endDate}</span>
                        <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded">
                          {log.hoursWorked} Hours Logged
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-2">
                        Tasks Completed:
                      </h4>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mt-0.5">
                        {log.tasksCompleted}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-semibold text-slate-400 block">AI Quality Rating</span>
                      <span className="text-lg font-black text-emerald-600 dark:text-emerald-400 font-heading">
                        {log.aiQualityScore}%
                      </span>
                    </div>
                  </div>

                  {log.keyLearnings && (
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs">
                      <strong className="text-slate-800 dark:text-slate-200">Key Technical Takeaways:</strong>
                      <p className="text-slate-600 dark:text-slate-300 mt-0.5">{log.keyLearnings}</p>
                    </div>
                  )}

                  {/* AI Feedback & Faculty Review Status */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-[11px] text-indigo-600 dark:text-indigo-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{log.aiFeedback}</span>
                    </div>

                    {log.status === 'Approved' ? (
                      <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-lg flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Faculty Approved ({log.facultyScore}%)
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded-lg flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Faculty Review Pending
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 text-center py-8">No weekly logs submitted yet.</p>
          )}
        </div>
      )}

      {/* NEW WEEKLY LOG SUBMISSION MODAL */}
      {showLogModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900 space-y-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100">
              Submit Week {logWeek} Work Log & Attendance
            </h3>

            <form onSubmit={handleLogSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Hours Worked This Week:</label>
                <input
                  type="number"
                  value={logHours}
                  onChange={e => setLogHours(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Tasks Completed Summary:</label>
                <textarea
                  rows={3}
                  value={logTasks}
                  onChange={e => setLogTasks(e.target.value)}
                  placeholder="Describe your weekly engineering tasks..."
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Key Technical Learnings:</label>
                <textarea
                  rows={2}
                  value={logLearnings}
                  onChange={e => setLogLearnings(e.target.value)}
                  placeholder="What new concepts or tools did you master?"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">GitHub Commit / Pull Request Link (Optional):</label>
                <input
                  type="url"
                  value={logGithub}
                  onChange={e => setLogGithub(e.target.value)}
                  placeholder="https://github.com/org/repo/pull/42"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowLogModal(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow"
                >
                  Submit & Run AI Quality Scan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RENDER MODALS */}
      {showPassport && <DigitalPassportModal onClose={() => setShowPassport(false)} />}
      {showSkillGap && (
        <SkillGapModal
          internship={selectedInternshipForGap}
          onClose={() => setShowSkillGap(false)}
        />
      )}
      {showResumeAnalyzer && <AIResumeAnalyzerModal onClose={() => setShowResumeAnalyzer(false)} />}
      {showCertModal && certificates[0] && (
        <CertificateModal certificate={certificates[0]} onClose={() => setShowCertModal(false)} />
      )}

    </div>
  );
};

export default StudentPortal;
