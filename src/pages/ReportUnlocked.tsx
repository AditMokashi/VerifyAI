import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Share2, Copy, Link2, Wrench, Droplet } from 'lucide-react';
import { motion } from 'motion/react';

export default function ReportUnlocked() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full bg-[#f8f9fa] font-sans pb-24">
      <header className="flex justify-between items-center px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="text-gray-600 w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Full Negotiation Report</h1>
        <div className="w-10"></div>
      </header>

      <main className="px-6 pt-6 flex flex-col items-center">
        <div className="w-full mb-6">
          <h2 className="text-xs font-bold text-gray-500 tracking-wider mb-4 uppercase">Overcharged Items</h2>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-[#ffedd5] rounded-xl flex items-center justify-center text-[#ea580c]">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Brake Pads</h3>
                <div className="flex items-center gap-1 text-xs text-[#ea580c] font-medium mt-0.5">
                  <Link2 className="w-3 h-3" />
                  Source: Amazon/Boodmo
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-bold text-gray-400 tracking-wider mb-1">MECHANIC QUOTE</p>
                <p className="text-xl font-bold text-[#ea580c]">₹4,500</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 tracking-wider mb-1">FAIR MARKET PRICE</p>
                <p className="text-xl font-bold text-green-600">₹1,500</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-8"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-[#ffedd5] rounded-xl flex items-center justify-center text-[#ea580c]">
                <Droplet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Engine Oil</h3>
                <div className="flex items-center gap-1 text-xs text-[#ea580c] font-medium mt-0.5">
                  <Link2 className="w-3 h-3" />
                  Source: Shell Direct
                </div>
              </div>
            </div>
            
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[10px] font-bold text-gray-400 tracking-wider mb-1">MECHANIC QUOTE</p>
                <p className="text-xl font-bold text-[#ea580c]">₹3,000</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 tracking-wider mb-1">FAIR MARKET PRICE</p>
                <p className="text-xl font-bold text-green-600">₹1,800</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-[#fff7ed] rounded-3xl p-6 shadow-sm border border-[#fed7aa] mb-8 relative"
          >
            <div className="absolute top-4 right-4 text-[#fed7aa] opacity-50">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            
            <div className="flex items-center gap-2 mb-4 text-[#ea580c]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
              <h3 className="text-xs font-bold tracking-wider uppercase">Your Negotiation Script</h3>
            </div>
            
            <p className="text-gray-800 font-medium italic mb-6 leading-relaxed">
              "I checked the OEM part number, and it retails for ₹1,500. I'd like to understand the markup or if I can provide my own parts."
            </p>
            
            <button className="bg-white text-[#ea580c] font-bold py-2.5 px-4 rounded-xl flex items-center gap-2 text-sm shadow-sm active:scale-[0.98] transition-transform border border-[#fed7aa]">
              <Copy className="w-4 h-4" />
              COPY SCRIPT
            </button>
          </motion.div>

          <div className="flex flex-col gap-3">
            <button 
              onClick={() => navigate('/alternatives')}
              className="w-full bg-[#ea580c] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform"
            >
              <Download className="w-5 h-5" />
              Download as PDF
            </button>
            <button className="w-full bg-gray-200 text-gray-800 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform">
              <Share2 className="w-5 h-5" />
              Share Report
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
