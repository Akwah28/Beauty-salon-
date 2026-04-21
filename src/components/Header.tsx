import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Calendar, MessageCircle, MapPin, Clock, ArrowRight, Star, Instagram, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { WA_LINK, PHONE_NUMBER } from '../config';

const NavLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Contact', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <a href="#" className="flex-shrink-0 flex items-center gap-2">
          {/* Logo Placeholder */}
          <div className="h-8 w-8 bg-brand-pink-600 rounded-full flex items-center justify-center">
             <span className="text-white font-serif italic font-bold">H</span>
          </div>
          <span className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-brand-black' : 'text-brand-black'}`}>
            Hair Do
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NavLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-gray-700 hover:text-brand-pink-600 transition-colors">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-brand-pink-600 transition-colors">
             <MessageCircle className="w-4 h-4 text-brand-pink-600" />
             WhatsApp
          </a>
          <a href="#services" className="bg-brand-black text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all transform hover:scale-105 active:scale-95 shadow-sm">
            Book Appointment
          </a>
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 -mr-2 text-gray-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-100 py-6 px-6 flex flex-col gap-6 md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NavLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-lg font-medium text-gray-900"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
               <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full border border-gray-200 text-gray-900 px-5 py-3 rounded-xl font-medium">
                 <MessageCircle className="w-5 h-5 text-brand-pink-600" />
                 Chat on WhatsApp
               </a>
               <a href="#services" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-center gap-2 w-full bg-brand-black text-white px-5 py-3 rounded-xl font-medium shadow-md">
                 Book Appointment
               </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
