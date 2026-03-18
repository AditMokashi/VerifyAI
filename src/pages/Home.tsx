import { useNavigate } from 'react-router-dom';
import { Camera, FolderOpen, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-full bg-[#f8f9fa] font-sans pb-24">
      <header className="flex justify-between items-center px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900">VerifyAI</h1>
        <div 
          onClick={() => navigate('/profile')}
          className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center cursor-pointer"
        >
          <User className="text-gray-500 w-5 h-5" />
        </div>
      </header>

      <main className="px-6 pt-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 mb-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center border-dashed border-2 border-gray-300 cursor-pointer active:scale-[0.98] transition-transform h-64"
          onClick={() => navigate('/scan')}
        >
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <Camera className="text-gray-600 w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Scan Estimate or Bill</h2>
        </motion.div>

        <div className="flex justify-center mb-10">
          <button className="bg-white border border-gray-200 text-gray-700 font-medium py-3 px-6 rounded-full flex items-center gap-2 shadow-sm active:scale-[0.98] transition-transform">
            <FolderOpen size={18} />
            Upload from Gallery
          </button>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Scans</h3>
        
        <div className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform"
            onClick={() => navigate('/report/locked')}
          >
            <div>
              <h4 className="font-semibold text-gray-900">Maruti Service Center</h4>
              <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
            </div>
            <div className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-md tracking-wide">
              OVERCHARGED
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center cursor-pointer active:scale-[0.98] transition-transform"
          >
            <div>
              <h4 className="font-semibold text-gray-900">Dental Clinic</h4>
              <p className="text-xs text-gray-500 mt-1">Yesterday</p>
            </div>
            <div className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-md tracking-wide">
              FAIR PRICE
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
