import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  ExternalLink, 
  Upload, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Star, 
  Lock, 
  Building2,
  AlertTriangle
} from 'lucide-react';

export const ExternalVerificationPortal: React.FC = () => {
  const { companyVerifications, submitCompanyVerification, issueCertificate } = useApp();
  const [selectedToken, setSelectedToken] = useState(companyVerifications[0]?.token || 'token-openai-alex2026');
  
  const activeReq = companyVerifications.find(v => v.token === selectedToken) || companyVerifications[0];

  const [offerFileName, setOfferFileName] = useState('OpenAI_Official_Offer_Alex_Rivera.pdf');
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('Alex demonstrated outstanding AI engineering skills and completed all tasks ahead of schedule.');
  const [submitted, setSubmitted] = useState(false);

  const handleAction = (action: 'approve' | 'reject') => {
    submitCompanyVerification(activeReq.token, action, offerFileName, rating, feedback);
    if (action === 'approve') {
      issueCertificate(activeReq.studentName, activeReq.studentId, activeReq.internshipTitle, activeReq.companyName, '12 Weeks (480 Hours)');
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      
      {/* Top Banner explaining architecture */}
      <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-2xl text-xs space-y-1">
        <div className="flex items-center gap-2 font-bold text-amber-900 dark:text-amber-200">
          <Lock className="w-4 h-4 text-amber-600" />
          <span>No Company Account Required (Secure One-Time Token Link)</span>
        </div>
        <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
          Employers do not register accounts or login to a dashboard. Employer interactions occur exclusively through secure token invitation links.
        </p>
      </div>

      {/* Token Link Selector for Simulator */}
      <div className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <label className="font-semibold text-slate-700 dark:text-slate-300 shrink-0">
          Simulate Received Invitation Token URL:
        </label>
        <select
          value={selectedToken}
          onChange={e => {
            setSelectedToken(e.target.value);
            setSubmitted(false);
          }}
          className="w-full sm:w-auto font-mono text-xs bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl px-3 py-2"
        >
          {companyVerifications.map(v => (
            <option key={v.token} value={v.token}>
              {v.token} ({v.companyName} - {v.studentName})
            </option>
          ))}
        </select>
      </div>

      {activeReq && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900 shadow-2xl">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold bg-indigo-600 text-white rounded-md uppercase">
                  Employer Verification Portal
                </span>
                <span className="text-xs font-mono text-slate-400">Token ID: {activeReq.token}</span>
              </div>
              <h2 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 mt-1">
                {activeReq.companyName} — Student Internship Verification
              </h2>
            </div>
            <ShieldCheck className="w-8 h-8 text-indigo-500" />
          </div>

          {/* Verification Audit Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-400 block">Registration Check</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{activeReq.registrationNumber}</span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-400 block">Blacklist Database Check</span>
              <span className={`font-bold ${activeReq.isBlacklisted ? 'text-rose-500' : 'text-emerald-500'}`}>
                {activeReq.isBlacklisted ? '⚠️ Flagged / Blacklisted' : '✓ Clean Audit (Verified)'}
              </span>
            </div>
            <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">
              <span className="text-[10px] text-slate-400 block">Authenticity Trust Rating</span>
              <span className="font-black text-indigo-600 dark:text-indigo-400 text-sm font-heading">{activeReq.verificationScore}%</span>
            </div>
          </div>

          {/* Student Candidate Details */}
          <div className="p-4 bg-indigo-50/60 dark:bg-indigo-950/40 rounded-2xl border border-indigo-200 dark:border-indigo-800/60 text-xs space-y-2">
            <h4 className="font-bold text-indigo-950 dark:text-indigo-200">Candidate Information:</h4>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700 dark:text-slate-300">
              <div><strong>Student Name:</strong> {activeReq.studentName}</div>
              <div><strong>University Student ID:</strong> {activeReq.studentId}</div>
              <div><strong>Applied Position:</strong> {activeReq.internshipTitle}</div>
              <div><strong>Company Email:</strong> {activeReq.companyEmail}</div>
            </div>
          </div>

          {/* Status Alert */}
          {submitted || activeReq.status === 'Offer_Verified' ? (
            <div className="p-4 bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 rounded-2xl text-xs space-y-1">
              <div className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Verification & Evaluation Submitted Successfully!</span>
              </div>
              <p className="text-emerald-800 dark:text-emerald-300">
                Offer letter & evaluation rating recorded. Official Signed Digital Certificate has been generated for {activeReq.studentName}.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Offer Letter Upload Simulation */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                <label className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-500" /> Upload Signed Offer / Completion Document (PDF)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={offerFileName}
                    onChange={e => setOfferFileName(e.target.value)}
                    className="flex-1 p-2 bg-white dark:bg-slate-900 border rounded-xl"
                  />
                  <span className="px-3 py-2 bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 rounded-xl font-semibold">
                    Simulated PDF
                  </span>
                </div>
              </div>

              {/* Performance Evaluation Form */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-3">
                <label className="font-bold text-slate-900 dark:text-slate-100">
                  Employer Evaluation & Supervisor Feedback:
                </label>

                <div>
                  <span className="text-slate-500 block mb-1">Supervisor Rating (1 - 5 Stars):</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`p-1 rounded ${rating >= star ? 'text-amber-400' : 'text-slate-300'}`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-slate-500 block mb-1">Performance Feedback:</span>
                  <textarea
                    rows={3}
                    value={feedback}
                    onChange={e => setFeedback(e.target.value)}
                    className="w-full p-2.5 bg-white dark:bg-slate-900 border rounded-xl"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => handleAction('reject')}
                  className="px-4 py-2.5 text-xs font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 hover:bg-rose-200 rounded-xl transition"
                >
                  Reject Verification Request
                </button>
                <button
                  onClick={() => handleAction('approve')}
                  className="px-5 py-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-lg transition flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Verify Offer & Issue Completion Token
                </button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default ExternalVerificationPortal;
