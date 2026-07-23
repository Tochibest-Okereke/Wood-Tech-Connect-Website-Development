import React, { useState } from 'react';
import { Check, Zap, ShieldCheck, Star, Award, ArrowRight, Sparkles } from 'lucide-react';

interface PricingPageProps {
  onOpenAuth: (roleType?: 'contractor' | 'worker') => void;
  onOpenPostJob: () => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onOpenAuth, onOpenPostJob }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [upgradedPlan, setUpgradedPlan] = useState<string | null>(null);

  const discountMultiplier = billingCycle === 'annual' ? 0.8 : 1.0;

  const handleUpgrade = (planName: string) => {
    setUpgradedPlan(planName);
    setTimeout(() => {
      setUpgradedPlan(null);
      alert(`Success! You have activated the ${planName} Plan (${billingCycle}). Welcome to Wood-Tech Connect Premium.`);
    }, 1500);
  };

  return (
    <div className="py-12 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Transparent Pricing
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Plans Built to Scale Your Construction Business
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Zero hidden fees. 100% Escrow protected job postings for contractors and priority job alerts for skilled artisans.
          </p>

          {/* Billing Cycle Switcher */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-2xl bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 mt-4">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                billingCycle === 'monthly' ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-white shadow-sm' : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                billingCycle === 'annual' ? 'bg-amber-700 text-white shadow-md' : 'text-stone-600 dark:text-stone-400'
              }`}
            >
              Annual Billing <span className="bg-amber-500 text-stone-950 text-[10px] px-1.5 py-0.2 rounded font-extrabold uppercase">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          
          {/* Card 1: Free Starter Plan */}
          <div className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700 p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-stone-500 font-bold text-xs uppercase tracking-wider block">Starter Tier</span>
              <h3 className="text-2xl font-black text-stone-900 dark:text-stone-100">Free Artisan / Basic</h3>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Ideal for individual craftsmen and small clients exploring the platform.
              </p>

              <div className="text-4xl font-black text-stone-900 dark:text-stone-100">
                $0 <span className="text-xs font-medium text-stone-500">/ forever</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-stone-100 dark:border-stone-700 text-xs text-stone-700 dark:text-stone-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Create 1 Public Worker or Contractor Profile</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Apply to 3 Job Postings / month</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>100% Escrow Payment Protection</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Standard Messaging Center</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => onOpenAuth()}
              className="w-full py-3 rounded-xl bg-stone-100 dark:bg-stone-700 hover:bg-stone-200 dark:hover:bg-stone-600 text-stone-900 dark:text-stone-100 font-bold text-xs transition"
            >
              Get Started Free
            </button>
          </div>

          {/* Card 2: Premium Worker Plan */}
          <div className="bg-stone-900 text-stone-100 rounded-3xl border-2 border-amber-500 p-8 shadow-2xl relative flex flex-col justify-between space-y-6 transform scale-102">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-500 text-stone-950 text-[10px] font-black tracking-wider uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Most Popular for Workers
            </div>

            <div className="space-y-4">
              <span className="text-amber-400 font-bold text-xs uppercase tracking-wider block">Artisan Pro Tier</span>
              <h3 className="text-2xl font-black text-white">Premium Worker</h3>
              <p className="text-xs text-stone-300">
                Get hired 3x faster with featured profile placement, unlimited job applications, and portfolio boosts.
              </p>

              <div className="text-4xl font-black text-amber-400">
                ${Math.round(19 * discountMultiplier)} <span className="text-xs font-normal text-stone-400">/ month</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-stone-800 text-xs text-stone-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Featured Profile Badge</strong> at top of worker searches</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Unlimited Job Applications</strong> & Direct Quoting</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Unlimited High-Res Portfolio Uploads</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Instant SMS & Email Job Alerts for your area</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>OSHA & Trade Badge Verification Priority</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handleUpgrade('Premium Worker')}
              disabled={upgradedPlan === 'Premium Worker'}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-black text-xs shadow-lg transition"
            >
              {upgradedPlan === 'Premium Worker' ? 'Activating Plan...' : 'Upgrade to Worker Pro'}
            </button>
          </div>

          {/* Card 3: Premium Contractor Plan */}
          <div className="bg-white dark:bg-stone-800 rounded-3xl border border-stone-200 dark:border-stone-700 p-8 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-amber-800 dark:text-amber-400 font-bold text-xs uppercase tracking-wider block">Contractor Pro Tier</span>
              <h3 className="text-2xl font-black text-stone-900 dark:text-stone-100">Enterprise Contractor</h3>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Designed for construction firms, roofing companies, and developers needing continuous talent streams.
              </p>

              <div className="text-4xl font-black text-stone-900 dark:text-stone-100">
                ${Math.round(49 * discountMultiplier)} <span className="text-xs font-medium text-stone-500">/ month</span>
              </div>

              <ul className="space-y-3 pt-4 border-t border-stone-100 dark:border-stone-700 text-xs text-stone-700 dark:text-stone-300">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span><strong>Unlimited Job Postings</strong> with zero posting fees</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span><strong>Gemini AI Smart Matchmaker</strong> access</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Advanced Worker Search Filters & Direct Invites</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Automated Escrow Milestone Invoicing & Tax Forms</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Dedicated Account Manager & Dispute Resolution</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handleUpgrade('Enterprise Contractor')}
              disabled={upgradedPlan === 'Enterprise Contractor'}
              className="w-full py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs transition shadow-md"
            >
              {upgradedPlan === 'Enterprise Contractor' ? 'Activating Plan...' : 'Upgrade Contractor Pro'}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
