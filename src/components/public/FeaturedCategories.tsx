import React from 'react';
import { CATEGORIES_DATA } from '../../data/mockData';
import { TradeCategory } from '../../types';
import { ArrowRight, Users, Briefcase, DollarSign } from 'lucide-react';

interface FeaturedCategoriesProps {
  onSelectCategory: (category: TradeCategory) => void;
  setCurrentView: (view: string) => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({
  onSelectCategory,
  setCurrentView
}) => {
  return (
    <section className="py-16 sm:py-24 bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
              Specialized Trades
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight mt-2">
              Browse Artisans by Category
            </h2>
            <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm mt-1">
              Find pre-screened specialists across carpentry, roofing, fine furniture, metalwork, and site utilities.
            </p>
          </div>

          <button
            onClick={() => setCurrentView('categories')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-400 hover:text-amber-900 dark:hover:text-amber-300 transition"
          >
            Explore All 9 Categories <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                setCurrentView('browse-workers');
              }}
              className="group relative bg-white dark:bg-stone-800/80 rounded-2xl border border-stone-200 dark:border-stone-700/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              {/* Photo Header */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-transparent" />
                
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="text-lg font-extrabold tracking-tight group-hover:text-amber-300 transition">
                    {cat.name}
                  </h3>
                  <div className="flex items-center gap-3 text-[11px] text-stone-300 mt-1">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-amber-400" /> {cat.workerCount} Workers
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3 h-3 text-amber-400" /> {cat.jobCount} Active Jobs
                    </span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>

                <div className="pt-3 mt-3 border-t border-stone-100 dark:border-stone-700/60 flex items-center justify-between text-xs font-semibold">
                  <span className="text-stone-500 dark:text-stone-400 flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> Avg Rate: <strong className="text-stone-900 dark:text-stone-100">${cat.avgHourlyRate}/hr</strong>
                  </span>
                  <span className="text-amber-700 dark:text-amber-400 font-bold group-hover:translate-x-1 transition duration-200 flex items-center gap-1">
                    Hire <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
