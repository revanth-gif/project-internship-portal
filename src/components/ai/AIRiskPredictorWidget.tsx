import React from 'react';
import { useApp } from '../../context/AppContext';
import { AlertTriangle, ShieldAlert, ArrowRight, UserX, Check } from 'lucide-react';

export const AIRiskPredictorWidget: React.FC = () => {
  const { riskAlerts, dismissRiskAlert } = useApp();

  return (
    <div className="glass-card rounded-3xl p-6 border border-rose-200 dark:border-rose-900/60 bg-gradient-to-br from-white via-slate-50 to-rose-50/20 dark:from-slate-900 dark:via-slate-900 dark:to-rose-950/20 shadow-xl">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 rounded-xl">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-600 text-white rounded uppercase">
                AI Predictive Engine
              </span>
            </div>
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100">
              Student Dropout & Risk Prediction Feed
            </h3>
          </div>
        </div>
        <span className="text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-950 px-2.5 py-1 rounded-full">
          {riskAlerts.length} Students At Risk
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {riskAlerts.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">No high-risk students detected. All internships progressing normally.</p>
        ) : (
          riskAlerts.map(alert => (
            <div
              key={alert.id}
              className="p-4 bg-white dark:bg-slate-800/90 rounded-2xl border border-rose-200 dark:border-rose-900/40 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-500 text-white flex items-center justify-center font-bold text-xs shrink-0 shadow">
                  {alert.riskScore}%
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{alert.studentName}</h4>
                    <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">({alert.department})</span>
                    <span className="px-2 py-0.5 text-[9px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 rounded">
                      {alert.riskLevel} Risk
                    </span>
                  </div>

                  <div className="mt-2 space-y-1">
                    {alert.reasons.map((r, idx) => (
                      <p key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{r}</span>
                      </p>
                    ))}
                  </div>

                  <div className="mt-2 p-2 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-[11px] text-indigo-900 dark:text-indigo-200 border border-indigo-100 dark:border-indigo-800">
                    <strong className="text-indigo-600 dark:text-indigo-400">Suggested AI Intervention:</strong> {alert.suggestedIntervention}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                <button
                  onClick={() => dismissRiskAlert(alert.id)}
                  className="px-3 py-1.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition flex items-center gap-1 shadow"
                >
                  <Check className="w-3.5 h-3.5" /> Resolve Risk
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AIRiskPredictorWidget;
