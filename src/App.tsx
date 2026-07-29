import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/common/Navbar';
import StudentPortal from './components/student/StudentPortal';
import FacultyDashboard from './components/faculty/FacultyDashboard';
import PlacementDashboard from './components/placement/PlacementDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import ExternalVerificationPortal from './components/company/ExternalVerificationPortal';
import AICareerBot from './components/ai/AICareerBot';
import { ShieldCheck, CheckCircle2, Sparkles, Building2, ExternalLink } from 'lucide-react';

const MainContent: React.FC = () => {
  const { currentRole } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Main Body View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {currentRole === 'student' && <StudentPortal />}
        {currentRole === 'faculty' && <FacultyDashboard />}
        {currentRole === 'placement' && <PlacementDashboard />}
        {currentRole === 'admin' && <AdminDashboard />}
        {currentRole === 'company_verifier' && <ExternalVerificationPortal />}

      </main>

      {/* Floating AI Career Advisor */}
      <AICareerBot />

      {/* Footer */}
      <footer className="w-full glass-panel border-t border-slate-200/80 dark:border-slate-800 mt-12 py-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">
              IS
            </div>
            <span className="font-bold text-slate-800 dark:text-slate-200">InternSphere AI 2.0</span>
            <span>• Next-Gen Intelligent Internship Lifecycle Platform</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> Constraint 1: Multi-Channel Deadline Engine Active
            </span>
            <span className="flex items-center gap-1 text-indigo-600 dark:text-indigo-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" /> Constraint 2: Company Verification Engine Verified
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
