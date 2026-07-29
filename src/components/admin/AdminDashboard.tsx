import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import InternshipCommandCenter from './InternshipCommandCenter';
import { 
  ShieldCheck, 
  UserCheck, 
  Building2, 
  Ban, 
  CheckCircle2, 
  FileText, 
  Lock, 
  Key, 
  Award,
  AlertTriangle,
  RefreshCw,
  Activity
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { companiesDb, blacklistCompany, verifyCompany, certificates } = useApp();
  const [activeTab, setActiveTab] = useState<'command_center' | 'verification_db' | 'certificates'>('command_center');

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 text-white shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold bg-amber-500 text-slate-950 rounded-full uppercase font-mono">
              System Admin Console
            </span>
            <span className="text-xs text-slate-300">Centralized Lifecycle Administration</span>
          </div>
          <h1 className="text-2xl font-bold font-heading mt-1 text-white">
            System Administration & Corporate Verification Registry
          </h1>
          <p className="text-xs text-slate-300 mt-1">
            Manage academic users, enforce company blacklist security policies, and maintain master certificate audit logs.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur border border-white/10 text-center">
            <p className="text-[10px] text-slate-400">Verified Employers</p>
            <p className="text-xl font-bold text-emerald-400 font-heading">
              {companiesDb.filter(c => c.status === 'Verified').length} Companies
            </p>
          </div>
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur border border-white/10 text-center">
            <p className="text-[10px] text-slate-400">Blacklisted Fraud DB</p>
            <p className="text-xl font-bold text-rose-400 font-heading">
              {companiesDb.filter(c => c.status === 'Blacklisted').length} Flagged
            </p>
          </div>
        </div>
      </div>

      {/* Admin Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('command_center')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
            activeTab === 'command_center'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Activity className="w-4 h-4" /> Internship Command Center
        </button>
        <button
          onClick={() => setActiveTab('verification_db')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
            activeTab === 'verification_db'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Building2 className="w-4 h-4" /> Company Verification & Blacklist DB
        </button>
        <button
          onClick={() => setActiveTab('certificates')}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
            activeTab === 'certificates'
              ? 'bg-indigo-600 text-white shadow'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <Award className="w-4 h-4" /> Master Certificate Audit Registry
        </button>
      </div>

      {/* TAB 1: COMMAND CENTER */}
      {activeTab === 'command_center' && <InternshipCommandCenter />}

      {/* TAB 2: COMPANY VERIFICATION DATABASE (MANDATORY CONSTRAINT 2) */}
      {activeTab === 'verification_db' && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-bold bg-rose-600 text-white rounded uppercase">
                  Constraint 2 Security Core
                </span>
              </div>
              <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100 mt-0.5 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-indigo-500" /> Company Verification & Blacklist Database
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Only verified companies are permitted to publish internships or send offer token links to students.
              </p>
            </div>
          </div>

          {/* Database Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold uppercase tracking-wider text-[10px]">
                  <th className="py-3 px-3">Company Name</th>
                  <th className="py-3 px-3">Registration #</th>
                  <th className="py-3 px-3">Verification Status</th>
                  <th className="py-3 px-3">Complaints</th>
                  <th className="py-3 px-3">Trust Score</th>
                  <th className="py-3 px-3 text-right">Admin Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {companiesDb.map(company => (
                  <tr key={company.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition">
                    <td className="py-3 px-3 font-bold text-slate-900 dark:text-slate-100">
                      {company.name}
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-500">{company.registrationNo}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                        company.status === 'Verified' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                        company.status === 'Blacklisted' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                        'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}>
                        {company.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-medium text-slate-700 dark:text-slate-300">{company.complaintsCount}</td>
                    <td className="py-3 px-3 font-extrabold text-indigo-600 dark:text-indigo-400 font-heading">{company.trustScore}%</td>
                    <td className="py-3 px-3 text-right space-x-2">
                      {company.status === 'Blacklisted' ? (
                        <button
                          onClick={() => verifyCompany(company.id)}
                          className="px-2.5 py-1 text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition"
                        >
                          Un-Blacklist & Verify
                        </button>
                      ) : (
                        <button
                          onClick={() => blacklistCompany(company.id)}
                          className="px-2.5 py-1 text-[11px] font-bold bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition"
                        >
                          Blacklist Company
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: MASTER CERTIFICATE REGISTRY */}
      {activeTab === 'certificates' && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" /> Master Issued Certificate & Blockchain Hash Registry
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cryptographically signed digital credentials issued to completed student interns.
          </p>

          <div className="space-y-3">
            {certificates.map(cert => (
              <div key={cert.id} className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 dark:text-slate-100">{cert.studentName}</span>
                    <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400">({cert.serialNumber})</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {cert.internshipTitle} @ {cert.companyName} • Issued {cert.issueDate}
                  </p>
                  <p className="text-[10px] font-mono text-slate-400 mt-1 truncate max-w-md">
                    Hash: {cert.blockchainHash}
                  </p>
                </div>

                <span className="px-3 py-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-lg flex items-center gap-1 shrink-0 self-start sm:self-center">
                  <CheckCircle2 className="w-3 h-3" /> Validated Hash
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
