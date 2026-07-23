import React from 'react';
import { WorkerProfile } from '../../types';
import { Star, ShieldCheck, MapPin, Award, CheckCircle, ArrowRight, MessageSquare, Briefcase } from 'lucide-react';

interface FeaturedWorkersProps {
  workers: WorkerProfile[];
  onSelectWorker: (worker: WorkerProfile) => void;
  onHireWorker: (worker: WorkerProfile) => void;
  setCurrentView: (view: string) => void;
}

export const FeaturedWorkers: React.FC<FeaturedWorkersProps> = ({
  workers,
  onSelectWorker,
  onHireWorker,
  setCurrentView
}) => {
  const topWorkers = workers.slice(0, 4);

  return (
    <section className="py-16 sm:py-24 bg-stone-100 dark:bg-stone-900/40 border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
              Top Rated Talent
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight mt-2">
              Featured Verified Artisans
            </h2>
            <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm mt-1">
              Hand-picked master carpenters, roofers, and specialists with proven project histories and 100% verified credentials.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('browse-workers')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-300 transition"
          >
            Browse All {workers.length} Workers <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Worker Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topWorkers.map((worker) => (
            <div
              key={worker.id}
              className="bg-white dark:bg-stone-800/90 rounded-2xl border border-stone-200 dark:border-stone-700/80 p-5 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Profile Photo & Badges */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="relative">
                    <img
                      src={worker.avatar}
                      alt={worker.name}
                      className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-500 shadow-md group-hover:scale-105 transition"
                    />
                    {worker.isVerified && (
                      <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5" title="Identity & Craft Verified">
                        <CheckCircle className="w-4 h-4 fill-emerald-500 text-white" />
                      </div>
                    )}
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-black text-amber-700 dark:text-amber-400">
                      ${worker.hourlyRate}<span className="text-xs font-medium text-stone-500">/hr</span>
                    </div>
                    <div className="text-[10px] text-stone-500 font-medium">
                      or ${worker.dailyRate}/day
                    </div>
                    {worker.isAvailable ? (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                        Available Now
                      </span>
                    ) : (
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-700 text-stone-500 text-[10px] font-bold">
                        Booked
                      </span>
                    )}
                  </div>
                </div>

                {/* Name & Title */}
                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-800 dark:hover:text-amber-400 transition">
                  {worker.name}
                </h3>
                <p className="text-xs font-semibold text-stone-600 dark:text-stone-300 mt-0.5 line-clamp-1">
                  {worker.title}
                </p>

                {/* Location & Rating */}
                <div className="flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400 mt-2">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <strong className="text-stone-900 dark:text-stone-200">{worker.rating}</strong> ({worker.totalReviews})
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 line-clamp-1">
                    <MapPin className="w-3.5 h-3.5 text-amber-700" /> {worker.location.split('(')[0]}
                  </span>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {worker.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-[10px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                  {worker.skills.length > 3 && (
                    <span className="text-[10px] text-stone-400 font-medium self-center">
                      +{worker.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Actions Footer */}
              <div className="pt-4 mt-4 border-t border-stone-100 dark:border-stone-700/60 grid grid-cols-2 gap-2">
                <button
                  onClick={() => onSelectWorker(worker)}
                  className="w-full py-2 px-3 bg-stone-50 border border-stone-200 text-stone-700 text-xs font-bold rounded hover:bg-stone-100 transition text-center uppercase tracking-wider"
                >
                  VIEW PROFILE
                </button>
                <button
                  onClick={() => onHireWorker(worker)}
                  className="w-full py-2 px-3 bg-[#4A3728] hover:bg-[#3A2C20] text-white text-xs font-bold rounded transition shadow-sm text-center uppercase tracking-wider"
                >
                  HIRE NOW
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
