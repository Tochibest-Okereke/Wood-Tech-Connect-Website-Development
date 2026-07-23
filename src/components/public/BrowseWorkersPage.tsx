import React, { useState, useMemo } from 'react';
import { WorkerProfile, TradeCategory } from '../../types';
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  CheckCircle, 
  DollarSign, 
  Award, 
  ShieldCheck, 
  Briefcase, 
  SlidersHorizontal,
  X
} from 'lucide-react';

interface BrowseWorkersPageProps {
  workers: WorkerProfile[];
  onSelectWorker: (worker: WorkerProfile) => void;
  onHireWorker: (worker: WorkerProfile) => void;
  savedWorkerIds: string[];
  onToggleSaveWorker: (workerId: string) => void;
}

export const BrowseWorkersPage: React.FC<BrowseWorkersPageProps> = ({
  workers,
  onSelectWorker,
  onHireWorker,
  savedWorkerIds,
  onToggleSaveWorker
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrade, setSelectedTrade] = useState<string>('All');
  const [maxHourlyRate, setMaxHourlyRate] = useState<number>(100);
  const [onlyVerified, setOnlyVerified] = useState<boolean>(false);
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'rating' | 'experience' | 'price_low' | 'price_high'>('rating');

  const filteredWorkers = useMemo(() => {
    return workers.filter(w => {
      const textMatch = `${w.name} ${w.title} ${w.bio} ${w.skills.join(' ')} ${w.location}`.toLowerCase().includes(searchTerm.toLowerCase());
      const tradeMatch = selectedTrade === 'All' || w.primaryTrade === selectedTrade || w.secondaryTrades.includes(selectedTrade as TradeCategory);
      const rateMatch = w.hourlyRate <= maxHourlyRate;
      const verifiedMatch = !onlyVerified || w.isVerified;
      const availableMatch = !onlyAvailable || w.isAvailable;
      const ratingMatch = w.rating >= minRating;

      return textMatch && tradeMatch && rateMatch && verifiedMatch && availableMatch && ratingMatch;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'experience') return b.yearsExperience - a.yearsExperience;
      if (sortBy === 'price_low') return a.hourlyRate - b.hourlyRate;
      if (sortBy === 'price_high') return b.hourlyRate - a.hourlyRate;
      return 0;
    });
  }, [workers, searchTerm, selectedTrade, maxHourlyRate, onlyVerified, onlyAvailable, minRating, sortBy]);

  return (
    <div className="py-10 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Browse Verified Construction Artisans
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1">
            Discover pre-screened carpenters, roofers, cabinetmakers, welders, and craft experts available for hire.
          </p>
        </div>

        {/* Main Directory Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Filters Drawer / Panel */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700/80 p-5 shadow-sm space-y-5 sticky top-20">
              
              <div className="flex items-center justify-between pb-3 border-b border-stone-200 dark:border-stone-700">
                <span className="font-extrabold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-amber-700" /> Filter Workers
                </span>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTrade('All');
                    setMaxHourlyRate(100);
                    setOnlyVerified(false);
                    setOnlyAvailable(false);
                    setMinRating(0);
                  }}
                  className="text-[11px] font-bold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Reset All
                </button>
              </div>

              {/* Trade Specialty */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider">
                  Trade Specialty
                </label>
                <select
                  value={selectedTrade}
                  onChange={(e) => setSelectedTrade(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs font-medium text-stone-800 dark:text-stone-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="All">All Trade Specialties</option>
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

              {/* Max Hourly Rate Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-stone-800 dark:text-stone-200">
                  <span>Max Hourly Rate</span>
                  <span className="text-amber-700 dark:text-amber-400">${maxHourlyRate}/hr</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="120"
                  step="5"
                  value={maxHourlyRate}
                  onChange={(e) => setMaxHourlyRate(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </div>

              {/* Minimum Rating */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-stone-800 dark:text-stone-200 uppercase tracking-wider">
                  Minimum Star Rating
                </label>
                <div className="grid grid-cols-4 gap-1">
                  {[0, 4.0, 4.5, 4.8].map((stars) => (
                    <button
                      key={stars}
                      onClick={() => setMinRating(stars)}
                      className={`py-1.5 rounded-lg text-xs font-bold transition border ${
                        minRating === stars
                          ? 'bg-amber-700 text-white border-amber-700'
                          : 'bg-stone-50 dark:bg-stone-900 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700'
                      }`}
                    >
                      {stars === 0 ? 'Any' : `${stars}★+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkboxes */}
              <div className="space-y-3 pt-2 border-t border-stone-100 dark:border-stone-700">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-800 dark:text-stone-200">
                  <input
                    type="checkbox"
                    checked={onlyVerified}
                    onChange={(e) => setOnlyVerified(e.target.checked)}
                    className="accent-amber-600 w-4 h-4 rounded"
                  />
                  <span>Verified Identity & License Only</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-stone-800 dark:text-stone-200">
                  <input
                    type="checkbox"
                    checked={onlyAvailable}
                    onChange={(e) => setOnlyAvailable(e.target.checked)}
                    className="accent-amber-600 w-4 h-4 rounded"
                  />
                  <span>Available Immediately Only</span>
                </label>
              </div>

            </div>
          </div>

          {/* Right Worker Grid & Search Bar */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* Top Search & Sort Bar */}
            <div className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700 p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search name, skills, location, certification..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs font-medium text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                <span className="text-xs text-stone-500 font-medium">
                  Showing <strong className="text-stone-900 dark:text-stone-100">{filteredWorkers.length}</strong> artisans
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-xs font-bold text-stone-800 dark:text-stone-200 focus:outline-none"
                >
                  <option value="rating">Sort: Highest Rated</option>
                  <option value="experience">Sort: Most Experienced</option>
                  <option value="price_low">Sort: Rate (Low to High)</option>
                  <option value="price_high">Sort: Rate (High to Low)</option>
                </select>
              </div>

            </div>

            {/* Workers Cards List */}
            {filteredWorkers.length === 0 ? (
              <div className="bg-white dark:bg-stone-800 rounded-2xl p-12 text-center space-y-3 border border-stone-200 dark:border-stone-700">
                <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 flex items-center justify-center mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">No Artisans Match Your Filters</h3>
                <p className="text-xs text-stone-500 max-w-md mx-auto">
                  Try adjusting your trade category or increasing max hourly rate to find available construction professionals.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredWorkers.map((worker) => (
                  <div
                    key={worker.id}
                    className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700/80 p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="space-y-4">
                      {/* Top Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={worker.avatar}
                              alt={worker.name}
                              className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-500"
                            />
                            {worker.isVerified && (
                              <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5">
                                <CheckCircle className="w-3.5 h-3.5 fill-emerald-500 text-white" />
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-800 dark:hover:text-amber-400 transition">
                              {worker.name}
                            </h3>
                            <div className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                              {worker.primaryTrade}
                            </div>
                            <div className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3.5 h-3.5 text-stone-400" /> {worker.location}
                            </div>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div className="text-base font-black text-emerald-700 dark:text-emerald-400">
                            ${worker.hourlyRate}<span className="text-xs font-normal text-stone-500">/hr</span>
                          </div>
                          <div className="text-[10px] text-stone-400 font-medium">
                            ${worker.dailyRate}/day
                          </div>
                        </div>
                      </div>

                      {/* Bio */}
                      <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2 leading-relaxed">
                        {worker.bio}
                      </p>

                      {/* Credentials / Stats Bar */}
                      <div className="grid grid-cols-3 gap-2 bg-stone-50 dark:bg-stone-900/60 p-2.5 rounded-xl text-[11px] border border-stone-100 dark:border-stone-700/50">
                        <div>
                          <span className="text-stone-400 block text-[10px]">Rating</span>
                          <span className="font-extrabold text-stone-800 dark:text-stone-200 flex items-center gap-1">
                            <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {worker.rating} ({worker.totalReviews})
                          </span>
                        </div>
                        <div>
                          <span className="text-stone-400 block text-[10px]">Experience</span>
                          <span className="font-extrabold text-stone-800 dark:text-stone-200">
                            {worker.yearsExperience} Years
                          </span>
                        </div>
                        <div>
                          <span className="text-stone-400 block text-[10px]">Jobs Completed</span>
                          <span className="font-extrabold text-stone-800 dark:text-stone-200">
                            {worker.jobsCompleted} Finished
                          </span>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5">
                        {worker.skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-[10px] font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-4 mt-4 border-t border-stone-100 dark:border-stone-700/60 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onSelectWorker(worker)}
                        className="py-2.5 rounded-xl border border-stone-300 dark:border-stone-600 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold transition text-center"
                      >
                        Full Profile & Portfolio
                      </button>
                      <button
                        onClick={() => onHireWorker(worker)}
                        className="py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold transition shadow-sm text-center"
                      >
                        Hire Worker
                      </button>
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
