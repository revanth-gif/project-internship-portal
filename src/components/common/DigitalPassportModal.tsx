import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Award, Calendar, UserCheck, ExternalLink, QrCode, X, Copy, Check } from 'lucide-react';

interface DigitalPassportProps {
  onClose: () => void;
}

export const DigitalPassportModal: React.FC<DigitalPassportProps> = ({ onClose }) => {
  const { student, applications } = useApp();
  const [copied, setCopied] = React.useState(false);

  const activeApp = applications[0];
  const shareableUrl = `https://internsphere.ai/passport/verify/${student.id}`;

  const copyUrl = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-indigo-200 dark:border-indigo-800 bg-gradient-to-b from-white via-slate-50 to-indigo-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Passport Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="relative">
            <img
              src={student.avatar}
              alt={student.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-500 shadow-md"
            />
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full shadow" title="Verified Passport">
              <ShieldCheck className="w-3.5 h-3.5" />
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 rounded-full border border-indigo-300 dark:border-indigo-800">
                Official Digital Passport
              </span>
              <span className="text-xs font-semibold text-slate-400">ID: {student.id}</span>
            </div>
            <h2 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 mt-1">
              {student.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">{student.department} • {student.academicYear}</p>
          </div>
        </div>

        {/* Active Verified Internship Details */}
        <div className="my-6 space-y-4">
          <div className="p-4 bg-white/80 dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Primary Track</span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                  {activeApp ? activeApp.internshipTitle : 'AI Full-Stack Engineering Intern'}
                </h4>
                <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                  {activeApp ? activeApp.companyName : 'OpenAI Technologies'}
                </p>
              </div>
              <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-lg flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Employer Verified
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 text-xs pt-3 border-t border-slate-100 dark:border-slate-700/60">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-400">Duration</p>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">12 Weeks (Active)</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-[10px] text-slate-400">Faculty Mentor</p>
                  <p className="font-semibold text-slate-700 dark:text-slate-300">Dr. Sarah Jenkins</p>
                </div>
              </div>
            </div>
          </div>

          {/* Verified Skills */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-indigo-500" /> Verified Competencies
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {student.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg border border-slate-200/60 dark:border-slate-700/60 flex items-center gap-1"
                >
                  <ShieldCheck className="w-3 h-3 text-emerald-500" /> {skill}
                </span>
              ))}
            </div>
          </div>

          {/* QR Code & Shareable Verification Key */}
          <div className="p-4 bg-indigo-900 text-white rounded-2xl flex flex-col sm:flex-row items-center gap-4 shadow-lg">
            <div className="p-2 bg-white rounded-xl shrink-0">
              <QRCodeSVG value={shareableUrl} size={90} level="H" />
            </div>
            <div className="text-center sm:text-left flex-1">
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-indigo-200">
                <QrCode className="w-4 h-4" /> Live Verification QR Code
              </div>
              <p className="text-[11px] text-indigo-100/80 mt-1 leading-relaxed">
                Scan with any mobile device to verify institutional digital signature, token hash, and transcript validity.
              </p>
              <button
                onClick={copyUrl}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 rounded-lg transition"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Link Copied!' : 'Copy Shareable URL'}
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default DigitalPassportModal;
