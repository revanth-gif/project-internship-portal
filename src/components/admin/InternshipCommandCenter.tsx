import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell 
} from 'recharts';
import { 
  Activity, 
  Sparkles, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Calendar, 
  Flame, 
  Layers, 
  TrendingUp,
  BrainCircuit,
  ArrowRight
} from 'lucide-react';

export const InternshipCommandCenter: React.FC = () => {
  const { riskAlerts, applications } = useApp();

  const pipelineStages = [
    { stage: 'Submitted', count: 14, color: '#94a3b8' },
    { stage: 'Under Review', count: 9, color: '#f59e0b' },
    { stage: 'Approved', count: 28, color: '#3b82f6' },
    { stage: 'Offer Released', count: 19, color: '#8b5cf6' },
    { stage: 'Active Interns', count: 42, color: '#06b6d4' },
    { stage: 'Completed', count: 24, color: '#10b981' }
  ];

  const heatmapData = [
    { department: 'CompSci', completion: 90, active: 42, color: '#10b981' },
    { department: 'DataSci', completion: 86, active: 30, color: '#10b981' },
    { department: 'ECE', completion: 76, active: 25, color: '#f59e0b' },
    { department: 'Mechanical', completion: 98, active: 20, color: '#10b981' },
    { department: 'BizAnalytics', completion: 83, active: 18, color: '#10b981' },
    { department: 'CivilEng', completion: 71, active: 15, color: '#f59e0b' }
  ];

  const aiInsights = [
    '💡 18 students in Computer Science are missing React & Vector DB skills for available software internships.',
    '🔥 Mechanical Engineering department holds the highest internship completion rate this semester (98.0%).',
    '⚠️ 3 students are at high risk of missed weekly report deadlines; automated Constraint 1 reminders scheduled.'
  ];

  return (
    <div className="space-y-6">
      
      {/* Command Center Title Header */}
      <div className="p-6 glass-card rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-extrabold bg-indigo-500 text-white rounded-md uppercase tracking-wider">
              Executive Level
            </span>
            <span className="text-xs text-indigo-300 font-mono">Real-time Intelligence Engine</span>
          </div>
          <h2 className="text-2xl font-black font-heading mt-1 text-white flex items-center gap-2">
            <Activity className="w-6 h-6 text-indigo-400 animate-pulse" /> Internship Command Center
          </h2>
          <p className="text-xs text-indigo-200 mt-1">
            Live pipeline tracking, risk alert monitoring, evaluation heatmaps, and automated AI insights.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur text-center border border-white/10">
            <p className="text-[10px] text-indigo-300">Active Pipeline</p>
            <p className="text-xl font-black text-white font-heading">136 Students</p>
          </div>
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur text-center border border-white/10">
            <p className="text-[10px] text-indigo-300">Upcoming Evals</p>
            <p className="text-xl font-black text-emerald-400 font-heading">12 Next 30D</p>
          </div>
        </div>
      </div>

      {/* AI STRATEGIC INSIGHTS PANEL */}
      <div className="p-5 bg-gradient-to-r from-indigo-900/80 via-purple-950/80 to-slate-900/80 rounded-3xl border border-indigo-400/40 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs font-bold text-indigo-300 mb-3 uppercase tracking-wider">
          <BrainCircuit className="w-4 h-4 text-cyan-400" /> AI Executive Strategic Insights & Diagnostics
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {aiInsights.map((insight, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-white/10 hover:bg-white/15 rounded-2xl border border-white/10 text-xs text-slate-100 leading-relaxed font-medium transition"
            >
              {insight}
            </div>
          ))}
        </div>
      </div>

      {/* PIPELINE & HEATMAP ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pipeline progression cards */}
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-500" /> Live Internship Pipeline by Stage
            </h3>
            <span className="text-xs text-slate-400 font-mono">136 Candidates</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {pipelineStages.map((stg, i) => (
              <div
                key={i}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex flex-col justify-between"
              >
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{stg.stage}</span>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-2xl font-black text-slate-900 dark:text-slate-100 font-heading">
                    {stg.count}
                  </span>
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: stg.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Completion Heatmap */}
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" /> Department Completion Rate Heatmap
            </h3>
            <span className="text-xs text-slate-400">Target: &gt;80%</span>
          </div>

          <div className="space-y-3">
            {heatmapData.map((item, i) => (
              <div key={i} className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{item.department}</span>
                  <span className="font-extrabold text-indigo-600 dark:text-indigo-400">{item.completion}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.completion}%`,
                      backgroundColor: item.completion >= 85 ? '#10b981' : '#f59e0b'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RISK ALERTS & UPCOMING EVALUATIONS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* At Risk Students Board */}
        <div className="glass-card rounded-3xl p-6 border border-rose-200 dark:border-rose-900/60 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-500" /> Students at Risk of Missing Deadlines
            </h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 rounded">
              {riskAlerts.length} High Priority
            </span>
          </div>

          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
            {riskAlerts.map(alert => (
              <div key={alert.id} className="p-3.5 bg-rose-50/50 dark:bg-rose-950/20 rounded-2xl border border-rose-200 dark:border-rose-900/40 text-xs flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{alert.studentName}</span>
                    <span className="text-[10px] text-slate-400">({alert.department})</span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    {alert.reasons[0]}
                  </p>
                </div>
                <span className="px-2 py-1 bg-rose-600 text-white font-bold text-[10px] rounded-lg">
                  {alert.riskScore}% Risk
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Evaluations 30-Day Timeline */}
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-500" /> Upcoming Evaluations (Next 30 Days)
            </h3>
            <span className="text-xs text-slate-400">12 Due</span>
          </div>

          <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 dark:text-slate-100">Alex Rivera — OpenAI Technologies</span>
                <p className="text-[11px] text-slate-500">Final Employer Performance Evaluation & Certificate Verification</p>
              </div>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">In 5 Days</span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 dark:text-slate-100">Maya Lin — Databricks Cloud</span>
                <p className="text-[11px] text-slate-500">Mid-term Faculty Progress Review & Report Evaluation</p>
              </div>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">In 12 Days</span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 dark:text-slate-100">Marcus Brody — Tesla Motors</span>
                <p className="text-[11px] text-slate-500">Digital Passport Audit & Blockchain Hash Registry Release</p>
              </div>
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">In 18 Days</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default InternshipCommandCenter;
