import React from 'react';
import { Activity, ShieldCheck, CheckCircle2, Clock, Award } from 'lucide-react';

interface HealthScoreProps {
  score: number;
  showBreakdown?: boolean;
}

export const HealthScoreGauge: React.FC<HealthScoreProps> = ({ score, showBreakdown = false }) => {
  let colorClass = 'from-emerald-500 to-teal-600 text-emerald-600 dark:text-emerald-400';
  let badgeColor = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800';
  let statusText = 'Excellent Health';

  if (score < 50) {
    colorClass = 'from-red-500 to-rose-600 text-red-600 dark:text-red-400';
    badgeColor = 'bg-red-100 text-red-800 dark:bg-red-950/80 dark:text-red-300 border-red-300 dark:border-red-800';
    statusText = 'At Risk / Attention Needed';
  } else if (score < 75) {
    colorClass = 'from-amber-500 to-orange-600 text-amber-600 dark:text-amber-400';
    badgeColor = 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-300 dark:border-amber-800';
    statusText = 'Moderate Health';
  }

  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative inline-flex items-center justify-center">
        <svg className="w-24 h-24 transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            className="stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="8"
            fill="transparent"
          />
          <circle
            cx="48"
            cy="48"
            r={radius}
            className="transition-all duration-1000 ease-out"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke={`url(#healthGradient-${score})`}
            fill="transparent"
          />
          <defs>
            <linearGradient id={`healthGradient-${score}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={score >= 75 ? '#10b981' : score >= 50 ? '#f59e0b' : '#ef4444'} />
              <stop offset="100%" stopColor={score >= 75 ? '#0d9488' : score >= 50 ? '#d97706' : '#b91c1c'} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100 font-heading">
            {score}
          </span>
          <span className="text-[9px] font-semibold uppercase text-slate-400">/ 100</span>
        </div>
      </div>

      <div className={`mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badgeColor} flex items-center gap-1`}>
        <Activity className="w-3 h-3" />
        <span>{statusText}</span>
      </div>

      {showBreakdown && (
        <div className="mt-4 w-full grid grid-cols-2 gap-2 text-[10px]">
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <div>
              <p className="font-medium text-slate-700 dark:text-slate-300">Weekly Logs</p>
              <p className="font-bold text-slate-900 dark:text-slate-100">100% On-Time</p>
            </div>
          </div>
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-indigo-500" />
            <div>
              <p className="font-medium text-slate-700 dark:text-slate-300">Faculty Rating</p>
              <p className="font-bold text-slate-900 dark:text-slate-100">94 / 100</p>
            </div>
          </div>
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            <div>
              <p className="font-medium text-slate-700 dark:text-slate-300">Attendance</p>
              <p className="font-bold text-slate-900 dark:text-slate-100">40 Hrs/Wk</p>
            </div>
          </div>
          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-purple-500" />
            <div>
              <p className="font-medium text-slate-700 dark:text-slate-300">Employer Verified</p>
              <p className="font-bold text-slate-900 dark:text-slate-100">Verified Token</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthScoreGauge;
