import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Search, ShieldCheck, DollarSign, Award, Users } from 'lucide-react';

export const FAQPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Wood-Tech Connect protect contractor payments?',
      a: 'All contracts are backed by 100% Escrow Protection. When a contractor hires a worker, the agreed funds are held safely in Escrow. Funds are released to the worker only when the contractor inspects and approves the milestone or project completion.'
    },
    {
      q: 'How are worker profiles and trade skills verified?',
      a: 'We perform multi-tier verification: 1) Identity & Background Checks, 2) Trade License & Journeyman Certification verification (e.g. Red Seal, OSHA), and 3) Portfolio photo authenticity screening.'
    },
    {
      q: 'What fees are charged to workers and contractors?',
      a: 'Contractors can post standard jobs for free or subscribe to Contractor Pro ($49/mo) for unlimited listings. Workers keep 100% of their set hourly/daily rates, with a nominal 5% processing fee handled during payout.'
    },
    {
      q: 'What happens if there is a dispute on a jobsite?',
      a: 'Wood-Tech Connect features a dedicated Admin Dispute Resolution team. If work does not meet blueprint specifications, our expert arbiters review site photos, contract messages, and specifications to issue fair refunds or remediation terms.'
    },
    {
      q: 'Can contractors hire workers for long-term or full-time employment?',
      a: 'Yes! While many contracts are project-based (e.g., 5-day timber framing or 2-week millwork), contractors can directly send full-time offers to top-rated workers.'
    }
  ];

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-12 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center space-y-3">
          <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Got Questions?
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Everything you need to know about hiring, Escrow protection, trade verifications, and subscriptions.
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search questions (e.g. Escrow, Fees, Verification)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-amber-500 shadow-sm"
          />
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700 overflow-hidden shadow-sm transition"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none font-bold text-sm sm:text-base text-stone-900 dark:text-stone-100"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-amber-700 transition-transform duration-200 shrink-0 ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>

              {openIndex === idx && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed border-t border-stone-100 dark:border-stone-700/60 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
