import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Sparkles, CheckCircle2, AlertTriangle, Upload, X, ArrowRight } from 'lucide-react';

interface AIResumeAnalyzerProps {
  onClose: () => void;
}

export const AIResumeAnalyzerModal: React.FC<AIResumeAnalyzerProps> = ({ onClose }) => {
  const { student, updateStudentProfile } = useApp();
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);

  const handleSimulatedUpload = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
      updateStudentProfile({ resumeUrl: '/documents/Alex_Rivera_Resume_v2.pdf' });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-2xl">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-600 text-white rounded-md uppercase">
                AI Resume & ATS Parser
              </span>
            </div>
            <h2 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 mt-0.5">
              AI Resume Quality & ATS Score
            </h2>
          </div>
        </div>

        {/* Upload Box */}
        <div className="my-4 p-6 border-2 border-dashed border-indigo-200 dark:border-indigo-800 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/20 text-center">
          <FileText className="w-10 h-10 text-indigo-500 mx-auto mb-2" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {student.resumeUrl ? 'Alex_Rivera_Resume.pdf (Uploaded)' : 'Upload Student Resume (PDF)'}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Scans document for ATS formatting compliance, missing technical skills, grammar errors, and action verbs.
          </p>
          <button
            onClick={handleSimulatedUpload}
            disabled={analyzing}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow transition"
          >
            {analyzing ? (
              <>Analyzing PDF with AI Vector Engine...</>
            ) : (
              <>
                <Upload className="w-4 h-4" /> Upload / Re-scan Resume PDF
              </>
            )}
          </button>
        </div>

        {analyzed && (
          <div className="space-y-4">
            
            {/* ATS Score Meter */}
            <div className="p-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl flex items-center justify-between shadow-xl">
              <div>
                <span className="text-xs text-indigo-300 font-semibold uppercase">Overall Resume Strength</span>
                <h3 className="text-3xl font-black font-heading mt-1 flex items-center gap-2 text-white">
                  89% <span className="text-xs font-normal text-emerald-400">ATS Verified Strong</span>
                </h3>
                <p className="text-[11px] text-slate-300 mt-1">
                  Format is parsed cleanly by top HR ATS scanners (Greenhouse, Lever, Workday).
                </p>
              </div>

              <div className="w-20 h-20 rounded-full border-4 border-emerald-400 flex items-center justify-center text-xl font-bold bg-white/10">
                89%
              </div>
            </div>

            {/* AI Analysis Categories */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between font-bold text-slate-900 dark:text-slate-100">
                  <span>ATS Formatting</span>
                  <span className="text-emerald-500">95 / 100</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Clean single-column structure, standard bullet points, legible font sizes.
                </p>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between font-bold text-slate-900 dark:text-slate-100">
                  <span>Grammar & Impact Verbs</span>
                  <span className="text-emerald-500">92 / 100</span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Strong action verbs (Implemented, Architected, Optimized).
                </p>
              </div>

            </div>

            {/* Suggestions & Missing Skills */}
            <div className="p-4 bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 rounded-2xl text-xs">
              <h4 className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" /> AI Suggestions to Reach 95%+ ATS Score
              </h4>
              <ul className="space-y-1.5 text-amber-950 dark:text-amber-300 text-[11px]">
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                  <span>Add measurable metrics to past project descriptions (e.g., "Reduced page load time by 35%").</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="w-3.5 h-3.5 text-amber-600 mt-0.5 shrink-0" />
                  <span>Include missing target keywords: <strong>OpenAI API, Vector Search, Microservices</strong>.</span>
                </li>
              </ul>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default AIResumeAnalyzerModal;
