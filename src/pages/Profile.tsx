import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Settings, User, TrendingUp, Home, History, CreditCard, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full bg-[#f8f9fa] font-sans pb-24">
      <header className="flex justify-between items-center px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="text-gray-600 w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Profile</h1>
        <button className="p-2 -mr-2 rounded-full hover:bg-gray-100">
          <Settings className="text-gray-600 w-6 h-6" />
        </button>
      </header>

      <main className="px-6 pt-6 flex flex-col items-center">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative mb-4"
        >
          <div className="w-24 h-24 rounded-full border-4 border-[#ffedd5] bg-gray-200 flex items-center justify-center overflow-hidden">
            <User className="text-gray-400 w-12 h-12" />
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#ea580c] text-white text-[10px] font-bold px-3 py-1 rounded-full whitespace-nowrap tracking-wider">
            SMART CONSUMER
          </div>
        </motion.div>

        <h2 className="text-2xl font-bold text-gray-900 mt-4">Rahul Sharma</h2>
        <p className="text-sm text-gray-500 mb-8">Member since July 2023</p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full bg-[#ea580c] rounded-2xl p-6 text-white mb-8 shadow-md relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-2">
            <p className="text-sm font-medium opacity-90">Gamification Stats</p>
            <TrendingUp className="w-5 h-5 opacity-80" />
          </div>
          <h3 className="text-4xl font-bold mb-1">₹12,500</h3>
          <p className="text-sm opacity-90 mb-6">Total Money Saved</p>
          
          <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-white w-3/4 rounded-full"></div>
          </div>
          <p className="text-[10px] opacity-80">75% towards your next reward goal</p>
        </motion.div>

        <div className="w-full space-y-3 mb-8">
          {[
            { icon: Home, title: 'My Home Profile', desc: 'Device list & household specs' },
            { icon: History, title: 'My Scan History & Reports', desc: 'Past audits & energy insights' },
            { icon: CreditCard, title: 'Payment Methods (UPI)', desc: 'Manage Linked UPI & cards' },
            { icon: HelpCircle, title: 'Help & Support', desc: 'FAQs and customer care' },
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-[#ffedd5] rounded-xl flex items-center justify-center text-[#ea580c]">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{item.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
              <ChevronRight className="text-gray-400 w-5 h-5" />
            </motion.div>
          ))}
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-full bg-white border border-gray-200 text-gray-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform mb-6"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </main>
    </div>
  );
}
