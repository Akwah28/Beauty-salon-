import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const images = [
  "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1578390432942-f38b4ff5f022?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-brand-pink-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Our Masterpieces</h2>
            <p className="text-gray-600 text-lg">Swipe through our latest transformations. Every picture is a testament to our commitment to perfection.</p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 font-bold text-brand-pink-600 hover:text-brand-pink-700 transition">
            <Instagram className="w-5 h-5" /> View full gallery
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((src, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`relative rounded-2xl overflow-hidden group ${idx === 2 || idx === 3 ? 'md:row-span-2 aspect-[3/4]' : 'aspect-square'}`}
            >
              <img 
                src={src} 
                alt={`Hair transformation ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
