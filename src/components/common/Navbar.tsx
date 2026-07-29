import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { 
  Sparkles, 
  GraduationCap, 
  UserCheck, 
  Building2, 
  ShieldCheck, 
  ExternalLink, 
  Bell, 
  Moon, 
  Sun, 
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import NotificationDrawer from './NotificationDrawer';

export const Navbar: React.FC = () => {
  const { currentRole, setRole, darkMode, toggleDarkMode, notifications, student } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const roles: { role: UserRole; label: string; icon: React.ReactNode; badge?: string }[] = [
    { role: 'student', label: 'Student Portal', icon: <GraduationCap className="w-4 h-4" /> },
    { role: 'faculty', label: 'Faculty Mentor', icon: <UserCheck className="w-4 h-4" /> },
    { role: 'placement', label: 'Placement Cell', icon: <Building2 className="w-4 h-4" /> },
    { role: 'admin', label: 'Administrator', icon: <ShieldCheck className="w-4 h-4" /> },
    { role: 'company_verifier', label: 'Employer Verification', icon: <ExternalLink className="w-4 h-4" />, badge: 'Token Link' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-xl tracking-tight bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-blue-400 dark:to-cyan-300">
                  InternSphere
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 dark:border dark:border-indigo-800 rounded-md">
                  AI 2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
                Intelligent Internship Lifecycle Management
              </p>
            </div>
          </div>

          {/* Role Switcher Tabs */}
          <div className="hidden lg:flex items-center p-1 bg-slate-100/80 dark:bg-slate-800/80 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            {roles.map(item => (
              <button
                key={item.role}
                onClick={() => setRole(item.role)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                  currentRole === item.role
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-md font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-1 px-1.5 py-0.2 text-[9px] font-bold bg-amber-500/20 text-amber-600 dark:text-amber-400 rounded">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            
            {/* Role dropdown for smaller screens */}
            <div className="lg:hidden">
              <select
                value={currentRole}
                onChange={e => setRole(e.target.value as UserRole)}
                className="text-xs bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-lg px-2.5 py-1.5 font-medium"
              >
                {roles.map(r => (
                  <option key={r.role} value={r.role}>
                    {r.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Constraint 1 Automated Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Automated Deadline Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <NotificationDrawer onClose={() => setShowNotifications(false)} />
              )}
            </div>

            {/* Dark / Light Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Toggle theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
            </button>

            {/* User Avatar & Status */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-8 h-8 rounded-full object-cover border-2 border-indigo-500/50 shadow"
              />
              <div className="hidden md:block text-left text-xs">
                <p className="font-semibold text-slate-800 dark:text-slate-200 leading-none">{student.name}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{student.department}</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
