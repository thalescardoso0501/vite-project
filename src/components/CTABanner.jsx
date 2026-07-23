import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'

export default function CTABanner({
  eyebrow = 'Pronto para dar o próximo passo?',
  title = 'Fale agora com o especialista e tire suas dúvidas em minutos',
  message,
}) {
  return (
    <section className="bg-clay-500 py-16 md:py-20">
      <div className="container-page flex flex-col items-center gap-6 text-center">
        <p className="eyebrow text-white/85">{eyebrow}</p>
        <h2 className="max-w-2xl font-display text-3xl leading-tight text-white md:text-4xl">{title}</h2>
        <a
          href={buildWhatsAppLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-clay-700 shadow-soft transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle size={19} />
          Falar no WhatsApp agora
        </a>
      </div>
    </section>
  )
}
