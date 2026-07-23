import React from 'react';
import { Job } from '../../types';
import { Briefcase, MapPin, Calendar, DollarSign, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

interface FeaturedJobsProps {
  jobs: Job[];
  onSelectJob: (job: Job) => void;
  onApplyJob: (job: Job) => void;
  setCurrentView: (view: string) => void;
}

export const FeaturedJobs: React.FC<FeaturedJobsProps> = ({
  jobs,
  onSelectJob,
  onApplyJob,
  setCurrentView
}) => {
  const openJobs = jobs.filter(j => j.status === 'open').slice(0, 4);

  return (
    <section className="py-16 sm:py-24 bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
              Verified Construction Jobs
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight mt-2">
              Recent Job Opportunities
            </h2>
            <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm mt-1">
              Apply directly to hiring contractors with guaranteed Escrow milestone payments.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('browse-jobs')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-300 transition"
          >
            Explore All {jobs.length} Jobs <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          {openJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white dark:bg-stone-800/90 rounded-r-xl border-y border-r border-stone-200 dark:border-stone-700/80 border-l-4 border-l-amber-600 p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group"
            >
              <div className="space-y-2 flex-1">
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
                  className="text-base sm:text-lg font-bold text-stone-900 dark:text-stone-100 hover:text-amber-800 dark:hover:text-amber-400 transition cursor-pointer"
                >
                  {job.title}
                </h3>

                <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 max-w-3xl leading-relaxed">
                  {job.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 dark:text-stone-400 pt-1">
                  <span className="flex items-center gap-1 font-semibold text-stone-800 dark:text-stone-200">
                    <Briefcase className="w-3.5 h-3.5 text-amber-600" /> {job.contractorCompany}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" /> {job.location}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" /> Due: {job.deadline}
                  </span>
                </div>
              </div>

              {/* Right Budget & Apply CTA */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 border-stone-100 dark:border-stone-700/60 shrink-0 gap-3">
                <div className="text-left sm:text-right">
                  <div className="text-xl font-black text-emerald-700 dark:text-emerald-400">
                    ${job.budget.toLocaleString()}
                    <span className="text-xs font-normal text-stone-500">
                      {job.budgetType === 'hourly' ? '/hr' : job.budgetType === 'daily' ? '/day' : ' total'}
                    </span>
                  </div>
                  <div className="text-[10px] text-stone-400 font-medium flex items-center gap-1 sm:justify-end">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> 100% Escrow Secured
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectJob(job)}
                    className="px-3 py-2 bg-stone-50 border border-stone-200 hover:bg-stone-100 text-stone-700 text-xs font-bold rounded uppercase tracking-wider transition"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => onApplyJob(job)}
                    className="px-4 py-2 bg-[#4A3728] hover:bg-[#3A2C20] text-white text-xs font-bold rounded uppercase tracking-wider transition shadow-sm"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
