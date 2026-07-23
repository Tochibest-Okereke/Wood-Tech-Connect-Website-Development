import React, { useState } from 'react';
import { Search, MapPin, Hammer, ShieldCheck, Star, Users, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { TradeCategory } from '../../types';

interface HeroProps {
  onSearch: (searchTerm: string, tradeCategory: string, location: string) => void;
  onOpenPostJob: () => void;
  onOpenAuth: (roleType?: 'contractor' | 'worker') => void;
  setCurrentView: (view: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSearch,
  onOpenPostJob,
  onOpenAuth,
  setCurrentView
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrade, setSelectedTrade] = useState('');
  const [location, setLocation] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm, selectedTrade, location);
    setCurrentView('browse-workers');
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-[#4A3728] text-white overflow-hidden py-12 lg:py-20 px-6 sm:px-12">
        {/* Decorative Geometric SVG Background */}
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none hidden md:block">
          <svg viewBox="0 0 200 200" className="w-full h-full fill-current">
            <path d="M40,20 L160,20 L160,180 L40,180 Z M60,40 L140,40 L140,160 L60,160 Z" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Wood-Tech Connect Marketplace</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-4 text-white">
                Master Craftsmanship,<br />
                <span className="text-amber-500">Connected Instantly.</span>
              </h1>

              <p className="text-stone-300 text-base sm:text-lg mb-8 max-w-lg italic font-serif">
                The dedicated marketplace for high-end construction, roofing, and fine woodworking professionals.
              </p>

              {/* Search Bar Container */}
              <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 p-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 mb-6">
                <div className="flex-1 flex items-center bg-transparent px-3 py-2 text-white border-b sm:border-b-0 sm:border-r border-white/20">
                  <Search className="w-4 h-4 text-amber-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="What skill do you need? (e.g. Cabinetry)"
                    className="w-full bg-transparent text-white placeholder-stone-300 outline-none text-sm"
                  />
                </div>
                <div className="w-full sm:w-48 flex items-center bg-transparent px-3 py-2 text-white">
                  <MapPin className="w-4 h-4 text-amber-400 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Location"
                    className="w-full bg-transparent text-white placeholder-stone-300 outline-none text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded uppercase tracking-wide text-xs sm:text-sm shrink-0 transition"
                >
                  Search
                </button>
              </form>

              {/* Quick Trades & CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenPostJob}
                  className="px-6 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded shadow text-xs uppercase tracking-wider flex items-center gap-2 transition"
                >
                  <Hammer className="w-4 h-4" /> Post a Job Now
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('worker')}
                  className="px-6 py-2.5 bg-stone-900/60 hover:bg-stone-900 text-stone-200 border border-stone-700 font-bold rounded text-xs uppercase tracking-wider transition"
                >
                  Join as Artisan
                </button>
              </div>
            </div>

            {/* Right Feature Card Visual */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white shadow-2xl">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/20">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Live Trade Matches</span>
                  </div>
                  <span className="text-[11px] text-stone-300">100% Escrow Backed</span>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-white/10 rounded-xl border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm">Custom Walnut Timber Truss</div>
                      <div className="text-xs text-stone-300">Austin, TX • $12,500 Budget</div>
                    </div>
                    <span className="px-2.5 py-1 bg-amber-500 text-stone-950 font-extrabold text-[10px] rounded uppercase">MATCHED</span>
                  </div>
                  <div className="p-3 bg-white/10 rounded-xl border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-sm">Master Cabinetry Installation</div>
                      <div className="text-xs text-stone-300">Denver, CO • $5,200 Budget</div>
                    </div>
                    <span className="px-2.5 py-1 bg-amber-500 text-stone-950 font-extrabold text-[10px] rounded uppercase">ACTIVE</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 py-6 px-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-around items-center gap-6 text-center">
          <div>
            <div className="text-3xl font-extrabold text-[#4A3728] dark:text-amber-400">4,820+</div>
            <div className="text-xs text-stone-500 dark:text-stone-400 font-bold uppercase tracking-widest mt-1">Verified Workers</div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-stone-200 dark:bg-stone-800" />
          <div>
            <div className="text-3xl font-extrabold text-[#4A3728] dark:text-amber-400">12,400+</div>
            <div className="text-xs text-stone-500 dark:text-stone-400 font-bold uppercase tracking-widest mt-1">Completed Jobs</div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-stone-200 dark:bg-stone-800" />
          <div>
            <div className="text-3xl font-extrabold text-[#4A3728] dark:text-amber-400">99.2%</div>
            <div className="text-xs text-stone-500 dark:text-stone-400 font-bold uppercase tracking-widest mt-1">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </>
  );
};
