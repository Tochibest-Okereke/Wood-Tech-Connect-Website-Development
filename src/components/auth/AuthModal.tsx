import React, { useState } from 'react';
import { X, Briefcase, UserCheck, ShieldCheck, Check, ArrowRight, Lock, Mail, Phone } from 'lucide-react';
import { UserRole } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRoleType?: 'contractor' | 'worker';
  setRole: (role: UserRole) => void;
  setCurrentView: (view: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialRoleType = 'contractor',
  setRole,
  setCurrentView
}) => {
  const [roleType, setRoleType] = useState<'contractor' | 'worker'>(initialRoleType);
  const [isLogin, setIsLogin] = useState(false);
  const [step, setStep] = useState<'form' | 'verification'>('form');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [verCode, setVerCode] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      setRole(roleType);
      setCurrentView(roleType === 'contractor' ? 'contractor-dashboard' : 'worker-dashboard');
      onClose();
    } else {
      setStep('verification');
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setRole(roleType);
    setCurrentView(roleType === 'contractor' ? 'contractor-dashboard' : 'worker-dashboard');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-stone-900 dark:text-stone-100 space-y-6">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'verification' ? (
          <form onSubmit={handleVerify} className="space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-700 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-black">Verification Code Sent</h3>
            <p className="text-xs text-stone-600 dark:text-stone-400">
              We sent a 6-digit verification code to <strong className="text-stone-900 dark:text-stone-100">{email || 'your email'}</strong>.
            </p>

            <input
              type="text"
              maxLength={6}
              value={verCode}
              onChange={(e) => setVerCode(e.target.value)}
              placeholder="1 2 3 4 5 6"
              className="w-full text-center tracking-widest text-lg font-black py-3 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 focus:outline-none focus:border-amber-500"
            />

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-xs shadow-md transition"
            >
              Verify & Launch Dashboard
            </button>
          </form>
        ) : (
          <div className="space-y-5">
            <div className="text-center space-y-1">
              <h3 className="text-2xl font-black tracking-tight">
                {isLogin ? 'Welcome Back' : 'Create Your Account'}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Join Wood-Tech Connect to hire or get hired safely.
              </p>
            </div>

            {/* Role Type Selector Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
              <button
                type="button"
                onClick={() => setRoleType('contractor')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition ${
                  roleType === 'contractor'
                    ? 'bg-amber-700 text-white shadow-md'
                    : 'text-stone-600 dark:text-stone-400'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" /> Contractor / Client
              </button>
              <button
                type="button"
                onClick={() => setRoleType('worker')}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-extrabold transition ${
                  roleType === 'worker'
                    ? 'bg-amber-700 text-white shadow-md'
                    : 'text-stone-600 dark:text-stone-400'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" /> Worker / Artisan
              </button>
            </div>

            {/* Social Google Login Button */}
            <button
              type="button"
              onClick={() => {
                setRole(roleType);
                setCurrentView(roleType === 'contractor' ? 'contractor-dashboard' : 'worker-dashboard');
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:bg-stone-50 dark:hover:bg-stone-700/80 text-xs font-bold text-stone-800 dark:text-stone-200 transition shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              Continue with Google
            </button>

            <div className="relative flex items-center justify-center">
              <span className="w-full border-t border-stone-200 dark:border-stone-800" />
              <span className="absolute bg-white dark:bg-stone-900 px-3 text-[10px] font-bold text-stone-400 uppercase">OR EMAIL</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {!isLogin && (
                <div>
                  <label className="block text-xs font-bold mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Marcus Vance"
                    className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marcus@craftsman.com"
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shadow-md transition flex items-center justify-center gap-2 mt-2"
              >
                {isLogin ? 'Sign In to Dashboard' : `Continue as ${roleType === 'contractor' ? 'Contractor' : 'Artisan'}`} <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="text-center pt-2 border-t border-stone-100 dark:border-stone-800 text-xs text-stone-500">
              {isLogin ? "Don't have an account? " : "Already registered? "}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="font-bold text-amber-700 dark:text-amber-400 hover:underline"
              >
                {isLogin ? 'Sign Up Now' : 'Sign In'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
