import React, { useState } from 'react';
import { INITIAL_ARTICLES } from '../../data/mockData';
import { Article } from '../../types';
import { BookOpen, Clock, ArrowRight, User, Tag, X } from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <div className="py-12 bg-stone-100 dark:bg-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-amber-800 dark:text-amber-400 font-extrabold text-xs uppercase tracking-widest bg-amber-100 dark:bg-amber-950/80 px-3 py-1 rounded-full border border-amber-300 dark:border-amber-800">
            Knowledge Center
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-stone-900 dark:text-stone-100 tracking-tight">
            Craftsmanship & Construction Blog
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Hiring advice, OSHA safety updates, custom woodworking pricing guides, and jobsite best practices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INITIAL_ARTICLES.map((article) => (
            <div
              key={article.id}
              className="bg-white dark:bg-stone-800 rounded-2xl border border-stone-200 dark:border-stone-700/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-stone-900/90 text-amber-400 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border border-amber-500/30">
                    {article.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-stone-400">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-800 dark:hover:text-amber-400 transition leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => setSelectedArticle(article)}
                  className="w-full py-2.5 rounded-xl border border-stone-300 dark:border-stone-600 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 font-extrabold text-xs transition flex items-center justify-center gap-1.5"
                >
                  Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-stone-900 dark:text-stone-100 space-y-6">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-2 rounded-lg text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase">
                {selectedArticle.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">{selectedArticle.title}</h2>
              <div className="text-xs text-stone-500 flex items-center gap-3">
                <span>By {selectedArticle.author}</span> • <span>{selectedArticle.date}</span> • <span>{selectedArticle.readTime}</span>
              </div>
            </div>

            <img
              src={selectedArticle.imageUrl}
              alt={selectedArticle.title}
              className="w-full h-64 object-cover rounded-xl"
            />

            <div className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 space-y-4 leading-relaxed">
              <p className="font-semibold text-stone-900 dark:text-stone-100">{selectedArticle.excerpt}</p>
              <p>{selectedArticle.content}</p>
              <p>In construction management, time is money. Wood-Tech Connect enforces strict identity screening, OSHA certificate validation, and digital portfolio proof to ensure that every worker sent to your jobsite possesses genuine journeyman craftsmanship.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
