import { motion } from 'motion/react';
import { Instagram, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Amina D.',
    role: 'Bride-to-be',
    text: 'I was so nervous for my wedding hair, but they nailed it completely. Looked flawless all day long!',
    image: 'https://picsum.photos/seed/nina/150/150'
  },
  {
    name: 'Chioma E.',
    role: 'Business Professional',
    text: 'Finally, a salon in Port Harcourt that respects my time. Walked in at 9 AM, walked out looking like a boss by 10.',
    image: 'https://picsum.photos/seed/chiamaka/150/150'
  },
  {
    name: 'Sarah O.',
    role: 'Regular Client',
    text: 'The hygiene, the ambience, and the results... unmatched! I refuse to let anyone else touch my hair.',
    image: 'https://picsum.photos/seed/sarah/150/150'
  }
];

export function SocialProof() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Don't just take our word for it</h2>
          <p className="text-gray-600">See why women across Port Harcourt trust Hair Do Salon for their most important events.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-brand-pink-50 rounded-2xl p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-pink-200" />
              <div className="flex text-yellow-400 mb-4">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} className="w-4 h-4 fill-current" />
                 ))}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed relative z-10">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-gray-900">{t.name}</h4>
                  <p className="text-xs text-brand-pink-600 font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Instagram/Before-After Teaser */}
        <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-10 lg:p-14 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-white/10 text-white w-max px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <Instagram className="w-4 h-4" />
                Follow us @HairDoSalonPH
              </div>
              <h3 className="text-3xl font-serif font-bold text-white mb-4">Real transformations. Real confidence.</h3>
              <p className="text-gray-400 mb-8 max-w-md">Browse our latest work on Instagram. From sleek frontals to protective styles, we document the magic everyday.</p>
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl font-bold hover:bg-brand-pink-50 transition w-max">
                View Gallery
              </a>
            </div>
            
            <div className="grid grid-cols-2 gap-2 p-2">
               <img src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=600" alt="Hair style" className="w-full h-full object-cover rounded-xl aspect-square" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80&w=600" alt="Hair style 2" className="w-full h-full object-cover rounded-xl aspect-square" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600" alt="Hair style 3" className="w-full h-full object-cover rounded-xl aspect-square" referrerPolicy="no-referrer" />
               <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600" alt="Hair style 4" className="w-full h-full object-cover rounded-xl aspect-square" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
