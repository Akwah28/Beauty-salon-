import { motion } from 'motion/react';
import { Sparkles, Scissors, Heart, Crown, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Scissors className="w-6 h-6" />,
    title: "Hair Styling",
    desc: "Sleek blowouts, bouncy curls, and everyday elegance designed to last.",
    price: "From ₦10,000",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Treatments",
    desc: "Deep conditioning, scalp detox, and restorative treatments for damaged hair.",
    price: "From ₦15,000",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Braiding & Installs",
    desc: "Flawless frontal installations, seamless weaves, and neat knotless braids.",
    price: "From ₦25,000",
  },
  {
    icon: <Crown className="w-6 h-6" />,
    title: "Bridal Styling",
    desc: "Your big day deserves perfection. Comprehensive bridal packages available.",
    price: "Custom",
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-brand-black text-white relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Our Signature Services</h2>
            <p className="text-gray-400 text-lg">Detailed attention and premium products ensure your hair remains healthy, strong, and stunning.</p>
          </div>
          <p className="text-brand-gold font-medium shrink-0">Uncompromising Quality</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl flex flex-col h-full group"
            >
              <div className="w-14 h-14 rounded-xl bg-zinc-800 text-brand-gold flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-black transition-colors duration-300">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{srv.title}</h3>
              <p className="text-gray-400 mb-6 flex-grow">{srv.desc}</p>
              
              <div className="pt-6 border-t border-zinc-800 flex items-center justify-between mt-auto">
                <span className="font-sans font-medium text-brand-gold">{srv.price}</span>
                <a href="#contact" className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-black transition-all">
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
