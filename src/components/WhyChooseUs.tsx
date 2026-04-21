import { motion } from 'motion/react';
import { CheckCircle2, Clock, ShieldCheck, MapPin } from 'lucide-react';

const reasons = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-brand-pink-600" />,
    title: "Experienced Stylists",
    desc: "Our team consists of vetted professionals who understand diverse hair textures and the latest trends."
  },
  {
    icon: <Clock className="w-6 h-6 text-brand-pink-600" />,
    title: "No Long Waiting",
    desc: "We respect your time. Book an appointment and get seated right away. Fast, efficient, flawless."
  },
  {
    icon: <CheckCircle2 className="w-6 h-6 text-brand-pink-600" />,
    title: "Consistent Results",
    desc: "Every visit guarantees the same high standard of hygiene, service, and stunning results."
  },
  {
    icon: <MapPin className="w-6 h-6 text-brand-pink-600" />,
    title: "Premium Location",
    desc: "Located safely in the heart of GRA, Port Harcourt. Easy to find, ample parking, and very secure."
  }
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-brand-pink-50 overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&q=80&w=1000" 
                alt="Hair stylist at work" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur rounded-xl p-6 shadow-xl">
                 <h4 className="font-bold text-xl mb-2 text-gray-900">Your hair is an investment.</h4>
                 <p className="text-gray-600 font-medium">Don't trust it to just anyone.</p>
              </div>
            </div>
          </motion.div>
          
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Why women in Port Harcourt choose us.</h2>
            <p className="text-lg text-gray-600 mb-10">We noticed a gap: salons were either too expensive with poor service, or cheap but unreliable. We built Hair Do Salon to give you the perfect balance of luxury, reliability, and respect for your time.</p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((reason, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-brand-pink-100"
                >
                  <div className="w-12 h-12 bg-brand-pink-50 rounded-full flex items-center justify-center mb-4">
                    {reason.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{reason.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{reason.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
