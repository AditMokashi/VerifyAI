import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Wrench, Home, List } from 'lucide-react';
import { motion } from 'motion/react';

export default function BookingConfirmation() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full bg-[#f8f9fa] font-sans pb-24">
      <header className="flex items-center px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="text-gray-600 w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 mx-auto pr-8">Lead Gen Handoff</h1>
      </header>

      <main className="px-6 pt-10 flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
        >
          <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30">
            <Check className="text-white w-8 h-8" strokeWidth={3} />
          </div>
        </motion.div>

        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-2xl font-bold text-gray-900 mb-8 text-center"
        >
          Request Sent to Garage X
        </motion.h2>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full h-48 bg-gray-200 rounded-2xl mb-8 overflow-hidden relative shadow-sm border border-gray-100"
        >
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
            alt="Map location" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-[#ea580c] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/40 border-2 border-white">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        </motion.div>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-600 text-center mb-8 px-4 leading-relaxed"
        >
          The mechanic will contact you shortly with a guaranteed fair estimate.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-10 flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-[#ffedd5] rounded-xl flex items-center justify-center text-[#ea580c]">
            <Wrench className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Service: Brake Pad Replacement</h3>
            <p className="text-sm text-[#ea580c] font-medium mt-0.5">Reference ID: #VAI-9876</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full flex flex-col gap-3"
        >
          <button 
            onClick={() => navigate('/home')}
            className="w-full bg-[#ea580c] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
          <button 
            onClick={() => navigate('/report/locked')}
            className="w-full bg-white border border-[#ea580c] text-[#ea580c] font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
          >
            <List className="w-5 h-5" />
            View My Requests
          </button>
        </motion.div>
      </main>
    </div>
  );
}
