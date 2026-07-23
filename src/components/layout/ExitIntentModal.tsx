import React, { useState, useEffect } from 'react';
import { Gift, X, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface ExitIntentModalProps {
  onOpenPostJob: () => void;
  onOpenAuth: (roleType?: 'contractor' | 'worker') => void;
}

export const ExitIntentModal: React.FC<ExitIntentModalProps> = ({ onOpenPostJob, onOpenAuth }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show exit intent modal once after 12 seconds for conversion boost if not closed previously
    const hasSeen = sessionStorage.getItem('woodtech_seen_exit_modal');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 12000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('woodtech_seen_exit_modal', 'true');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg bg-stone-900 border-2 border-amber-500/50 rounded-2xl shadow-2xl p-6 sm:p-8 text-stone-100 overflow-hidden">
        {/* Glow Accent background */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-600/20 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
          <Gift className="w-4 h-4 animate-bounce" /> Limited Time Welcome Offer
        </div>

        <h3 className="text-2xl font-black tracking-tight text-white mb-2">
          Post Your 1st Job Free or Get $50 Off Worker Boost
        </h3>

        <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-6">
          Connect with pre-screened carpenters, roofers, welders, and electricians in your area within <strong className="text-amber-400">2 hours</strong>.
        </p>

        <div className="space-y-2.5 mb-6 text-xs text-stone-300">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Zero commission fees on your first completed job posting</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% Escrow protected payments — pay only when satisfied</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Access verified licenses, OSHA badges, and portfolio photos</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={() => {
              handleClose();
              onOpenPostJob();
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold text-xs shadow-lg transition"
          >
            Claim Free Job Post <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              handleClose();
              onOpenAuth('worker');
            }}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 font-semibold text-xs transition"
          >
            Sign Up as Artisan
          </button>
        </div>

        <p className="text-[10px] text-stone-500 text-center mt-4">
          No credit card required. Cancel anytime.
        </p>
      </div>
    </div>
  );
};
