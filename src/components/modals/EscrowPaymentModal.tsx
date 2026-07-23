import React, { useState } from 'react';
import { X, ShieldCheck, Lock, CheckCircle, CreditCard, DollarSign } from 'lucide-react';

interface EscrowPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  workerName: string;
  jobTitle: string;
  amount: number;
  onConfirmPayment: (amount: number, milestoneTitle: string) => void;
}

export const EscrowPaymentModal: React.FC<EscrowPaymentModalProps> = ({
  isOpen,
  onClose,
  workerName,
  jobTitle,
  amount,
  onConfirmPayment
}) => {
  const [milestoneTitle, setMilestoneTitle] = useState('Milestone 1: Substructure & Post Anchors');
  const [cardNum, setCardNum] = useState('4242 •••• •••• 4242');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      onConfirmPayment(amount, milestoneTitle);
      setIsProcessing(false);
      onClose();
      alert(`Success! $${amount.toLocaleString()} has been safely locked in Wood-Tech Escrow for ${workerName}. Funds will be released only upon your milestone inspection.`);
    }, 1200);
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

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-700 flex items-center justify-center mx-auto border border-amber-300 dark:border-amber-800">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black">Fund Milestone Escrow</h3>
          <p className="text-xs text-stone-500">
            Funds are locked in neutral Escrow. Worker is paid only after jobsite milestone inspection.
          </p>
        </div>

        <div className="bg-stone-50 dark:bg-stone-800/80 p-4 rounded-2xl border border-stone-200 dark:border-stone-700 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-stone-500">Contractor / Client:</span>
            <strong className="text-stone-900 dark:text-stone-100">Apex Commercial Builders</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-500">Hired Artisan:</span>
            <strong className="text-amber-700 dark:text-amber-400 font-bold">{workerName}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-500">Contract Title:</span>
            <strong className="text-stone-900 dark:text-stone-100 truncate max-w-[180px]">{jobTitle}</strong>
          </div>
          <div className="pt-2 border-t border-stone-200 dark:border-stone-700 flex justify-between text-sm">
            <span className="font-bold">Total Deposit:</span>
            <strong className="text-emerald-700 dark:text-emerald-400 font-black text-lg">${amount.toLocaleString()}</strong>
          </div>
        </div>

        <form onSubmit={handlePay} className="space-y-4">
          <div>
            <label className="block text-xs font-bold mb-1">Milestone Name</label>
            <input
              type="text"
              required
              value={milestoneTitle}
              onChange={(e) => setMilestoneTitle(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-1">Payment Method (Credit Card / Stripe)</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={cardNum}
                onChange={(e) => setCardNum(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-medium focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-3.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-black text-xs shadow-md transition flex items-center justify-center gap-2"
          >
            {isProcessing ? 'Locking Funds in Escrow...' : `Deposit $${amount.toLocaleString()} into Escrow`}
          </button>
        </form>

        <div className="text-center text-[10px] text-stone-400 flex items-center justify-center gap-1">
          <Lock className="w-3 h-3 text-emerald-500" /> 256-Bit Bank Level SSL Encryption
        </div>

      </div>
    </div>
  );
};
