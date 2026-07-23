import React, { useState } from 'react';
import { Job, WorkerProfile, JobApplication, EscrowTransaction } from '../../types';
import { 
  PlusCircle, 
  Briefcase, 
  Users, 
  ShieldCheck, 
  DollarSign, 
  MessageSquare, 
  Star, 
  MapPin, 
  CheckCircle, 
  Clock, 
  FileText,
  Search,
  Award,
  Download
} from 'lucide-react';

interface ContractorDashboardProps {
  jobs: Job[];
  workers: WorkerProfile[];
  applications: JobApplication[];
  escrows: EscrowTransaction[];
  onOpenPostJob: () => void;
  onSelectWorker: (worker: WorkerProfile) => void;
  onOpenChat: () => void;
  onOpenEscrowModal: (workerName: string, jobTitle: string, amount: number) => void;
  onReleaseEscrow: (escrowId: string) => void;
  onUpdateAppStatus: (appId: string, status: JobApplication['status']) => void;
}

export const ContractorDashboard: React.FC<ContractorDashboardProps> = ({
  jobs,
  workers,
  applications,
  escrows,
  onOpenPostJob,
  onSelectWorker,
  onOpenChat,
  onOpenEscrowModal,
  onReleaseEscrow,
  onUpdateAppStatus
}) => {
  const [activeTab, setActiveTab] = useState<'jobs' | 'applications' | 'escrow' | 'hired'>('jobs');

  const myJobs = jobs.filter(j => j.contractorId === 'c-1');
  const myApplications = applications.filter(a => a.contractorId === 'c-1');
  const totalEscrowHeld = escrows.filter(e => e.status === 'held_in_escrow').reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="py-10 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Contractor Header Card */}
        <div className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700/80 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
              alt="Apex Commercial Builders"
              className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-stone-100">
                  Apex Commercial Builders Inc.
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Verified Hiring Account
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                Commercial & Luxury Residential Contractor • Denver, CO
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={onOpenChat}
              className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 font-bold text-xs hover:bg-stone-100 dark:hover:bg-stone-700 transition"
            >
              <MessageSquare className="w-4 h-4" /> Messages
            </button>
            <button
              onClick={onOpenPostJob}
              className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs shadow-md transition"
            >
              <PlusCircle className="w-4 h-4" /> Post a Job
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Active Jobs</span>
            <div className="text-2xl font-black text-stone-900 dark:text-stone-100 mt-1">{myJobs.length} Posted</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Applications</span>
            <div className="text-2xl font-black text-amber-700 dark:text-amber-400 mt-1">{myApplications.length} Received</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Escrow Balance</span>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400 mt-1">${totalEscrowHeld.toLocaleString()}</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Hired Artisans</span>
            <div className="text-2xl font-black text-stone-900 dark:text-stone-100 mt-1">4 Active</div>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700/80 p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-700 pb-3 overflow-x-auto">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                activeTab === 'jobs' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              My Job Contracts ({myJobs.length})
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                activeTab === 'applications' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Artisan Proposals ({myApplications.length})
            </button>
            <button
              onClick={() => setActiveTab('escrow')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                activeTab === 'escrow' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Escrow & Milestones
            </button>
          </div>

          {/* Tab 1: My Jobs */}
          {activeTab === 'jobs' && (
            <div className="space-y-4">
              {myJobs.map((job) => (
                <div key={job.id} className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-700 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">{job.category}</span>
                    <h4 className="text-base font-bold text-stone-900 dark:text-stone-100">{job.title}</h4>
                    <p className="text-xs text-stone-500">{job.location} • Posted {job.postedDate} • Deadline: {job.deadline}</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <div className="text-base font-black text-emerald-700 dark:text-emerald-400">${job.budget.toLocaleString()}</div>
                      <div className="text-[10px] text-stone-400">{job.applicantsCount} Applicants</div>
                    </div>
                    <button
                      onClick={() => onOpenEscrowModal('Marcus Vance', job.title, Math.round(job.budget * 0.5))}
                      className="px-3.5 py-2 rounded-xl bg-amber-700 text-white font-bold text-xs hover:bg-amber-800 transition"
                    >
                      Fund Escrow
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Applications */}
          {activeTab === 'applications' && (
            <div className="space-y-4">
              {myApplications.map((app) => (
                <div key={app.id} className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-700 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={app.workerAvatar} alt={app.workerName} className="w-10 h-10 rounded-full object-cover border border-amber-500" />
                      <div>
                        <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">{app.workerName}</h4>
                        <div className="text-[10px] text-amber-700 dark:text-amber-400 font-bold">{app.workerTrade} Specialty</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-base font-black text-emerald-700 dark:text-emerald-400">${app.bidAmount.toLocaleString()} Quote</div>
                      <div className="text-[10px] text-stone-400">Est. Time: {app.estimatedDays} Days</div>
                    </div>
                  </div>

                  <p className="text-xs text-stone-700 dark:text-stone-300 italic bg-white dark:bg-stone-800 p-3 rounded-xl border border-stone-200 dark:border-stone-700">
                    "{app.proposalText}"
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[10px] text-stone-400">Status: <strong className="capitalize text-amber-700 dark:text-amber-400">{app.status}</strong></span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateAppStatus(app.id, 'shortlisted')}
                        className="px-3 py-1.5 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-bold"
                      >
                        Shortlist
                      </button>
                      <button
                        onClick={() => {
                          onUpdateAppStatus(app.id, 'hired');
                          onOpenEscrowModal(app.workerName, app.jobTitle, app.bidAmount);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-700 text-white text-xs font-bold"
                      >
                        Hire & Fund Escrow
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 3: Escrow Milestones */}
          {activeTab === 'escrow' && (
            <div className="space-y-4">
              {escrows.map((esc) => (
                <div key={esc.id} className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Escrow Transaction #{esc.id}
                    </span>
                    <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">{esc.milestoneTitle}</h4>
                    <p className="text-xs text-stone-500">Artisan: {esc.workerName} • Created {esc.createdAt}</p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <div className="text-lg font-black text-emerald-700 dark:text-emerald-400">${esc.amount.toLocaleString()}</div>
                      <span className="text-[10px] font-bold capitalize text-amber-700">{esc.status.replace(/_/g, ' ')}</span>
                    </div>

                    {esc.status === 'held_in_escrow' ? (
                      <button
                        onClick={() => onReleaseEscrow(esc.id)}
                        className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs"
                      >
                        Release Payout
                      </button>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        Released
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
