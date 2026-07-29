import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  Building2, 
  TrendingUp, 
  CheckCircle2, 
  ShieldAlert, 
  Users, 
  Award, 
  FileText, 
  Plus,
  Zap,
  Briefcase
} from 'lucide-react';

export const PlacementDashboard: React.FC = () => {
  const { internships, companiesDb, applications } = useApp();

  const deptData = [
    { department: 'CompSci', active: 42, placed: 38, conversion: 90 },
    { department: 'DataSci', active: 30, placed: 26, conversion: 86 },
    { department: 'ECE', active: 25, placed: 19, conversion: 76 },
    { department: 'MechEng', active: 20, placed: 16, conversion: 80 },
    { department: 'BizAnalytics', active: 18, placed: 15, conversion: 83 }
  ];

  const statusPieData = [
    { name: 'Active Internships', value: 68, color: '#3b82f6' },
    { name: 'Completed & Certified', value: 24, color: '#10b981' },
    { name: 'Pending Approvals', value: 8, color: '#f59e0b font-bold' }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-white shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold bg-blue-500 text-white rounded-full uppercase">
              Placement Cell Headquarters
            </span>
            <span className="text-xs text-blue-200">Academic Year 2026</span>
          </div>
          <h1 className="text-2xl font-bold font-heading mt-1 text-white">
            Placement Analytics & Institutional Quality Dashboard
          </h1>
          <p className="text-xs text-blue-200 mt-1">
            Real-time analytics for internship placement conversions, corporate trust scores, and drive management.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur border border-white/10 text-center">
            <p className="text-[10px] text-blue-200">Overall Conversion</p>
            <p className="text-xl font-bold text-emerald-400 font-heading">85.4%</p>
          </div>
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur border border-white/10 text-center">
            <p className="text-[10px] text-blue-200">Avg Stipend</p>
            <p className="text-xl font-bold text-white font-heading">$4,380 /mo</p>
          </div>
        </div>
      </div>

      {/* Analytics Recharts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Department Conversion Bar Chart */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-500" /> Department Placement Conversion (%)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Comparing active student headcount vs placed offers.</p>
            </div>
          </div>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <XAxis dataKey="department" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
                <Bar dataKey="active" fill="#6366f1" radius={[6, 6, 0, 0]} name="Active Candidates" />
                <Bar dataKey="placed" fill="#10b981" radius={[6, 6, 0, 0]} name="Placed & Verified" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Breakdown Pie Chart */}
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-indigo-500" /> Internship Lifecycle Status
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Distribution across active vs certified students.</p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusPieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                  {statusPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[11px] space-y-1 text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>Active Internships:</span> <strong className="text-blue-500">68%</strong></div>
            <div className="flex justify-between"><span>Completed & Certified:</span> <strong className="text-emerald-500">24%</strong></div>
            <div className="flex justify-between"><span>Pending Verification:</span> <strong className="text-amber-500">8%</strong></div>
          </div>
        </div>

      </div>

      {/* Internship Drive Manager & Fraud Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Drive Manager */}
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-indigo-500" /> Active Institutional Placement Drives
            </h3>
            <button className="px-3 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow transition flex items-center gap-1">
              <Plus className="w-3.5 h-3.5" /> Launch New Drive
            </button>
          </div>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {internships.map(drive => (
              <div key={drive.id} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{drive.title}</span>
                    <span className="px-2 py-0.5 text-[9px] bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded font-semibold">
                      Verified Company
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {drive.companyName} • Deadline: {drive.deadline} • {drive.stipend}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Trust Score</span>
                  <span className="font-extrabold text-indigo-600 dark:text-indigo-400 text-sm font-heading">{drive.authenticityScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fraud Detection & Blacklisted Company Monitor (Constraint 2) */}
        <div className="glass-card rounded-3xl p-6 border border-rose-200 dark:border-rose-900/40 bg-gradient-to-b from-white to-rose-50/20 dark:from-slate-900 dark:to-rose-950/20 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-500" /> Constraint 2: Fraud & Blacklist Monitor
            </h3>
            <span className="text-xs font-bold text-rose-600 bg-rose-100 dark:bg-rose-950 px-2 py-0.5 rounded">
              Active Security Guard
            </span>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Automated verification engine blocks unauthorized domain applications and cross-references complaints.
          </p>

          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {companiesDb.filter(c => c.status === 'Blacklisted' || c.status === 'Suspended').map(comp => (
              <div key={comp.id} className="p-3.5 bg-white dark:bg-slate-800 rounded-2xl border border-rose-200 dark:border-rose-900/60 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{comp.name}</span>
                    <span className="px-2 py-0.5 text-[9px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 rounded">
                      {comp.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Reg: {comp.registrationNo} • Reported Complaints: {comp.complaintsCount}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Trust Rating</span>
                  <span className="font-extrabold text-rose-600 text-sm font-heading">{comp.trustScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default PlacementDashboard;
