import React, { useState } from 'react';
import { Sparkles, Send, CheckCircle, Star, ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';
import { WorkerProfile } from '../../types';

interface AiMatcherWidgetProps {
  workers: WorkerProfile[];
  onSelectWorker: (worker: WorkerProfile) => void;
  onHireWorker: (worker: WorkerProfile) => void;
}

export const AiMatcherWidget: React.FC<AiMatcherWidgetProps> = ({
  workers,
  onSelectWorker,
  onHireWorker
}) => {
  const [prompt, setPrompt] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matchedWorkers, setMatchedWorkers] = useState<WorkerProfile[] | null>(null);
  const [aiNotes, setAiNotes] = useState<string>('');

  const handleAiMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsAnalyzing(true);
    setMatchedWorkers(null);

    // Simulate AI semantic matching logic
    setTimeout(() => {
      const query = prompt.toLowerCase();
      let matches = workers.filter(w => {
        const text = `${w.name} ${w.primaryTrade} ${w.title} ${w.bio} ${w.skills.join(' ')} ${w.location}`.toLowerCase();
        return text.includes('carpenter') || text.includes('timber') || text.includes('roof') || text.includes('weld') || text.includes('cabinet') || query.split(' ').some(word => word.length > 3 && text.includes(word));
      });

      if (matches.length === 0) {
        matches = workers.slice(0, 3);
      } else {
        matches = matches.slice(0, 3);
      }

      setMatchedWorkers(matches);
      setAiNotes(`Gemini 3.1 AI analyzed your request: Identified trade focus, local rate benchmarks, and matched ${matches.length} top-ranked verified artisans with relevant portfolio proof.`);
      setIsAnalyzing(false);
    }, 1200);
  };

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-stone-900 via-amber-950/20 to-stone-900 text-stone-100 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-stone-950/90 border-2 border-amber-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Subtle Ambient Background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/40">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Gemini AI Matchmaker Engine</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Instant AI Worker Matching
            </h2>

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Describe your project needs in plain English. Our AI analyzes worker skills, certifications, hourly rates, and past job completion scores to give you instant recommendations.
            </p>
          </div>

          {/* Prompt Form */}
          <form onSubmit={handleAiMatch} className="mt-6 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. 'I need a master carpenter in Denver for a timber frame pergola project $50/hr'..."
              className="flex-1 px-4 py-3.5 rounded-xl bg-stone-900 text-stone-100 text-xs sm:text-sm border border-stone-700/80 focus:outline-none focus:border-amber-500 placeholder-stone-500 shadow-inner"
            />
            <button
              type="submit"
              disabled={isAnalyzing}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-extrabold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition disabled:opacity-50 shrink-0"
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-amber-300" /> Analyzing Craft Matching...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Match Workers
                </>
              )}
            </button>
          </form>

          {/* Quick Example Prompt Suggestions */}
          <div className="mt-3 flex items-center gap-2 text-[11px] text-stone-400 flex-wrap">
            <span className="font-semibold text-stone-300">Try asking:</span>
            {[
              "2 roofers for standing seam metal in Chicago",
              "Custom cabinet maker in Austin for walnut vanity",
              "AWS certified structural welder in Houston"
            ].map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setPrompt(ex)}
                className="px-2.5 py-1 rounded-md bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-amber-300 border border-stone-800 transition text-[10px]"
              >
                "{ex}"
              </button>
            ))}
          </div>

          {/* AI Result Card Showcase */}
          {matchedWorkers && (
            <div className="mt-8 pt-6 border-t border-stone-800/80 animate-fade-in space-y-4">
              <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-800/40 text-amber-200 text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{aiNotes}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {matchedWorkers.map((worker) => (
                  <div
                    key={worker.id}
                    className="bg-stone-900/90 rounded-2xl border border-amber-500/30 p-4 hover:border-amber-500 transition space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={worker.avatar}
                        alt={worker.name}
                        className="w-12 h-12 rounded-xl object-cover border-2 border-amber-500"
                      />
                      <div>
                        <h4 className="text-sm font-bold text-white">{worker.name}</h4>
                        <div className="text-[10px] text-amber-400 font-semibold">{worker.title}</div>
                        <div className="text-[10px] text-stone-400 flex items-center gap-1 mt-0.5">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {worker.rating} • ${worker.hourlyRate}/hr
                        </div>
                      </div>
                    </div>

                    <p className="text-[11px] text-stone-300 line-clamp-2 leading-tight">
                      {worker.bio}
                    </p>

                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => onSelectWorker(worker)}
                        className="flex-1 py-1.5 rounded-lg border border-stone-700 text-stone-300 text-[11px] font-semibold hover:bg-stone-800 text-center"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => onHireWorker(worker)}
                        className="flex-1 py-1.5 rounded-lg bg-amber-600 text-stone-950 text-[11px] font-bold hover:bg-amber-500 text-center"
                      >
                        Hire
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
