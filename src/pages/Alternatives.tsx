import { useNavigate } from 'react-router-dom';
import { ArrowLeft, SlidersHorizontal, ChevronDown, CheckCircle2, Star, Calendar, Navigation, CornerUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Alternatives() {
  const navigate = useNavigate();

  const garages = [
    {
      id: 1,
      name: 'Garage X',
      distance: '2.5 km',
      rating: '4.9',
      reviews: '120',
      image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      primaryAction: 'Book Now',
      secondaryAction: 'Directions'
    },
    {
      id: 2,
      name: 'Quick Fix Auto',
      distance: '3.1 km',
      rating: '4.7',
      reviews: '85',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      primaryAction: 'Get Directions',
      secondaryAction: 'Book Now'
    },
    {
      id: 3,
      name: 'Elite Car Care',
      distance: '4.8 km',
      rating: '4.8',
      reviews: '210',
      image: 'https://images.unsplash.com/photo-1613214149922-f1809c99b414?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      primaryAction: 'Book Now',
      secondaryAction: 'Directions'
    }
  ];

  return (
    <div className="flex flex-col min-h-full bg-[#f8f9fa] font-sans pb-24">
      <header className="flex justify-between items-center px-6 py-4 bg-white sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="text-gray-600 w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-gray-900">Honest Alternatives Near You</h1>
        <button className="p-2 -mr-2 rounded-full hover:bg-gray-100">
          <SlidersHorizontal className="text-gray-600 w-6 h-6" />
        </button>
      </header>

      <div className="px-6 py-4 flex gap-2 overflow-x-auto no-scrollbar bg-white shadow-sm border-b border-gray-100">
        <button className="bg-[#ea580c] text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 whitespace-nowrap shadow-sm">
          Open Now <ChevronDown className="w-4 h-4" />
        </button>
        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 whitespace-nowrap">
          Top Rated <ChevronDown className="w-4 h-4" />
        </button>
        <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 whitespace-nowrap">
          Distance <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      <main className="px-6 pt-6 space-y-6">
        {garages.map((garage, i) => (
          <motion.div 
            key={garage.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100"
          >
            <div className="flex gap-4 mb-4">
              <img 
                src={garage.image} 
                alt={garage.name} 
                className="w-20 h-20 rounded-2xl object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h2 className="text-lg font-bold text-gray-900 leading-tight">{garage.name}</h2>
                  <span className="text-xs font-bold text-gray-500">{garage.distance}</span>
                </div>
                
                <div className="flex items-center gap-1 text-[#ea580c] mt-1 mb-1">
                  <CheckCircle2 className="w-4 h-4 fill-[#ea580c] text-white" />
                  <span className="text-xs font-bold">Verified Honest</span>
                </div>
                
                <div className="flex items-center gap-1 text-gray-600 text-xs font-bold">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-900">{garage.rating}</span>
                  <span className="text-gray-400 font-medium">({garage.reviews} reviews)</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              {garage.primaryAction === 'Book Now' ? (
                <>
                  <button 
                    onClick={() => navigate('/booking-confirmation')}
                    className="flex-1 bg-[#ea580c] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Now
                  </button>
                  <button className="w-12 h-12 bg-gray-50 border border-gray-200 text-gray-700 rounded-xl flex items-center justify-center shadow-sm active:scale-[0.98] transition-transform">
                    <CornerUpRight className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => navigate('/booking-confirmation')}
                    className="flex-1 bg-white border border-gray-200 text-gray-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform text-sm"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Now
                  </button>
                  <button className="flex-1 bg-[#ea580c] text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] transition-transform text-sm">
                    <Navigation className="w-4 h-4" />
                    Get Directions
                  </button>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </main>
    </div>
  );
}
