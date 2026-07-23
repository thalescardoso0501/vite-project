import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'

export default function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com um especialista pelo WhatsApp"
      className="group fixed bottom-5 right-5 md:bottom-7 md:right-7 z-50 flex items-center gap-3"
    >
      <span className="hidden md:block whitespace-nowrap rounded-full bg-deep-900 px-4 py-2.5 text-sm font-semibold text-white opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100">
        Fale com um Especialista
      </span>
      <span className="relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ripple" />
        <span className="relative flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-[#25D366] shadow-soft animate-pulseSoft">
          <MessageCircle size={28} className="text-white" strokeWidth={2.2} />
        </span>
      </span>
    </a>
  )
}
