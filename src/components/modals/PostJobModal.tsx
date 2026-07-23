import React, { useState } from 'react';
import { Job, TradeCategory } from '../../types';
import { X, PlusCircle, ShieldCheck, DollarSign, Calendar, MapPin, Briefcase, FileText, Check } from 'lucide-react';

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddJob: (jobData: Omit<Job, 'id' | 'postedDate' | 'status' | 'applicantsCount'>) => void;
  setCurrentView: (view: string) => void;
}

export const PostJobModal: React.FC<PostJobModalProps> = ({
  isOpen,
  onClose,
  onAddJob,
  setCurrentView
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<TradeCategory>('Carpentry');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState<number>(2500);
  const [budgetType, setBudgetType] = useState<'fixed' | 'hourly' | 'daily'>('fixed');
  const [deadline, setDeadline] = useState('');
  const [skillsInput, setSkillsInput] = useState('Timber Framing, Joinery, OSHA Safety');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const skills = skillsInput.split(',').map(s => s.trim()).filter(Boolean);

    onAddJob({
      contractorId: 'c-1',
      contractorName: 'Apex Commercial Builders',
      contractorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      contractorCompany: 'Apex Commercial Builders Inc.',
      contractorRating: 4.9,
      title,
      category,
      description,
      location: location || 'Denver, CO',
      budget,
      budgetType,
      deadline: deadline || 'In 14 Days',
      requiredSkills: skills.length ? skills : ['General Craftsmanship', 'Site Safety'],
      isFeatured: true
    });

    onClose();
    setCurrentView('contractor-dashboard');
    alert('Job successfully posted! Verified artisans matching your trade specs will now be notified.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[92vh] overflow-y-auto text-stone-900 dark:text-stone-100 space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-xs font-bold border border-amber-300 dark:border-amber-800">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Escrow Protected Job Posting
          </div>
          <h2 className="text-2xl font-black tracking-tight">Post a New Job Contract</h2>
          <p className="text-xs text-stone-500">
            Specify requirements to reach over 1,400 verified construction and woodworking professionals.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <div>
            <label className="block text-xs font-bold mb-1">Job Contract Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Heavy Timber Framing for Hotel Rooftop Pergola"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Trade Specialty Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as TradeCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
              >
                <option value="Carpentry">Carpentry & Framing</option>
                <option value="Furniture Making">Furniture & Cabinetry</option>
                <option value="Roofing">Roofing & Trussing</option>
                <option value="Welding & Metalwork">Welding & Metalwork</option>
                <option value="Electrical">Electrical</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Painting & Finishing">Painting & Finishing</option>
                <option value="Masonry & General">Masonry & Concrete</option>
                <option value="Flooring & Tiling">Hardwood & Tile</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Jobsite Location</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Denver, CO (or On-site address)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Budget Amount ($)</label>
              <input
                type="number"
                required
                min="50"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Pay Structure</label>
              <select
                value={budgetType}
                onChange={(e) => setBudgetType(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
              >
                <option value="fixed">Fixed Contract Total</option>
                <option value="hourly">Hourly Rate ($/hr)</option>
                <option value="daily">Daily Rate ($/day)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Completion Deadline</label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="e.g. August 20, 2026"
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">Required Skills (Comma separated)</label>
            <input
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="Timber Framing, Post & Beam, OSHA 30, Blueprints"
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">Detailed Job Specifications & Scope</label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide complete breakdown of materials supplied, crane access, safety gear requirements, and milestone steps..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-black text-xs shadow-lg transition flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" /> Publish Job Contract with Escrow
          </button>
        </form>

      </div>
    </div>
  );
};
