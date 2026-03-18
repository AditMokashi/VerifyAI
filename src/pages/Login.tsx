import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Shield, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center bg-gray-200 min-h-screen">
      <div className="w-full max-w-md bg-[#f8f9fa] flex flex-col min-h-screen px-6 py-12 items-center justify-center font-sans shadow-2xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full flex flex-col items-center"
        >
        <div className="w-24 h-24 bg-[#ffedd5] rounded-2xl flex items-center justify-center mb-6">
          <ShieldCheck className="text-[#ea580c] w-12 h-12" strokeWidth={2.5} />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">VerifyAI</h1>
        <p className="text-gray-600 text-center mb-10">Never overpay for a service again.</p>
        
        <div className="w-full aspect-video bg-[#e2e8f0] rounded-xl flex items-center justify-center mb-10">
          <Shield className="text-gray-400 w-12 h-12" strokeWidth={2} />
        </div>
        
        <button 
          onClick={() => navigate('/home')}
          className="w-full bg-[#ea580c] text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 mb-6 shadow-sm active:scale-[0.98] transition-transform"
        >
          <Smartphone size={20} />
          Continue with Mobile Number
        </button>
        
        <div className="w-full flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-gray-300"></div>
          <span className="text-gray-400 text-xs font-semibold tracking-wider">OR</span>
          <div className="flex-1 h-px bg-gray-300"></div>
        </div>
        
        <button 
          onClick={() => navigate('/home')}
          className="w-full bg-white border border-gray-200 text-gray-700 font-semibold py-4 rounded-xl flex items-center justify-center gap-3 mb-4 shadow-sm active:scale-[0.98] transition-transform"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>
        
        <button 
          onClick={() => navigate('/home')}
          className="w-full bg-white border border-gray-200 text-gray-700 font-semibold py-4 rounded-xl flex items-center justify-center gap-3 mb-10 shadow-sm active:scale-[0.98] transition-transform"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.84 1.5.05 2.78.8 3.52 1.96-3.03 1.8-2.52 5.96.48 7.18-.68 1.7-1.54 3.1-2.58 3.87zm-4.4-14.4c-.16-1.84 1.4-3.56 3.2-3.88.35 2.05-1.6 3.7-3.2 3.88z"/>
          </svg>
          Continue with Apple
        </button>
        
        <p className="text-xs text-gray-500 text-center max-w-[280px]">
          By continuing, you agree to our <span className="text-[#ea580c] font-medium">Terms of Service</span> and <span className="text-[#ea580c] font-medium">Privacy Policy</span>.
        </p>
        </motion.div>
      </div>
    </div>
  );
}
