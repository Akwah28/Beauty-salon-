import { motion } from 'motion/react';
import { CalendarCheck, MessageSquare, Scissors, ArrowRight } from 'lucide-react';
import { WA_LINK } from '../config';

export function HowItWorks() {
  const steps = [
    {
      icon: <Scissors className="w-8 h-8 text-brand-pink-600" />,
      title: "1. Choose Service",
      desc: "Browse our services and know exactly what you want."
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-brand-pink-600" />,
      title: "2. Book or Chat",
      desc: "Message us on WhatsApp to lock in your date and time securely."
    },
    {
      icon: <CalendarCheck className="w-8 h-8 text-brand-pink-600" />,
      title: "3. Get Styled",
      desc: "Show up at our GRA salon and let us work our magic. No waiting."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Effortless bookings.</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg">We've eliminated the friction. Securing your spot takes less than a minute.</p>
        
        <div className="grid md:grid-cols-3 gap-8 relative max-w-4xl mx-auto">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-[50px] left-[15%] right-[15%] h-[2px] bg-brand-pink-100 -z-10"></div>
          
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="flex flex-col items-center bg-white"
            >
              <div className="w-24 h-24 bg-brand-pink-50 rounded-full flex items-center justify-center mb-6 shadow-sm border-4 border-white shadow-brand-pink-100/50">
                {step.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed px-4">{step.desc}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16">
           <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center gap-2 bg-brand-black text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-gray-800 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 group">
             Book via WhatsApp <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
           </a>
        </div>
      </div>
    </section>
  );
}
