import { motion } from 'framer-motion'
import { MessageCircle, Waves } from 'lucide-react'
import { buildWhatsAppLink, whatsappMessages } from '../utils/whatsapp'
import fachada from '../assets/img/fachada.jpg'

export default function GuarapirangaHero() {
  return (
    <section className="relative flex min-h-[80vh] items-end overflow-hidden bg-deep-900">
      <img
        src={fachada}
        alt="Fachada do Cidade Parque Guarapiranga, perspectiva ilustrativa"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-950 via-deep-900/60 to-deep-900/10" />

      <div className="container-page relative z-10 pb-16 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm"
        >
          <Waves size={14} />
          Condomínio Rio Bonito · Represa Guarapiranga
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 max-w-2xl font-display text-4xl leading-[1.08] text-white sm:text-5xl md:text-6xl"
        >
          Cidade Parque Guarapiranga
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
        >
          Onde a cidade se abre para a natureza — apartamentos de 1 e 2 dormitórios,
          lazer completo com rooftop panorâmico, à beira do Parque Barragem de Guarapiranga.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <a
            href={buildWhatsAppLink(whatsappMessages.guarapiranga)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle size={18} />
            Quero Saber Valores
          </a>
          <a href="#plantas" className="btn-secondary">
            Ver plantas
          </a>
        </motion.div>
      </div>
    </section>
  )
}
