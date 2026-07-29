import React from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, CheckCircle, Clock, AlertTriangle, ShieldCheck, Mail, Send, X } from 'lucide-react';

export const NotificationDrawer: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { notifications, markNotificationRead, triggerDeadlineNotifications } = useApp();

  return (
    <div className="absolute right-0 mt-3 w-80 sm:w-96 glass-card rounded-2xl p-4 shadow-2xl z-50 border border-slate-200 dark:border-slate-700 animate-in fade-in slide-in-from-top-2 duration-200">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
            Notifications & Deadline Engine
          </h3>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mandatory Constraint 1 Notification Engine Banner */}
      <div className="my-3 p-2.5 bg-indigo-50/80 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 rounded-xl">
        <div className="flex items-start gap-2">
          <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-[11px] font-bold text-indigo-900 dark:text-indigo-200">
              Constraint 1: Automated Deadline Engine
            </p>
            <p className="text-[10px] text-indigo-700 dark:text-indigo-300 mt-0.5">
              Triggers multi-channel reminders (7d, 3d, 1d, Due Day, Overdue) via Email, SMS & Push.
            </p>
            <button
              onClick={triggerDeadlineNotifications}
              className="mt-2 flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition"
            >
              <Send className="w-3 h-3" /> Simulate Scheduled Deadline Reminders
            </button>
          </div>
        </div>
      </div>

      {/* Notification List */}
      <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
        {notifications.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No active notifications</p>
        ) : (
          notifications.map(item => (
            <div
              key={item.id}
              onClick={() => markNotificationRead(item.id)}
              className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                item.read
                  ? 'bg-slate-50/50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 opacity-70'
                  : 'bg-white dark:bg-slate-800 border-indigo-200 dark:border-indigo-800 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-semibold text-slate-900 dark:text-slate-100">{item.title}</span>
                <span className="text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0">
                  {item.channel}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mt-1 text-[11px] leading-relaxed">
                {item.message}
              </p>
              <span className="text-[9px] text-slate-400 mt-1 block">{item.date}</span>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default NotificationDrawer;
