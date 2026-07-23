import React, { useState } from 'react';
import { WorkerProfile } from '../../types';
import { 
  X, 
  Star, 
  MapPin, 
  CheckCircle, 
  Award, 
  ShieldCheck, 
  DollarSign, 
  Phone, 
  Mail, 
  MessageSquare, 
  Briefcase,
  Share2,
  Calendar,
  Image as ImageIcon
} from 'lucide-react';

interface WorkerDetailModalProps {
  worker: WorkerProfile | null;
  onClose: () => void;
  onHireWorker: (worker: WorkerProfile) => void;
  onOpenChat: () => void;
}

export const WorkerDetailModal: React.FC<WorkerDetailModalProps> = ({
  worker,
  onClose,
  onHireWorker,
  onOpenChat
}) => {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews' | 'certifications'>('portfolio');

  if (!worker) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto text-stone-900 dark:text-stone-100 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={worker.avatar}
                alt={worker.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-4 border-amber-500 shadow-md"
              />
              {worker.isVerified && (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-1" title="Verified Worker">
                  <CheckCircle className="w-4 h-4 fill-emerald-500 text-white" />
                </div>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-[10px] font-extrabold uppercase">
                  {worker.primaryTrade}
                </span>
                {worker.isVerified && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Identity Verified
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-stone-900 dark:text-stone-100">
                {worker.name}
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-stone-600 dark:text-stone-300">
                {worker.title}
              </p>

              <div className="flex items-center gap-3 text-xs text-stone-500 dark:text-stone-400 pt-1">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <strong className="text-stone-900 dark:text-stone-100">{worker.rating}</strong> ({worker.totalReviews} Reviews)
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-700" /> {worker.location}
                </span>
              </div>
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto shrink-0 gap-3 pt-4 sm:pt-0 border-t sm:border-t-0 border-stone-100 dark:border-stone-800">
            <div className="text-left sm:text-right">
              <div className="text-2xl font-black text-emerald-700 dark:text-emerald-400">
                ${worker.hourlyRate}<span className="text-xs font-normal text-stone-500">/hr</span>
              </div>
              <div className="text-xs text-stone-500 font-medium">
                Day Rate: <strong>${worker.dailyRate}</strong>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenChat}
                className="p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 transition"
                title="Send Message"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  onClose();
                  onHireWorker(worker);
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs shadow-md transition"
              >
                Hire Artisan
              </button>
            </div>
          </div>
        </div>

        {/* Bio & Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">About Artisan</h4>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
              {worker.bio}
            </p>

            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">Trade Skills</h4>
              <div className="flex flex-wrap gap-1.5">
                {worker.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 text-xs font-semibold border border-stone-200 dark:border-stone-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-stone-50 dark:bg-stone-800/60 p-4 rounded-2xl border border-stone-200 dark:border-stone-700 space-y-3 text-xs">
            <h4 className="font-bold text-stone-900 dark:text-stone-100 uppercase tracking-wider text-[11px]">Craft Overview</h4>
            
            <div className="flex justify-between border-b border-stone-200 dark:border-stone-700 pb-2">
              <span className="text-stone-500">Experience:</span>
              <strong className="text-stone-800 dark:text-stone-200">{worker.yearsExperience} Years</strong>
            </div>

            <div className="flex justify-between border-b border-stone-200 dark:border-stone-700 pb-2">
              <span className="text-stone-500">Jobs Completed:</span>
              <strong className="text-stone-800 dark:text-stone-200">{worker.jobsCompleted} Finished</strong>
            </div>

            <div className="flex justify-between border-b border-stone-200 dark:border-stone-700 pb-2">
              <span className="text-stone-500">Response Rate:</span>
              <strong className="text-emerald-600 dark:text-emerald-400">{worker.responseRate}</strong>
            </div>

            <div className="flex justify-between">
              <span className="text-stone-500">Escrow Security:</span>
              <strong className="text-amber-700 dark:text-amber-400 font-bold">100% Protected</strong>
            </div>
          </div>
        </div>

        {/* Tabs Switcher for Portfolio, Reviews, Certifications */}
        <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-3 border-b border-stone-200 dark:border-stone-800 pb-2">
            <button
              onClick={() => setActiveTab('portfolio')}
              className={`pb-2 text-xs font-bold transition border-b-2 ${
                activeTab === 'portfolio'
                  ? 'border-amber-700 text-amber-700 dark:text-amber-400'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              Craft Portfolio ({worker.portfolio.length})
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`pb-2 text-xs font-bold transition border-b-2 ${
                activeTab === 'reviews'
                  ? 'border-amber-700 text-amber-700 dark:text-amber-400'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              Client Reviews ({worker.reviews.length})
            </button>
            <button
              onClick={() => setActiveTab('certifications')}
              className={`pb-2 text-xs font-bold transition border-b-2 ${
                activeTab === 'certifications'
                  ? 'border-amber-700 text-amber-700 dark:text-amber-400'
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              Certifications ({worker.certifications.length})
            </button>
          </div>

          <div className="mt-4">
            {activeTab === 'portfolio' && (
              <div>
                {worker.portfolio.length === 0 ? (
                  <p className="text-xs text-stone-500 py-6 text-center">No portfolio photos uploaded yet.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {worker.portfolio.map((item) => (
                      <div key={item.id} className="bg-stone-50 dark:bg-stone-800/80 rounded-2xl border border-stone-200 dark:border-stone-700 overflow-hidden group">
                        <div className="relative h-40 overflow-hidden">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          />
                        </div>
                        <div className="p-3 space-y-1">
                          <h5 className="text-xs font-bold text-stone-900 dark:text-stone-100 line-clamp-1">{item.title}</h5>
                          <p className="text-[11px] text-stone-500 line-clamp-2">{item.description}</p>
                          <div className="text-[10px] text-amber-700 dark:text-amber-400 font-semibold pt-1">
                            Completed: {item.completedDate}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-3">
                {worker.reviews.length === 0 ? (
                  <p className="text-xs text-stone-500 py-6 text-center">No client reviews submitted yet.</p>
                ) : (
                  worker.reviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-stone-50 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img src={rev.reviewerAvatar} alt={rev.reviewerName} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <div className="text-xs font-bold text-stone-900 dark:text-stone-100">{rev.reviewerName}</div>
                            <div className="text-[10px] text-stone-400">{rev.projectTitle} • {rev.date}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 text-xs">
                          <Star className="w-3.5 h-3.5 fill-amber-500" /> {rev.rating}.0
                        </div>
                      </div>
                      <p className="text-xs text-stone-600 dark:text-stone-300 italic">"{rev.comment}"</p>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="space-y-2">
                {worker.certifications.map((cert) => (
                  <div key={cert} className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 flex items-center gap-3">
                    <Award className="w-5 h-5 text-amber-700 shrink-0" />
                    <span className="text-xs font-bold text-stone-900 dark:text-stone-100">{cert}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
