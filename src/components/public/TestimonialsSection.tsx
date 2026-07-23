import React from 'react';
import { Star, Quote, CheckCircle, ShieldCheck } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 't-1',
      name: 'Arthur Pendelton',
      role: 'General Contractor & Founder',
      company: 'Summit Peak Construction (Denver, CO)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      craftImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600',
      quote: 'We needed 2 Red Seal carpenters for heavy timber framing on a mountain lodge within 48 hours. Wood-Tech Connect matched us with Marcus Vance. Escrow made payments effortless, and the framing was completed 3 days early!',
      rating: 5,
      projectTitle: '3,200 sq ft Timber Lodge Frame'
    },
    {
      id: 't-2',
      name: 'Elena Rostova',
      role: 'Master Furniture Artisan',
      company: 'Rostova Woodcraft (Austin, TX)',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      craftImage: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=600',
      quote: 'As a custom cabinetmaker, getting high-paying commercial contracts used to take months of cold calls. Through Wood-Tech Connect, I landed a $14,500 tech office millwork job. 100% payout landed straight in my bank!',
      rating: 5,
      projectTitle: 'Bespoke Executive Millwork'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-stone-100 dark:bg-stone-900/60 border-b border-stone-200 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Real Craft, Real Results
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Trusted by Contractors & Artisans Alike
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-xs sm:text-sm">
            Read how Wood-Tech Connect powers real construction projects and transforms artisan careers.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white dark:bg-stone-800/90 rounded-2xl border border-stone-200 dark:border-stone-700/80 p-6 sm:p-8 shadow-sm flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                    <ShieldCheck className="w-3 h-3" /> Verified Escrow Project
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-200 italic leading-relaxed">
                  "{t.quote}"
                </p>

                {/* Craft Photo Showcase */}
                <div className="relative h-36 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700">
                  <img
                    src={t.craftImage}
                    alt={t.projectTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-3 text-white text-[11px] font-bold">
                    Project: {t.projectTitle}
                  </div>
                </div>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-4 border-t border-stone-100 dark:border-stone-700/60 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-amber-600"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-stone-900 dark:text-stone-100 flex items-center gap-1">
                    {t.name} <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  </h4>
                  <div className="text-[11px] text-stone-500 dark:text-stone-400">
                    {t.role} • <strong className="text-stone-700 dark:text-stone-300">{t.company}</strong>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
