import { motion } from 'motion/react';
import { Star, MessageCircle, Calendar } from 'lucide-react';
import { WA_LINK } from '../config';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-brand-pink-50">
      {/* Background Element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-brand-pink-100 rounded-full blur-3xl opacity-60"></div>
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm mb-6 border border-brand-pink-100">
               <span className="flex text-yellow-400">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} className="w-3.5 h-3.5 fill-current" />
                 ))}
               </span>
               <span className="text-xs font-semibold text-gray-800">4.2 Rating • Trusted by 40+ Clients</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight mb-6">
              Flawless hair.<br/> 
              <span className="text-brand-pink-600 italic">Unshakable</span> confidence.
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              The most reliable, stylish, and professional hair salon in Port Harcourt. Skip the long waits and gamble of bad stylists. Get a premium look you'll love, guaranteed.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#services" className="inline-flex justify-center items-center gap-2 bg-brand-black text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                 <Calendar className="w-5 h-5" />
                 Book Appointment
              </a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-xl font-medium text-lg hover:border-brand-pink-200 hover:bg-brand-pink-50 transition-all shadow-sm">
                 <MessageCircle className="w-5 h-5 text-green-500" />
                 Chat on WhatsApp
              </a>
            </div>
            
            <div className="mt-10 flex items-center gap-4 text-sm text-gray-500 font-medium">
              <div className="flex -space-x-3">
                 {[1, 2, 3].map((i) => (
                   <img key={i} src={`https://picsum.photos/seed/face${i}/100/100`} alt="Happy client" className="w-10 h-10 rounded-full border-2 border-white object-cover" referrerPolicy="no-referrer" />
                 ))}
              </div>
              <p>Join 40+ stunning women in GRA</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:ml-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] max-w-[480px] border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000" 
                alt="Beautifully styled hair at Hair Do Salon" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg flex items-center justify-between">
                 <div>
                   <p className="text-sm font-bold text-gray-900">7+ Years Experience</p>
                   <p className="text-xs text-gray-600 font-medium">Premium Styling</p>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-brand-pink-100 flex items-center justify-center">
                   <Star className="w-5 h-5 text-brand-pink-600 fill-current" />
                 </div>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
