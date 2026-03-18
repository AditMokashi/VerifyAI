import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function ReportLocked() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full bg-[#f8f9fa] font-sans pb-24">
      <header className="flex justify-between items-center px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="text-gray-600 w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Audit Result</h1>
        <button className="p-2 -mr-2 rounded-full hover:bg-gray-100">
          <Share2 className="text-gray-600 w-6 h-6" />
        </button>
      </header>

      <main className="px-6 pt-8 flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative w-48 h-48 flex items-center justify-center mb-8"
        >
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="8" />
            <circle 
              cx="50" cy="50" r="45" fill="none" stroke="#ea580c" strokeWidth="8" 
              strokeDasharray="283" strokeDashoffset="170" strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />
          </svg>
          <div className="flex flex-col items-center">
            <p className="text-xs text-gray-500 font-medium mb-1">Trust Score</p>
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black text-gray-900">40</span>
              <span className="text-lg font-bold text-gray-400">/100</span>
            </div>
            <p className="text-[#ea580c] font-bold mt-1">High Risk</p>
          </div>
        </motion.div>

        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-gray-900">High Markup Detected:</h2>
          <p className="text-xl font-bold text-[#ea580c]">You are overcharged by ₹4,500</p>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full bg-white rounded-3xl p-6 shadow-md border border-gray-100 flex flex-col items-center mb-8 relative overflow-hidden"
        >
          <div className="w-12 h-12 bg-[#ffedd5] rounded-full flex items-center justify-center mb-4">
            <Lock className="text-[#ea580c] w-6 h-6" />
          </div>
          
          <h3 className="text-xl font-bold text-gray-900 mb-2">Unlock Negotiation Report</h3>
          <p className="text-sm text-gray-500 text-center mb-6">
            Get detailed insights on overpriced parts and labor costs to save ₹4,500 on your bill.
          </p>
          
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-3xl font-black text-gray-900">₹29</span>
            <span className="text-lg text-gray-400 line-through font-medium">₹499</span>
          </div>
          
          <button 
            onClick={() => navigate('/report/unlocked')}
            className="w-full bg-[#ea580c] text-white font-bold py-4 rounded-2xl shadow-sm active:scale-[0.98] transition-transform mb-4"
          >
            Pay with UPI to Unlock
          </button>
          
          <div className="flex items-center gap-1.5 text-xs text-gray-400 font-bold tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            SECURE PAYMENT
          </div>
        </motion.div>

        <div className="w-full">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900">Bill Breakdown</h3>
            <span className="bg-[#ffedd5] text-[#ea580c] text-[10px] font-bold px-2 py-1 rounded-md tracking-wider">
              HIDDEN
            </span>
          </div>
          
          <div className="space-y-4 opacity-30 blur-[2px] pointer-events-none select-none">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div className="w-32 h-4 bg-gray-300 rounded-full"></div>
                <div className="w-16 h-4 bg-gray-300 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
