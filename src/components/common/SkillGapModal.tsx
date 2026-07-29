import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Internship, SkillGapItem } from '../../types';
import { MOCK_SKILL_GAPS } from '../../mock/data';
import { Target, CheckCircle2, AlertTriangle, BookOpen, Clock, Sparkles, ExternalLink, X } from 'lucide-react';

interface SkillGapModalProps {
  internship?: Internship;
  onClose: () => void;
}

export const SkillGapModal: React.FC<SkillGapModalProps> = ({ internship, onClose }) => {
  const { student, internships } = useApp();
  const [selectedInternship, setSelectedInternship] = useState<Internship>(internship || internships[0]);
  const [learningPlanGenerated, setLearningPlanGenerated] = useState(false);

  // Compute matching & missing skills
  const studentSkills = new Set(student.skills.map(s => s.toLowerCase()));
  const requiredSkills = selectedInternship.requiredSkills;

  const matchedSkills = requiredSkills.filter(s => studentSkills.has(s.toLowerCase()));
  const missingSkills = requiredSkills.filter(s => !studentSkills.has(s.toLowerCase()));
  const matchPercentage = Math.round((matchedSkills.length / requiredSkills.length) * 100);

  // Get course recommendations for missing skills
  const skillGapDetails: SkillGapItem[] = missingSkills.map(skill => {
    const existing = MOCK_SKILL_GAPS.find(g => g.skill.toLowerCase().includes(skill.toLowerCase()));
    if (existing) return existing;
    return {
      skill,
      requiredFor: `${selectedInternship.title} @ ${selectedInternship.companyName}`,
      currentLevel: 'Missing',
      recommendedCourse: `Mastering ${skill} for Enterprise Applications`,
      estimatedTimeHours: 12,
      learningResourceUrl: `https://www.coursera.org/search?query=${encodeURIComponent(skill)}`
    };
  });

  const totalHours = skillGapDetails.reduce((acc, curr) => acc + curr.estimatedTimeHours, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-indigo-200 dark:border-indigo-800 bg-white dark:bg-slate-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="p-3 bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-2xl">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-[10px] font-bold bg-indigo-500 text-white rounded-md uppercase">
                AI Skill Gap Analyzer
              </span>
            </div>
            <h2 className="text-xl font-bold font-heading text-slate-900 dark:text-slate-100 mt-0.5">
              Skill Gap & Learning Roadmap
            </h2>
          </div>
        </div>

        {/* Internship Picker */}
        <div className="my-4">
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
            Target Internship Position:
          </label>
          <select
            value={selectedInternship.id}
            onChange={(e) => {
              const found = internships.find(i => i.id === e.target.value);
              if (found) setSelectedInternship(found);
            }}
            className="w-full text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {internships.map(item => (
              <option key={item.id} value={item.id}>
                {item.title} ({item.companyName}) — {item.department}
              </option>
            ))}
          </select>
        </div>

        {/* Match Percentage Summary Bar */}
        <div className="p-4 bg-gradient-to-r from-indigo-900 to-blue-950 text-white rounded-2xl shadow-lg my-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-indigo-200 font-medium">Competency Readiness Score</p>
              <h3 className="text-2xl font-black font-heading mt-0.5 text-white flex items-center gap-2">
                {matchPercentage}% Match
                <span className="text-xs font-normal px-2 py-0.5 bg-white/10 rounded-full text-indigo-200">
                  {matchedSkills.length} of {requiredSkills.length} skills matched
                </span>
              </h3>
            </div>
            <div className="text-right">
              <span className="text-xs text-indigo-300">Est. Learning Time</span>
              <p className="text-lg font-bold text-amber-300 flex items-center justify-end gap-1">
                <Clock className="w-4 h-4" /> ~{totalHours} Hours
              </p>
            </div>
          </div>

          <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mt-3">
            <div
              className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full transition-all duration-500"
              style={{ width: `${matchPercentage}%` }}
            />
          </div>
        </div>

        {/* Skill Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          
          {/* Matched Skills */}
          <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 rounded-2xl">
            <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5 uppercase mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Matched Skills ({matchedSkills.length})
            </h4>
            {matchedSkills.length === 0 ? (
              <p className="text-xs text-slate-400">No matching skills identified.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {matchedSkills.map((sk, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs font-medium bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 rounded-lg border border-emerald-300 dark:border-emerald-800"
                  >
                    ✓ {sk}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Missing Skills */}
          <div className="p-4 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 rounded-2xl">
            <h4 className="text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5 uppercase mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Skill Gaps Detected ({missingSkills.length})
            </h4>
            {missingSkills.length === 0 ? (
              <p className="text-xs text-emerald-600 font-semibold">🎉 You match all required skills for this position!</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {missingSkills.map((sk, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs font-medium bg-amber-100 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 rounded-lg border border-amber-300 dark:border-amber-800"
                  >
                    ⚠️ {sk}
                  </span>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Course Recommendations & Learning Roadmap */}
        {missingSkills.length > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-500" /> Recommended Actionable Courses
              </h4>
              <button
                onClick={() => setLearningPlanGenerated(!learningPlanGenerated)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition shadow"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {learningPlanGenerated ? 'Hide AI Roadmap' : 'Generate AI Learning Roadmap'}
              </button>
            </div>

            {learningPlanGenerated && (
              <div className="p-4 mb-4 bg-indigo-50/80 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 rounded-2xl text-xs space-y-2 text-indigo-950 dark:text-indigo-200">
                <p className="font-bold flex items-center gap-1 text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-4 h-4" /> Customized 3-Week Skill Acquisition Plan:
                </p>
                <ul className="list-disc list-inside space-y-1 text-[11px] leading-relaxed">
                  <li><strong>Week 1:</strong> Complete short video modules on {missingSkills[0] || 'core gap'} (~4 hours).</li>
                  <li><strong>Week 2:</strong> Build a hands-on mini-project integrating {missingSkills[1] || 'secondary skill'} with React & Node.js.</li>
                  <li><strong>Week 3:</strong> Publish code repository to GitHub and attach project link to your Student Digital Passport.</li>
                </ul>
              </div>
            )}

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {skillGapDetails.map((gap, i) => (
                <div
                  key={i}
                  className="p-3 bg-slate-50 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-slate-100">{gap.recommendedCourse}</span>
                      <span className="text-[9px] px-1.5 py-0.5 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 rounded font-semibold">
                        Gap: {gap.skill}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                      <span>Est: {gap.estimatedTimeHours} Hours</span> • <span>Self-Paced Online Module</span>
                    </p>
                  </div>
                  <a
                    href={gap.learningResourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/60 dark:hover:bg-indigo-800 text-indigo-700 dark:text-indigo-300 rounded-lg transition shrink-0"
                    title="Open Learning Resource"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default SkillGapModal;
