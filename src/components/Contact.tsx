import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { WA_LINK, PHONE_NUMBER } from '../config';

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="bg-brand-black rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          <div className="lg:w-1/2 p-10 lg:p-16 text-white flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready for your next flawless look?</h2>
            <p className="text-gray-400 mb-10 text-lg">Visit us in GRA or secure your slot online. We can't wait to style you.</p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Location</h4>
                  <p className="text-gray-400">Obagi Street, GRA<br/>Port Harcourt, Rivers State</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Phone</h4>
                  <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="text-gray-400 hover:text-brand-gold transition-colors">{PHONE_NUMBER}</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Hours</h4>
                  <p className="text-gray-400">Mon - Sat: 7:00 AM - 6:00 PM<br/>Sun: Closed</p>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center flex-1 items-center gap-2 bg-brand-gold text-black px-6 py-4 rounded-xl font-bold hover:bg-yellow-500 transition-all">
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
              <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="inline-flex justify-center flex-1 items-center gap-2 bg-zinc-800 text-white px-6 py-4 rounded-xl font-bold hover:bg-zinc-700 transition-all">
                Call Now
              </a>
            </div>
          </div>
          
          <div className="lg:w-1/2 min-h-[400px] lg:min-h-full bg-zinc-900 border-l border-zinc-800 relative">
             {/* Map Placeholder */}
             <div className="absolute inset-0 grayscale opacity-80 mix-blend-luminosity hover:grayscale-0 hover:opacity-100 hover:mix-blend-normal transition-all duration-700">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1d15903.027003050186!2d6.993699318357064!3d4.812328148679075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069ce8d5b8812c3%3A0xe5a3c0519a79728!2sGRA%20Phases%201-3%2C%20Port%20Harcourt%20500272%2C%20Rivers!5e0!3m2!1sen!2sng!4v1714420000000!5m2!1sen!2sng" 
                className="w-full h-full border-0" 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
               </iframe>
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
