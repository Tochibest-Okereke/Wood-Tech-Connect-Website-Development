import React, { useState } from 'react';
import { Job } from '../../types';
import { 
  X, 
  Briefcase, 
  MapPin, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  Clock, 
  FileText, 
  Send,
  CheckCircle,
  Star
} from 'lucide-react';

interface JobDetailModalProps {
  job: Job | null;
  onClose: () => void;
  onApplyJob: (job: Job) => void;
  onOpenChat: () => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({
  job,
  onClose,
  onApplyJob,
  onOpenChat
}) => {
  if (!job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto text-stone-900 dark:text-stone-100 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header */}
        <div className="space-y-3 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase">
              {job.category}
            </span>
            <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> 100% Escrow Funded
            </span>
            <span className="text-xs text-stone-400">
              Posted {job.postedDate}
            </span>
          </div>

          <h2 className="text-xl sm:text-3xl font-black text-stone-900 dark:text-stone-100">
            {job.title}
          </h2>

          <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 dark:text-stone-400">
            <span className="flex items-center gap-1 font-bold text-stone-900 dark:text-stone-200">
              <Briefcase className="w-4 h-4 text-amber-700" /> {job.contractorCompany}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-amber-700" /> {job.location}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-amber-700" /> Deadline: {job.deadline}
            </span>
          </div>
        </div>

        {/* Budget & Applicants Banner */}
        <div className="bg-stone-50 dark:bg-stone-800/80 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-stone-500 text-xs font-bold uppercase block">Contract Budget</span>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">
              ${job.budget.toLocaleString()}
              <span className="text-xs font-medium text-stone-500">
                {job.budgetType === 'hourly' ? '/hr' : job.budgetType === 'daily' ? '/day' : ' total'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-stone-900 dark:text-stone-100">{job.applicantsCount} Applicants</div>
              <div className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold">Active Reviewing</div>
            </div>
            <button
              onClick={() => {
                onClose();
                onApplyJob(job);
              }}
              className="px-6 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shadow-md transition"
            >
              Apply for Contract
            </button>
          </div>
        </div>

        {/* Job Description */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">Project Description & Scope</h4>
          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-line">
            {job.description}
          </p>
        </div>

        {/* Required Skills & Blueprints */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">Required Skills & Tools</h4>
          <div className="flex flex-wrap gap-2">
            {job.requiredSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-xl bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-xs font-bold border border-stone-200 dark:border-stone-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Contractor Credentials */}
        <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={job.contractorAvatar}
              alt={job.contractorName}
              className="w-10 h-10 rounded-full object-cover border border-amber-500"
            />
            <div>
              <h5 className="text-xs font-bold text-stone-900 dark:text-stone-100">{job.contractorCompany}</h5>
              <div className="text-[10px] text-stone-400 flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {job.contractorRating} Rating • Verified Hiring Client
              </div>
            </div>
          </div>

          <button
            onClick={onOpenChat}
            className="px-4 py-2 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-xs font-bold text-stone-800 dark:text-stone-200"
          >
            Ask Client Question
          </button>
        </div>

      </div>
    </div>
  );
};
