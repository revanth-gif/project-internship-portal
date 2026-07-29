import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AIRiskPredictorWidget from '../ai/AIRiskPredictorWidget';
import HealthScoreGauge from '../common/HealthScoreGauge';
import { MOCK_FACULTY_STUDENTS, MOCK_DEPARTMENTS } from '../../mock/data';
import { 
  UserCheck, 
  Search, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  FileCheck, 
  Filter, 
  GraduationCap,
  Award,
  ChevronRight,
  MessageSquare
} from 'lucide-react';

export const FacultyDashboard: React.FC = () => {
  const { applications, approveWeeklyLog } = useApp();
  
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'At Risk' | 'Completed'>('All');
  const [searchStudent, setSearchStudent] = useState('');
  const [gradingLog, setGradingLog] = useState<{ appId: string; logId: string; studentName: string; weekNo: number; tasks: string } | null>(null);
  
  const [scoreInput, setScoreInput] = useState(95);
  const [feedbackInput, setFeedbackInput] = useState('Excellent technical report. Clean progress verified.');

  // Diverse Department Filtering
  const filteredStudents = MOCK_FACULTY_STUDENTS.filter(student => {
    const matchesDept = selectedDept === 'All' || student.department === selectedDept;
    const matchesStatus = statusFilter === 'All' || student.status === statusFilter;
    const matchesSearch = student.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
                          student.company.toLowerCase().includes(searchStudent.toLowerCase()) ||
                          student.id.toLowerCase().includes(searchStudent.toLowerCase());
    return matchesDept && matchesStatus && matchesSearch;
  });

  const handleGradeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gradingLog) return;
    approveWeeklyLog(gradingLog.appId, gradingLog.logId, Number(scoreInput), feedbackInput);
    setGradingLog(null);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-500 text-white rounded-full uppercase">
              Faculty Mentor Portal
            </span>
            <span className="text-xs text-indigo-300">Dr. Sarah Jenkins (Head Mentor)</span>
          </div>
          <h1 className="text-2xl font-bold font-heading mt-1 text-white">
            Diverse Department Student Supervision & Approvals
          </h1>
          <p className="text-xs text-indigo-200 mt-1">
            Monitor multi-department student rosters, review weekly logs, and manage academic approvals.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur border border-white/10 text-center">
            <p className="text-[10px] text-indigo-300">Total Supervised</p>
            <p className="text-xl font-bold text-white font-heading">{MOCK_FACULTY_STUDENTS.length} Students</p>
          </div>
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur border border-white/10 text-center">
            <p className="text-[10px] text-indigo-300">Active Departments</p>
            <p className="text-xl font-bold text-emerald-400 font-heading">6 Departments</p>
          </div>
        </div>
      </div>

      {/* AI Risk Prediction Widget */}
      <AIRiskPredictorWidget />

      {/* DIVERSE DEPARTMENT DIRECTORY */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-indigo-500" /> Diverse Department Student Directory
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filter by department roster to view detailed academic progress, health score, and log status.
            </p>
          </div>

          {/* Status Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {(['All', 'Active', 'At Risk', 'Completed'] as const).map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                  statusFilter === st
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Department Switcher Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Department:
          </span>
          <button
            onClick={() => setSelectedDept('All')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl shrink-0 transition ${
              selectedDept === 'All'
                ? 'bg-indigo-600 text-white shadow'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            All Departments ({MOCK_FACULTY_STUDENTS.length})
          </button>
          {MOCK_DEPARTMENTS.map(dept => {
            const count = MOCK_FACULTY_STUDENTS.filter(s => s.department === dept).length;
            return (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl shrink-0 transition ${
                  selectedDept === dept
                    ? 'bg-indigo-600 text-white shadow'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {dept} ({count})
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchStudent}
            onChange={e => setSearchStudent(e.target.value)}
            placeholder="Search student by name, ID, or company..."
            className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Students Table / Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map(st => (
            <div
              key={st.id}
              className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/80 space-y-4 hover:border-indigo-400 transition"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={st.avatar}
                    alt={st.name}
                    className="w-12 h-12 rounded-xl object-cover border-2 border-indigo-500/40"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{st.name}</h3>
                    <span className="text-[10px] font-semibold text-slate-400">{st.id} • CGPA: {st.cgpa}</span>
                    <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">{st.department}</p>
                  </div>
                </div>

                <span className={`px-2 py-0.5 text-[9px] font-bold rounded ${
                  st.status === 'Active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                  st.status === 'At Risk' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                  'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                }`}>
                  {st.status}
                </span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl text-xs space-y-1">
                <p className="font-semibold text-slate-900 dark:text-slate-100">{st.internshipTitle}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Company: {st.company}</p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-400">Health:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{st.healthScore}/100</span>
                </div>

                {applications[0] && applications[0].weeklyLogs.some(l => l.status === 'Pending') && st.id === 'STU-2026-884' ? (
                  <button
                    onClick={() => {
                      const pendingLog = applications[0].weeklyLogs.find(l => l.status === 'Pending') || applications[0].weeklyLogs[0];
                      setGradingLog({
                        appId: applications[0].id,
                        logId: pendingLog.id,
                        studentName: st.name,
                        weekNo: pendingLog.weekNumber,
                        tasks: pendingLog.tasksCompleted
                      });
                    }}
                    className="px-3 py-1 text-[11px] font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition shadow"
                  >
                    Grade Log
                  </button>
                ) : (
                  <span className="text-[10px] text-emerald-500 font-semibold">Logs Up To Date</span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* FACULTY GRADING & REVIEW MODAL */}
      {gradingLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-900 space-y-4">
            <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100">
              Grade Week {gradingLog.weekNo} Report for {gradingLog.studentName}
            </h3>

            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs space-y-1">
              <strong className="text-slate-700 dark:text-slate-300">Student Log Tasks:</strong>
              <p className="text-slate-600 dark:text-slate-400">{gradingLog.tasks}</p>
            </div>

            <form onSubmit={handleGradeSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Faculty Assessment Score (0 - 100%):</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={scoreInput}
                  onChange={e => setScoreInput(Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Qualitative Feedback & Recommendations:</label>
                <textarea
                  rows={3}
                  value={feedbackInput}
                  onChange={e => setFeedbackInput(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border rounded-xl"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setGradingLog(null)}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow"
                >
                  Approve & Issue Assessment Score
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default FacultyDashboard;
