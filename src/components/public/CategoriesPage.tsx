import React from 'react';
import { CATEGORIES_DATA } from '../../data/mockData';
import { TradeCategory } from '../../types';
import { Users, Briefcase, DollarSign, ArrowRight, ShieldCheck, Award } from 'lucide-react';

interface CategoriesPageProps {
  onSelectCategory: (category: TradeCategory) => void;
  setCurrentView: (view: string) => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({ onSelectCategory, setCurrentView }) => {
  return (
    <div className="py-12 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Trades & Crafts Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Explore Construction Trade Specialties
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            From timber frame joinery and fine cabinetmaking to standing seam metal roofing and 3-phase commercial electrical.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES_DATA.map((cat) => (
            <div
              key={cat.id}
              className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="text-xl font-black">{cat.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-amber-300 font-medium mt-1">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {cat.workerCount} Workers</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> {cat.jobCount} Active Jobs</span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                  {cat.description}
                </p>

                <div className="pt-4 border-t border-stone-100 dark:border-stone-700 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase font-bold block">Average Hourly Rate</span>
                    <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">${cat.avgHourlyRate}/hr</span>
                  </div>

                  <button
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setCurrentView('browse-workers');
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs shadow-sm transition flex items-center gap-1"
                  >
                    Find {cat.name.split(' ')[0]} Workers <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
