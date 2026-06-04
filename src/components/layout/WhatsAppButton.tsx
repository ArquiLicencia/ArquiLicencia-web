import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const phone = '34638521546';
  const message = 'Hola ArquiLicencia, me gustaría solicitar información técnica sobre una licencia.';
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a 
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="WhatsApp"
    >
      <MessageCircle size={24} fill="currentColor" className="group-hover:rotate-12 transition-transform" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 whitespace-nowrap text-sm font-medium">
        ¿Hablamos por WhatsApp?
      </span>
    </a>
  );
}
