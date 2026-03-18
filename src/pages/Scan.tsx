import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CircleDashed, Circle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Scan() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1500);
    const timer2 = setTimeout(() => setStep(2), 3000);
    const timer3 = setTimeout(() => navigate('/report/locked'), 4500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [navigate]);

  return (
    <div className="flex flex-col min-h-full bg-[#f8f9fa] font-sans">
      <header className="flex items-center px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="text-gray-600 w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 mx-auto pr-8">VerifyAI</h1>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="relative w-48 h-64 bg-white border-2 border-dashed border-gray-300 rounded-xl mb-12 overflow-hidden shadow-sm">
          <div className="absolute inset-4 flex flex-col gap-3">
            <div className="w-2/3 h-3 bg-gray-200 rounded-full"></div>
            <div className="w-full h-2 bg-gray-100 rounded-full"></div>
            <div className="w-5/6 h-2 bg-gray-100 rounded-full"></div>
            <div className="w-full h-2 bg-gray-100 rounded-full"></div>
            <div className="w-3/4 h-2 bg-gray-100 rounded-full"></div>
            <div className="w-full h-px bg-gray-200 my-2"></div>
            <div className="flex justify-between">
              <div className="w-1/3 h-2 bg-gray-200 rounded-full"></div>
              <div className="w-1/4 h-2 bg-gray-200 rounded-full"></div>
            </div>
            <div className="flex justify-between">
              <div className="w-1/3 h-2 bg-gray-200 rounded-full"></div>
              <div className="w-1/4 h-2 bg-gray-200 rounded-full"></div>
            </div>
          </div>
          
          <motion.div 
            animate={{ y: [0, 256, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 right-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]"
          ></motion.div>
        </div>

        <h2 className="text-xl font-bold text-gray-900 mb-2">Analyzing line items...</h2>
        <p className="text-sm text-gray-500 mb-12">AI is validating invoice accuracy</p>

        <div className="w-full bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-4">
            {step > 0 ? (
              <CheckCircle2 className="text-green-500 w-6 h-6" />
            ) : (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <CircleDashed className="text-blue-500 w-6 h-6" />
              </motion.div>
            )}
            <span className={`font-medium ${step > 0 ? 'text-gray-900' : 'text-gray-900'}`}>Extracting text</span>
          </div>
          
          <div className="flex items-center gap-4">
            {step > 1 ? (
              <CheckCircle2 className="text-green-500 w-6 h-6" />
            ) : step === 1 ? (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <CircleDashed className="text-blue-500 w-6 h-6" />
              </motion.div>
            ) : (
              <Circle className="text-gray-300 w-6 h-6" />
            )}
            <span className={`font-medium ${step > 1 ? 'text-gray-900' : step === 1 ? 'text-blue-600' : 'text-gray-400'}`}>Cross-referencing market prices</span>
          </div>
          
          <div className="flex items-center gap-4">
            {step > 2 ? (
              <CheckCircle2 className="text-green-500 w-6 h-6" />
            ) : step === 2 ? (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                <CircleDashed className="text-blue-500 w-6 h-6" />
              </motion.div>
            ) : (
              <Circle className="text-gray-300 w-6 h-6" />
            )}
            <span className={`font-medium ${step > 2 ? 'text-gray-900' : step === 2 ? 'text-blue-600' : 'text-gray-400'}`}>Generating Trust Score</span>
          </div>
        </div>
      </main>
    </div>
  );
}
