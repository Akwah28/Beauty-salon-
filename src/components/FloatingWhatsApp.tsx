import { MessageCircle } from 'lucide-react';
import { WA_LINK } from '../config';

export function FloatingWhatsApp() {
  return (
    <a 
      href={WA_LINK} 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-colors group animate-bounce"
    >
      <MessageCircle className="w-8 h-8 text-white" />
      
      {/* Tooltip */}
      <div className="absolute right-full mr-4 bg-white text-gray-900 text-sm font-bold px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        Chat with us!
        {/* Triangle pointer */}
        <div className="absolute top-1/2 -mt-2 -right-2 border-8 border-transparent border-l-white"></div>
      </div>
    </a>
  );
}
