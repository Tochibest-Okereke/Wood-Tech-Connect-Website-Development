import React, { useState } from 'react';
import { Briefcase, UserCheck, ShieldCheck, FileText, Search, DollarSign, Award, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onOpenPostJob: () => void;
  onOpenAuth: (roleType?: 'contractor' | 'worker') => void;
}

export const HowItWorksSection: React.FC<HowItWorksProps> = ({ onOpenPostJob, onOpenAuth }) => {
  const [activeTab, setActiveTab] = useState<'contractor' | 'worker'>('contractor');

  const contractorSteps = [
    {
      num: '01',
      title: 'Post Your Job in 2 Minutes',
      desc: 'Specify project requirements, trade skills needed (e.g., framing, roofing, cabinetry), budget, location, and completion timeline.',
      icon: FileText
    },
    {
      num: '02',
      title: 'Review Verified Artisan Profiles',
      desc: 'Receive competitive proposals from pre-screened artisans. Inspect portfolio photos, OSHA safety badges, licenses, and ratings.',
      icon: Search
    },
    {
      num: '03',
      title: 'Fund Milestone Escrow Safely',
      desc: 'Deposit contract funds into 100% secure Wood-Tech Escrow. Funds are protected until you review and approve finished craft.',
      icon: ShieldCheck
    },
    {
      num: '04',
      title: 'Hire, Release Funds & Rate Craft',
      desc: 'Collaborate via direct chat, inspect project progress, release payment upon milestone signoff, and leave verified ratings.',
      icon: Award
    }
  ];

  const workerSteps = [
    {
      num: '01',
      title: 'Create Your Free Artisan Profile',
      desc: 'Highlight your primary trade, hourly/daily rate, years of experience, safety certifications, and location radius.',
      icon: UserCheck
    },
    {
      num: '02',
      title: 'Showcase Your Craft Portfolio',
      desc: 'Upload high-resolution photos of past timber frames, custom tables, roofing jobs, or weld seams to attract top clients.',
      icon: Award
    },
    {
      num: '03',
      title: 'Browse & Apply for Top Jobs',
      desc: 'Filter verified job postings by budget, distance, and timeline. Submit custom quotes directly to hiring contractors.',
      icon: Briefcase
    },
    {
      num: '04',
      title: 'Complete Work & Get Paid Instantly',
      desc: 'Deliver your expert craft with confidence knowing funds are locked in Escrow. Receive instant payout upon client signoff.',
      icon: DollarSign
    }
  ];

  const steps = activeTab === 'contractor' ? contractorSteps : workerSteps;

  return (
    <section className="py-16 sm:py-24 bg-stone-100 dark:bg-stone-900/60 border-b border-stone-200 dark:border-stone-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Simple & Transparent Process
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            How Wood-Tech Connect Works
          </h2>
          <p className="text-stone-600 dark:text-stone-300 text-sm sm:text-base">
            Engineered specifically for the physical construction and woodworking industries to eliminate hiring guesswork and payment delays.
          </p>

          {/* Tab Switcher */}
          <div className="inline-flex p-1.5 rounded-xl bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 mt-4">
            <button
              onClick={() => setActiveTab('contractor')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === 'contractor'
                  ? 'bg-amber-700 text-white shadow-md'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" /> For Contractors / Clients
            </button>
            <button
              onClick={() => setActiveTab('worker')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold transition ${
                activeTab === 'worker'
                  ? 'bg-amber-700 text-white shadow-md'
                  : 'text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <UserCheck className="w-4 h-4" /> For Workers / Artisans
            </button>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <div 
                key={step.num}
                className="relative bg-white dark:bg-stone-900 p-6 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 flex items-center justify-center text-amber-800 dark:text-amber-400 group-hover:scale-110 transition duration-300">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black text-stone-200 dark:text-stone-800 tracking-tighter">
                    {step.num}
                  </span>
                </div>

                <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA Bottom Banner */}
        <div className="mt-12 text-center">
          {activeTab === 'contractor' ? (
            <button
              onClick={onOpenPostJob}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs shadow-md transition"
            >
              Post a Job as Contractor <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onOpenAuth('worker')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 font-extrabold text-xs shadow-md hover:bg-stone-800 transition"
            >
              Build Your Worker Profile <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

      </div>
    </section>
  );
};
