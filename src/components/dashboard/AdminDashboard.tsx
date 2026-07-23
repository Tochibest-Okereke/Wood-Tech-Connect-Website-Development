import React, { useState } from 'react';
import { WorkerProfile, Job, EscrowTransaction } from '../../types';
import { 
  ShieldCheck, 
  Users, 
  Briefcase, 
  DollarSign, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  BarChart2, 
  Search,
  Lock,
  Award
} from 'lucide-react';

interface AdminDashboardProps {
  workers: WorkerProfile[];
  jobs: Job[];
  escrows: EscrowTransaction[];
  onApproveWorker: (workerId: string) => void;
  onApproveJob: (jobId: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  workers,
  jobs,
  escrows,
  onApproveWorker,
  onApproveJob
}) => {
  const [activeTab, setActiveTab] = useState<'verifications' | 'jobs' | 'escrows'>('verifications');

  const pendingWorkers = workers.filter(w => !w.isVerified);
  const totalVolume = escrows.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="py-10 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="bg-stone-900 text-stone-100 rounded-3xl border border-stone-800 p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase border border-amber-500/30">
              Platform Administration
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Wood-Tech Connect Executive Control Panel
            </h1>
            <p className="text-xs text-stone-400">
              Platform Marketplace Monitoring • Escrow Audits • License Approvals
            </p>
          </div>

          <div className="bg-stone-800 p-4 rounded-2xl border border-stone-700 text-right shrink-0">
            <span className="text-[10px] text-stone-400 uppercase font-bold block">Total Escrow Volume (GMV)</span>
            <div className="text-2xl font-black text-amber-400">${totalVolume.toLocaleString()}</div>
          </div>
        </div>

        {/* Admin Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Total Registered Workers</span>
            <div className="text-2xl font-black text-stone-900 dark:text-stone-100 mt-1">{workers.length} Artisans</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Active Job Postings</span>
            <div className="text-2xl font-black text-stone-900 dark:text-stone-100 mt-1">{jobs.length} Contracts</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Pending Verifications</span>
            <div className="text-2xl font-black text-amber-700 dark:text-amber-400 mt-1">{pendingWorkers.length} Waiting</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Active Escrows</span>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400 mt-1">{escrows.length} Funded</div>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700/80 p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-700 pb-3">
            <button
              onClick={() => setActiveTab('verifications')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'verifications' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Artisan Verification Queue ({pendingWorkers.length})
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'jobs' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Job Contract Oversight ({jobs.length})
            </button>
            <button
              onClick={() => setActiveTab('escrows')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'escrows' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Escrow Audit Log
            </button>
          </div>

          {activeTab === 'verifications' && (
            <div className="space-y-4">
              {pendingWorkers.length === 0 ? (
                <div className="text-center py-10 text-xs text-stone-500">
                  <CheckCircle className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                  All artisan profiles have been fully verified and approved!
                </div>
              ) : (
                pendingWorkers.map((worker) => (
                  <div key={worker.id} className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={worker.avatar} alt={worker.name} className="w-12 h-12 rounded-xl object-cover border border-amber-500" />
                      <div>
                        <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">{worker.name}</h4>
                        <div className="text-xs text-stone-500">{worker.title} • {worker.location}</div>
                        <div className="text-[10px] text-amber-700 dark:text-amber-400 font-bold mt-0.5">
                          Submitted License: Red Seal Timber Framer #98421
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onApproveWorker(worker.id);
                        alert(`Approved ${worker.name}! Identity verified badge granted.`);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-sm"
                    >
                      Approve & Grant Verified Badge
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'jobs' && (
            <div className="space-y-3">
              {jobs.map((job) => (
                <div key={job.id} className="p-4 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-stone-900 dark:text-stone-100">{job.title}</h5>
                    <div className="text-[10px] text-stone-500">{job.contractorCompany} • ${job.budget.toLocaleString()} • {job.location}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">Approved</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'escrows' && (
            <div className="space-y-3">
              {escrows.map((esc) => (
                <div key={esc.id} className="p-4 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-stone-900 dark:text-stone-100">Escrow #{esc.id}</span>
                    <div className="text-[10px] text-stone-500">{esc.milestoneTitle} ({esc.workerName})</div>
                  </div>
                  <div className="text-right font-extrabold text-emerald-700 dark:text-emerald-400">
                    ${esc.amount.toLocaleString()}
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
