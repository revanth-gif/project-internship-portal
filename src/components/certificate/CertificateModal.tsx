import React, { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import confetti from 'canvas-confetti';
import { Certificate } from '../../types';
import { Award, ShieldCheck, Printer, Download, X, QrCode, Sparkles } from 'lucide-react';

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  const certRef = useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // Trigger celebratory confetti on view
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-10 shadow-2xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900">
        
        {/* Top Control Bar */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-200 dark:border-slate-800 print:hidden">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-500" />
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-slate-100">
              Verified Digital Certificate
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow transition"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificate Frame */}
        <div
          ref={certRef}
          className="p-8 sm:p-12 border-8 border-double border-amber-500/40 rounded-2xl bg-gradient-to-b from-amber-50/40 via-white to-amber-50/20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-center relative shadow-inner overflow-hidden"
        >
          {/* Background watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <Award className="w-96 h-96 text-amber-500" />
          </div>

          <div className="relative z-10">
            
            {/* Institution Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 rounded-full text-xs font-bold border border-amber-300 dark:border-amber-800 uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" /> InternSphere AI Academic Accreditation
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-slate-100 tracking-tight">
              Certificate of Internship Excellence
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 italic">
              This official credential verifies the successful completion of university accredited internship training.
            </p>

            <div className="my-8">
              <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">This is awarded to</p>
              <h2 className="text-2xl sm:text-3xl font-black font-heading text-indigo-600 dark:text-indigo-400 mt-1">
                {certificate.studentName}
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-2" />
            </div>

            <p className="max-w-xl mx-auto text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              For demonstrating exceptional performance, technical competence, and complete attendance as a{' '}
              <strong className="text-slate-900 dark:text-slate-100 font-bold">{certificate.internshipTitle}</strong> at{' '}
              <strong className="text-slate-900 dark:text-slate-100 font-bold">{certificate.companyName}</strong> for a total duration of{' '}
              <strong>{certificate.duration}</strong>.
            </p>

            {/* Verification Footer with QR */}
            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
              
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white rounded-xl border border-slate-200 shadow-sm">
                  <QRCodeSVG value={certificate.qrCodeUrl} size={70} />
                </div>
                <div className="text-[10px] space-y-1">
                  <p className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> QR Authenticity Verified
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 font-mono">Serial: {certificate.serialNumber}</p>
                  <p className="text-slate-500 dark:text-slate-400 font-mono truncate max-w-[200px]" title={certificate.blockchainHash}>
                    Hash: {certificate.blockchainHash.slice(0, 16)}...
                  </p>
                </div>
              </div>

              <div className="text-center sm:text-right">
                <div className="w-40 border-b border-slate-400 dark:border-slate-600 mb-1 pb-2 font-heading font-extrabold text-xs text-slate-800 dark:text-slate-200">
                  Dr. Sarah Jenkins
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Head of Academic Placement Cell</p>
                <p className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 mt-0.5">Date Issued: {certificate.issueDate}</p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CertificateModal;
