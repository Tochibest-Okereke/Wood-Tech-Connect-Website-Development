import React from 'react';
import { Award, Star, CheckCircle, ShieldCheck, ArrowRight, DollarSign, Calendar, Clock } from 'lucide-react';

interface SuccessStoriesProps {
  onOpenPostJob: () => void;
  onOpenAuth: (roleType?: 'contractor' | 'worker') => void;
}

export const SuccessStoriesPage: React.FC<SuccessStoriesProps> = ({ onOpenPostJob, onOpenAuth }) => {
  const stories = [
    {
      id: 's-1',
      title: 'How Summit Peak Construction Built a $3.2M Alpine Lodge 3 Weeks Ahead of Schedule',
      contractor: 'Summit Peak Construction',
      location: 'Denver, CO',
      worker: 'Marcus Vance & Team',
      trade: 'Timber Framing & Heavy Joinery',
      contractValue: '$48,500',
      duration: '18 Days',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
      summary: 'With strict ski resort winter deadlines approaching, Summit Peak needed 4 master timber frame carpenters. Through Wood-Tech Connect, they hired Marcus Vance and 3 verified journeymen within 24 hours. The entire post-and-beam frame was raised effortlessly.',
      quote: '"The talent level on Wood-Tech Connect is unreal. Marcus understood structural joinery loads better than most engineers. Escrow milestone releases kept everyone motivated."',
      quoteAuthor: 'Arthur Pendelton, Founder'
    },
    {
      id: 's-2',
      title: 'Boutique Hotel Millwork Package: 12 Custom Vanity Units Delivered Flawlessly',
      contractor: 'Heritage Developers LLC',
      location: 'Austin, TX',
      worker: 'Elena Rostova',
      trade: 'Custom Furniture & Cabinetry',
      contractValue: '$24,000',
      duration: '14 Days',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800',
      summary: 'Heritage Developers required bespoke black walnut vanities with integrated brass inlay. Elena Rostova submitted a detailed 3D rendering quote and completed the millwork with zero defects.',
      quote: '"The grain alignment across all 12 units was museum quality. Wood-Tech Connect gave us total transparency into her shop progress through direct video updates."',
      quoteAuthor: 'Sarah Jenkins, Project Lead'
    }
  ];

  return (
    <div className="py-12 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Proven Case Studies
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Success Stories & Project Spotlights
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Real stories of contractors scaling their build capacity and master artisans securing high-paying job opportunities.
          </p>
        </div>

        <div className="space-y-10">
          {stories.map((story) => (
            <div
              key={story.id}
              className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 relative min-h-[300px]">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent lg:hidden" />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase">
                      {story.trade}
                    </span>
                    <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4" /> Escrow Verified Contract
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-stone-100 leading-tight">
                    {story.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                    {story.summary}
                  </p>

                  <div className="bg-stone-50 dark:bg-stone-900/60 p-4 rounded-2xl border border-stone-100 dark:border-stone-700 italic text-xs text-stone-700 dark:text-stone-200">
                    {story.quote}
                    <div className="not-italic font-bold text-stone-900 dark:text-stone-100 mt-2 text-[11px]">
                      — {story.quoteAuthor} ({story.contractor})
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-100 dark:border-stone-700 grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-stone-400 text-[10px] uppercase font-bold block">Contract Payout</span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-400 text-sm">{story.contractValue}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 text-[10px] uppercase font-bold block">Duration</span>
                    <span className="font-extrabold text-stone-800 dark:text-stone-200 text-sm">{story.duration}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 text-[10px] uppercase font-bold block">Hired Specialist</span>
                    <span className="font-extrabold text-amber-800 dark:text-amber-400 text-sm">{story.worker}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-stone-900 text-stone-100 rounded-3xl p-8 sm:p-12 text-center space-y-4 border border-stone-800">
          <h2 className="text-2xl sm:text-3xl font-black text-white">Ready to Write Your Next Construction Success Story?</h2>
          <p className="text-stone-300 text-xs sm:text-sm max-w-2xl mx-auto">
            Post your project specs or join as a verified artisan in under 3 minutes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <button
              onClick={onOpenPostJob}
              className="px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-black text-xs transition shadow-lg"
            >
              Post a Job with Escrow
            </button>
            <button
              onClick={() => onOpenAuth('worker')}
              className="px-6 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-100 border border-stone-700 font-bold text-xs transition"
            >
              Apply as Artisan
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
