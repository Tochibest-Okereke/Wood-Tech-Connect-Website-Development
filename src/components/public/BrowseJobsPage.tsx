import React, { useState, useMemo } from 'react';
import { Job, TradeCategory } from '../../types';
import { 
  Search, 
  Briefcase, 
  MapPin, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  SlidersHorizontal,
  PlusCircle,
  Clock
} from 'lucide-react';

interface BrowseJobsPageProps {
  jobs: Job[];
  onSelectJob: (job: Job) => void;
  onApplyJob: (job: Job) => void;
  onOpenPostJob: () => void;
}

export const BrowseJobsPage: React.FC<BrowseJobsPageProps> = ({
  jobs,
  onSelectJob,
  onApplyJob,
  onOpenPostJob
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [budgetType, setBudgetType] = useState<string>('All');
  const [minBudget, setMinBudget] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'newest' | 'budget_high' | 'applicants'>('newest');

  const filteredJobs = useMemo(() => {
    return jobs.filter(j => {
      const textMatch = `${j.title} ${j.description} ${j.location} ${j.contractorCompany} ${j.requiredSkills.join(' ')}`.toLowerCase().includes(searchTerm.toLowerCase());
      const catMatch = selectedCategory === 'All' || j.category === selectedCategory;
      const typeMatch = budgetType === 'All' || j.budgetType === budgetType;
      const budgetMatch = j.budget >= minBudget;

      return textMatch && catMatch && typeMatch && budgetMatch && j.status === 'open';
    }).sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
      if (sortBy === 'budget_high') return b.budget - a.budget;
      if (sortBy === 'applicants') return a.applicantsCount - b.applicantsCount;
      return 0;
    });
  }, [jobs, searchTerm, selectedCategory, budgetType, minBudget, sortBy]);

  return (
    <div className="py-10 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
              Browse Verified Construction Jobs
            </h1>
            <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
              Apply to active timber framing, roofing, cabinetry, welding, and site contracts with guaranteed Escrow payments.
            </p>
          </div>

          <button
            onClick={onOpenPostJob}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs shadow-md transition shrink-0"
          >
            <PlusCircle className="w-4 h-4" /> Post a Job
          </button>
        </div>

        {/* Directory Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Filter Drawer */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700/80 p-5 shadow-sm space-y-5 sticky top-20">
              
              <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-700">
                <span className="font-extrabold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-amber-700" /> Filter Jobs
                </span>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('All');
                    setBudgetType('All');
                    setMinBudget(0);
                  }}
                  className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Trade Category */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs font-medium text-stone-800 dark:text-stone-200 focus:outline-none"
                >
                  <option value="All">All Categories</option>
                  <option value="Carpentry">Carpentry & Framing</option>
                  <option value="Furniture Making">Furniture & Cabinetry</option>
                  <option value="Roofing">Roofing & Trussing</option>
                  <option value="Welding & Metalwork">Welding & Metalwork</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Painting & Finishing">Painting & Finishing</option>
                  <option value="Masonry & General">Masonry & Concrete</option>
                </select>
              </div>

              {/* Pay Structure */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider">
                  Budget Structure
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {['All', 'fixed', 'hourly'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setBudgetType(type)}
                      className={`py-1.5 rounded-lg text-xs font-bold capitalize transition border ${
                        budgetType === type
                          ? 'bg-amber-700 text-white border-amber-700'
                          : 'bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Minimum Budget Filter */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-stone-800 dark:text-stone-200">
                  <span>Minimum Budget</span>
                  <span className="text-amber-700 dark:text-amber-400">${minBudget}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  step="500"
                  value={minBudget}
                  onChange={(e) => setMinBudget(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

            </div>
          </div>

          {/* Right Jobs Board */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Top Search & Sort */}
            <div className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700 p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search job title, skills, location..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs font-medium text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-xs text-stone-500 font-medium">
                  Showing <strong className="text-stone-900 dark:text-stone-100">{filteredJobs.length}</strong> active jobs
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs font-bold text-stone-800 dark:text-stone-200 focus:outline-none"
                >
                  <option value="newest">Sort: Newest First</option>
                  <option value="budget_high">Sort: Highest Budget</option>
                  <option value="applicants">Sort: Fewest Applicants</option>
                </select>
              </div>

            </div>

            {/* Jobs List */}
            {filteredJobs.length === 0 ? (
              <div className="bg-white dark:bg-stone-800 rounded-2xl p-12 text-center space-y-3 border border-stone-200 dark:border-stone-700">
                <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 flex items-center justify-center mx-auto">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">No Jobs Found Matching Criteria</h3>
                <p className="text-xs text-stone-500 max-w-md mx-auto">
                  Try clearing your search query or adjusting budget filters to see more active contracts.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700/80 p-6 shadow-sm hover:shadow-md transition duration-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group"
                  >
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-[10px] font-extrabold uppercase">
                          {job.category}
                        </span>
                        {job.isFeatured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-stone-900 dark:bg-stone-100 text-amber-400 dark:text-stone-900 text-[10px] font-bold">
                            ★ Featured Contract
                          </span>
                        )}
                        <span className="text-[11px] text-stone-400">
                          Posted {job.postedDate}
                        </span>
                      </div>

                      <h3
                        onClick={() => onSelectJob(job)}
                        className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-800 dark:hover:text-amber-400 transition cursor-pointer"
                      >
                        {job.title}
                      </h3>

                      <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 dark:text-stone-400 pt-1">
                        <span className="flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-200">
                          <Briefcase className="w-3.5 h-3.5 text-amber-700" /> {job.contractorCompany}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-700" /> {job.location}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-amber-700" /> Due: {job.deadline}
                        </span>
                        <span>•</span>
                        <span className="text-amber-700 dark:text-amber-400 font-medium">
                          {job.applicantsCount} Applicants
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.requiredSkills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-[10px] font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-stone-100 dark:border-stone-700 shrink-0 gap-3">
                      <div className="text-left md:text-right">
                        <div className="text-xl font-black text-emerald-700 dark:text-emerald-400">
                          ${job.budget.toLocaleString()}
                          <span className="text-xs font-normal text-stone-500">
                            {job.budgetType === 'hourly' ? '/hr' : job.budgetType === 'daily' ? '/day' : ' total'}
                          </span>
                        </div>
                        <div className="text-[10px] text-stone-400 font-medium flex items-center gap-1 md:justify-end">
                          <ShieldCheck className="w-3 h-3 text-emerald-500" /> Escrow Secured
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onSelectJob(job)}
                          className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-600 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold transition"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => onApplyJob(job)}
                          className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold transition shadow-sm"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
