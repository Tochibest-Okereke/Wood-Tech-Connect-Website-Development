import React, { useState } from 'react';
import { 
  Hammer, 
  Search, 
  PlusCircle, 
  UserCheck, 
  Briefcase, 
  ShieldCheck, 
  MessageSquare, 
  Sun, 
  Moon, 
  Menu, 
  X,
  ChevronDown,
  Sparkles,
  Award,
  DollarSign
} from 'lucide-react';
import { UserRole } from '../../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  onOpenPostJob: () => void;
  onOpenAuth: (roleType?: 'contractor' | 'worker') => void;
  onOpenChat: () => void;
  unreadCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  role,
  setRole,
  isDarkMode,
  setIsDarkMode,
  onOpenPostJob,
  onOpenAuth,
  onOpenChat,
  unreadCount
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'browse-workers', label: 'Find Workers' },
    { id: 'browse-jobs', label: 'Find Jobs' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'categories', label: 'Trades' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'stories', label: 'Success Stories' },
    { id: 'resources', label: 'Resources' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200 dark:border-stone-800 bg-stone-50/95 dark:bg-stone-900/95 backdrop-blur-md transition-colors duration-200">
      {/* Top Notification / Trust Bar */}
      <div className="bg-[#3A2C20] text-amber-100 text-xs py-1.5 px-4 flex justify-between items-center font-medium border-b border-[#4A3728]">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full justify-between">
          <span className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <strong className="text-amber-400 font-semibold">1,400+ Verified Construction Artisans</strong> across 18 Trade Specialties
          </span>
          <div className="hidden md:flex items-center gap-4 text-amber-200">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 100% Escrow Protected
            </span>
            <span className="text-amber-400/50">|</span>
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Smart AI Matchmaking Active
            </span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button 
          onClick={() => setCurrentView('home')}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded bg-[#4A3728] flex items-center justify-center text-amber-500 font-bold text-2xl shadow-sm group-hover:bg-[#3A2C20] transition-colors">
            W
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-[#4A3728] dark:text-stone-100 flex items-center gap-1">
              Wood-Tech <span className="text-amber-600">Connect</span>
            </span>
            <span className="block text-[10px] font-semibold text-stone-500 dark:text-stone-400 -mt-1 tracking-wider uppercase">
              Skilled Trades Marketplace
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-stone-600 dark:text-stone-300 uppercase tracking-wider">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setCurrentView(link.id)}
              className={`py-1.5 transition-colors hover:text-amber-600 dark:hover:text-amber-400 ${
                currentView === link.id
                  ? 'text-amber-600 dark:text-amber-400 font-bold border-b-2 border-amber-600'
                  : 'text-stone-600 dark:text-stone-300'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Action Area */}
        <div className="flex items-center gap-2.5">
          {/* Role Mode Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-stone-200/80 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-300 dark:hover:bg-stone-700 transition"
              title="Switch Platform Persona View"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="capitalize">{role === 'guest' ? 'Visitor Mode' : `${role} Mode`}</span>
              <ChevronDown className="w-3.5 h-3.5 text-stone-500" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-stone-900 rounded-xl shadow-xl border border-stone-200 dark:border-stone-800 py-1 z-50 text-xs">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-100 dark:border-stone-800">
                  Select Interactive View
                </div>
                <button
                  onClick={() => { setRole('guest'); setRoleDropdownOpen(false); setCurrentView('home'); }}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-stone-100 dark:hover:bg-stone-800 ${role === 'guest' ? 'font-bold text-amber-700 dark:text-amber-400' : 'text-stone-700 dark:text-stone-300'}`}
                >
                  <Search className="w-3.5 h-3.5" /> Public Visitor
                </button>
                <button
                  onClick={() => { setRole('contractor'); setRoleDropdownOpen(false); setCurrentView('contractor-dashboard'); }}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-stone-100 dark:hover:bg-stone-800 ${role === 'contractor' ? 'font-bold text-amber-700 dark:text-amber-400' : 'text-stone-700 dark:text-stone-300'}`}
                >
                  <Briefcase className="w-3.5 h-3.5" /> Contractor Dashboard
                </button>
                <button
                  onClick={() => { setRole('worker'); setRoleDropdownOpen(false); setCurrentView('worker-dashboard'); }}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-stone-100 dark:hover:bg-stone-800 ${role === 'worker' ? 'font-bold text-amber-700 dark:text-amber-400' : 'text-stone-700 dark:text-stone-300'}`}
                >
                  <UserCheck className="w-3.5 h-3.5" /> Artisan Dashboard
                </button>
                <button
                  onClick={() => { setRole('admin'); setRoleDropdownOpen(false); setCurrentView('admin-dashboard'); }}
                  className={`w-full text-left px-3 py-2 flex items-center gap-2 hover:bg-stone-100 dark:hover:bg-stone-800 ${role === 'admin' ? 'font-bold text-amber-700 dark:text-amber-400' : 'text-stone-700 dark:text-stone-300'}`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Admin Portal
                </button>
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 transition"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
          </button>

          {/* Chat / Messages Button */}
          {role !== 'guest' && (
            <button
              onClick={onOpenChat}
              className="relative p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 transition"
              title="Open Messages"
            >
              <MessageSquare className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          )}

          {/* Post Job / Auth CTA Buttons */}
          <button
            onClick={onOpenPostJob}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-sm transition uppercase tracking-wide"
          >
            <PlusCircle className="w-4 h-4" /> Post a Job
          </button>

          {role === 'guest' ? (
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('contractor')}
                className="px-4 py-2 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:text-amber-600 transition"
              >
                Login
              </button>
              <button
                onClick={() => onOpenAuth('worker')}
                className="px-5 py-2.5 bg-[#4A3728] text-white text-xs font-bold rounded shadow-sm hover:bg-[#3A2C20] transition uppercase tracking-wide"
              >
                JOIN AS ARTISAN
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                if (role === 'contractor') setCurrentView('contractor-dashboard');
                else if (role === 'worker') setCurrentView('worker-dashboard');
                else setCurrentView('admin-dashboard');
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-950 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs font-bold hover:bg-amber-200 dark:hover:bg-amber-900 transition"
            >
              My Dashboard
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => { setCurrentView(link.id); setMobileMenuOpen(false); }}
                className={`text-left px-3 py-2 rounded-lg text-xs font-semibold ${
                  currentView === link.id
                    ? 'bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-200 dark:border-stone-800 flex flex-col gap-2">
            <button
              onClick={() => { onOpenPostJob(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-amber-700 text-white font-bold text-xs"
            >
              <PlusCircle className="w-4 h-4" /> Post a Job Now
            </button>
            {role === 'guest' ? (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { onOpenAuth('contractor'); setMobileMenuOpen(false); }}
                  className="py-2 rounded-lg border border-amber-800/30 text-amber-900 dark:text-amber-300 text-xs font-bold text-center"
                >
                  Contractor Sign In
                </button>
                <button
                  onClick={() => { onOpenAuth('worker'); setMobileMenuOpen(false); }}
                  className="py-2 rounded-lg bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 text-xs font-bold text-center"
                >
                  Artisan Sign Up
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  if (role === 'contractor') setCurrentView('contractor-dashboard');
                  else if (role === 'worker') setCurrentView('worker-dashboard');
                  else setCurrentView('admin-dashboard');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-200 text-xs font-bold text-center"
              >
                Go to Dashboard
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
