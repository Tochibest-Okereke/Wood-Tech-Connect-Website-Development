import React, { useState } from 'react';
import { WorkerProfile, JobApplication, EscrowTransaction } from '../../types';
import { 
  UserCheck, 
  Award, 
  ShieldCheck, 
  DollarSign, 
  MessageSquare, 
  Star, 
  MapPin, 
  Briefcase, 
  CheckCircle, 
  Upload, 
  Plus, 
  Image as ImageIcon,
  Clock
} from 'lucide-react';

interface WorkerDashboardProps {
  workers: WorkerProfile[];
  applications: JobApplication[];
  escrows: EscrowTransaction[];
  onOpenChat: () => void;
  onUpdateWorkerProfile: (updated: Partial<WorkerProfile>) => void;
}

export const WorkerDashboard: React.FC<WorkerDashboardProps> = ({
  workers,
  applications,
  escrows,
  onOpenChat,
  onUpdateWorkerProfile
}) => {
  const currentWorker = workers[0]; // Marcus Vance as default worker profile
  const myApplications = applications.filter(a => a.workerId === currentWorker.id);
  const myEscrows = escrows.filter(e => e.workerName.includes('Marcus'));
  const totalEarned = myEscrows.filter(e => e.status === 'released_to_worker').reduce((sum, e) => sum + e.amount, 0);

  const [activeTab, setActiveTab] = useState<'applications' | 'portfolio' | 'certifications'>('applications');
  const [newPortfolioTitle, setNewPortfolioTitle] = useState('');
  const [newPortfolioImg, setNewPortfolioImg] = useState('');

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPortfolioTitle) return;

    const newPortfolioItem = {
      id: `p-${Date.now()}`,
      title: newPortfolioTitle,
      description: 'Custom craftsmanship completed on-site with hand-cut joinery.',
      imageUrl: newPortfolioImg || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600',
      completedDate: '2026'
    };

    onUpdateWorkerProfile({
      portfolio: [...currentWorker.portfolio, newPortfolioItem]
    });

    setNewPortfolioTitle('');
    setNewPortfolioImg('');
    alert('Portfolio project successfully added to your public profile!');
  };

  return (
    <div className="py-10 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Worker Header Card */}
        <div className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700/80 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={currentWorker.avatar}
              alt={currentWorker.name}
              className="w-20 h-20 rounded-2xl object-cover border-4 border-amber-500 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-stone-100">
                  {currentWorker.name}
                </h1>
                {currentWorker.isVerified && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Verified Journeyman
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                {currentWorker.title} • {currentWorker.location}
              </p>
              <div className="flex items-center gap-3 text-xs text-stone-500 mt-1">
                <span className="flex items-center gap-1 text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500" /> {currentWorker.rating} ({currentWorker.totalReviews} Reviews)
                </span>
                <span>•</span>
                <span><strong>${currentWorker.hourlyRate}</strong>/hr</span>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenChat}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs shadow-md transition"
          >
            <MessageSquare className="w-4 h-4" /> Open Messages
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Completed Contracts</span>
            <div className="text-2xl font-black text-stone-900 dark:text-stone-100 mt-1">{currentWorker.jobsCompleted} Jobs</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Active Applications</span>
            <div className="text-2xl font-black text-amber-700 dark:text-amber-400 mt-1">{myApplications.length} Bids</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Total Payouts Earned</span>
            <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400 mt-1">${totalEarned.toLocaleString()}</div>
          </div>

          <div className="bg-white dark:bg-stone-800 p-5 rounded-2xl border border-stone-200 dark:border-stone-700 shadow-sm">
            <span className="text-stone-400 text-[10px] font-bold uppercase block">Response Rate</span>
            <div className="text-2xl font-black text-stone-900 dark:text-stone-100 mt-1">{currentWorker.responseRate}</div>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <div className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700/80 p-6 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-700 pb-3">
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'applications' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Applied Contracts ({myApplications.length})
            </button>
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'portfolio' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Craft Portfolio Manager ({currentWorker.portfolio.length})
            </button>
            <button
              onClick={() => setActiveTab('certifications')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'certifications' ? 'bg-amber-700 text-white shadow-sm' : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700'
              }`}
            >
              Verify OSHA & Licenses
            </button>
          </div>

          {activeTab === 'applications' && (
            <div className="space-y-4">
              {myApplications.map((app) => (
                <div key={app.id} className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">{app.workerTrade}</span>
                    <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">{app.jobTitle}</h4>
                    <p className="text-xs text-stone-500">Contractor: {app.contractorName} • Submitted {app.appliedDate}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-base font-black text-emerald-700 dark:text-emerald-400">${app.bidAmount.toLocaleString()} Bid</div>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 uppercase">
                      {app.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              {/* Add New Portfolio Form */}
              <form onSubmit={handleAddPortfolio} className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-900/80 border border-stone-200 dark:border-stone-700 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-700">Add New Work Sample</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={newPortfolioTitle}
                    onChange={(e) => setNewPortfolioTitle(e.target.value)}
                    placeholder="Project Title (e.g. Timber Frame Pavilion)"
                    className="px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
                  />
                  <input
                    type="url"
                    value={newPortfolioImg}
                    onChange={(e) => setNewPortfolioImg(e.target.value)}
                    placeholder="Image URL (or leave blank for photo preset)"
                    className="px-3.5 py-2 rounded-xl bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-700 text-white font-bold text-xs"
                >
                  Upload Work Sample
                </button>
              </form>

              {/* Grid of Portfolio */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {currentWorker.portfolio.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-stone-200 dark:border-stone-700 overflow-hidden bg-stone-50 dark:bg-stone-900">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-36 object-cover" />
                    <div className="p-3">
                      <h5 className="text-xs font-bold text-stone-900 dark:text-stone-100">{item.title}</h5>
                      <p className="text-[10px] text-stone-500">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="space-y-4 max-w-xl">
              <h4 className="text-xs font-bold uppercase text-stone-400">Your Active Certifications</h4>
              {currentWorker.certifications.map((c) => (
                <div key={c} className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Award className="w-4 h-4 text-amber-700" /> {c}
                  </div>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">Verified</span>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
