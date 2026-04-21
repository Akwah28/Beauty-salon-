import { Instagram, Facebook, MapPin, Phone } from 'lucide-react';
import { WA_LINK, PHONE_NUMBER } from '../config';

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="h-8 w-8 bg-brand-pink-600 rounded-full flex items-center justify-center">
                 <span className="text-white font-serif italic font-bold">H</span>
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-brand-black">
                Hair Do Salon
              </span>
            </a>
            <p className="text-gray-600 max-w-sm mb-6">
              The most reliable, stylish, and professional hair salon in Port Harcourt for flawless, confidence-boosting looks.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-pink-50 text-brand-pink-600 flex items-center justify-center hover:bg-brand-pink-600 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-pink-50 text-brand-pink-600 flex items-center justify-center hover:bg-brand-pink-600 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#services" className="hover:text-brand-pink-600 transition-colors">Our Services</a></li>
              <li><a href="#gallery" className="hover:text-brand-pink-600 transition-colors">Gallery</a></li>
              <li><a href="#why-us" className="hover:text-brand-pink-600 transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-brand-pink-600 transition-colors">Book Appointment</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-gray-900 mb-6 uppercase tracking-wider text-sm">Contact</h4>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-3">
                 <MapPin className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                 <span>Obagi Street, GRA,<br/>Port Harcourt</span>
              </li>
              <li className="flex items-start gap-3">
                 <Phone className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                 <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="hover:text-brand-pink-600 transition-colors">{PHONE_NUMBER}</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Hair Do Salon. All rights reserved.</p>
          <div className="flex gap-4">
             <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
