import React from 'react';
import { Hammer, ShieldCheck, Mail, Phone, MapPin, ExternalLink, Award, CheckCircle } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
  onOpenPostJob: () => void;
  onOpenAuth: (roleType?: 'contractor' | 'worker') => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView, onOpenPostJob, onOpenAuth }) => {
  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      {/* Top Banner / Escrow Guarantee */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 border-b border-amber-900/40 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-stone-100 flex items-center gap-2">
                Wood-Tech Connect 100% Escrow Guarantee
              </h4>
              <p className="text-xs text-stone-400 mt-0.5 max-w-xl">
                Contractors deposit funds safely into Milestone Escrow. Workers get paid instantly upon task inspection and approval. No payment disputes, zero fraud.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenPostJob}
              className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-extrabold shadow-lg transition"
            >
              Post a Job with Escrow
            </button>
            <button
              onClick={() => setCurrentView('how-it-works')}
              className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs font-semibold transition"
            >
              Learn How Escrow Works
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Sitemap Grid */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs">
        {/* Col 1: Brand */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-700 flex items-center justify-center text-amber-200 shadow-sm">
              <Hammer className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-xl font-extrabold text-stone-100 tracking-tight">
              Wood-Tech <span className="text-amber-500">Connect</span>
            </span>
          </div>
          <p className="text-stone-400 leading-relaxed max-w-sm">
            The leading two-sided marketplace connecting verified construction contractors with master artisans in carpentry, roofing, furniture making, welding, and specialized trades.
          </p>

          <div className="pt-2 space-y-2 text-stone-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-500" />
              <span>1200 Craftsmanship Way, Suite 400, Austin, TX 78701</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-amber-500" />
              <span>+1 (800) 555-WOOD (9663)</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-amber-500" />
              <span>support@woodtechconnect.com</span>
            </div>
          </div>
        </div>

        {/* Col 2: Marketplace Links */}
        <div className="space-y-3">
          <h5 className="text-stone-100 font-bold uppercase tracking-wider text-[11px] text-amber-400">
            Marketplace
          </h5>
          <ul className="space-y-2 text-stone-400 font-medium">
            <li>
              <button onClick={() => setCurrentView('browse-workers')} className="hover:text-amber-400 transition">
                Browse Skilled Workers
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('browse-jobs')} className="hover:text-amber-400 transition">
                Browse Job Listings
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('categories')} className="hover:text-amber-400 transition">
                Trades & Categories
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('pricing')} className="hover:text-amber-400 transition">
                Pricing & Subscriptions
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentView('stories')} className="hover:text-amber-400 transition">
                Success Stories & Testimonials
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Popular Trades */}
        <div className="space-y-3">
          <h5 className="text-stone-100 font-bold uppercase tracking-wider text-[11px] text-amber-400">
            Popular Specialties
          </h5>
          <ul className="space-y-2 text-stone-400 font-medium">
            <li><button onClick={() => setCurrentView('browse-workers')} className="hover:text-amber-400 transition">Timber Framing & Carpentry</button></li>
            <li><button onClick={() => setCurrentView('browse-workers')} className="hover:text-amber-400 transition">Custom Cabinetry & Furniture</button></li>
            <li><button onClick={() => setCurrentView('browse-workers')} className="hover:text-amber-400 transition">Standing Seam Roofing</button></li>
            <li><button onClick={() => setCurrentView('browse-workers')} className="hover:text-amber-400 transition">Structural Steel Welding</button></li>
            <li><button onClick={() => setCurrentView('browse-workers')} className="hover:text-amber-400 transition">Commercial Electrical</button></li>
          </ul>
        </div>

        {/* Col 4: Platform & Support */}
        <div className="space-y-3">
          <h5 className="text-stone-100 font-bold uppercase tracking-wider text-[11px] text-amber-400">
            Company & Resources
          </h5>
          <ul className="space-y-2 text-stone-400 font-medium">
            <li><button onClick={() => setCurrentView('how-it-works')} className="hover:text-amber-400 transition">How It Works</button></li>
            <li><button onClick={() => setCurrentView('resources')} className="hover:text-amber-400 transition">Articles & Hiring Guides</button></li>
            <li><button onClick={() => setCurrentView('faq')} className="hover:text-amber-400 transition">Frequently Asked Questions</button></li>
            <li><button onClick={() => setCurrentView('contact')} className="hover:text-amber-400 transition">Contact Customer Support</button></li>
            <li><button onClick={() => setCurrentView('privacy')} className="hover:text-amber-400 transition">Privacy Policy & Terms</button></li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-stone-800 py-6 px-4 sm:px-6 lg:px-8 text-xs text-stone-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} Wood-Tech Connect</span>
            <button onClick={() => setCurrentView('privacy')} className="hover:text-white transition">Privacy Policy</button>
            <button onClick={() => setCurrentView('terms')} className="hover:text-white transition">Terms of Service</button>
            <button onClick={() => setCurrentView('security')} className="hover:text-white transition">Escrow & Security</button>
          </div>
          <div className="flex items-center gap-2 text-stone-300 font-semibold bg-stone-800/80 px-3 py-1 rounded-full border border-stone-700">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span>System Status: Optimal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
