import { motion } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'
import heroWater from '../assets/img/hero-water.jpg'

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-deep-900">
      <img
        src={heroWater}
        alt="Represa Guarapiranga ao entardecer, vista do Cidade Parque Guarapiranga"
        className="absolute inset-0 h-full w-full object-cover"
        fetchpriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep-950 via-deep-900/55 to-deep-900/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-deep-950/70 via-transparent to-transparent" />

      <div className="container-page relative z-10 pb-20 pt-40 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="eyebrow text-clay-300"
        >
          Especialista Cury em São Paulo
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-5 max-w-3xl font-display text-4xl leading-[1.08] text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Encontre seu apartamento ideal em São Paulo.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
        >
          Empreendimentos da Cury com localização estratégica, lazer completo e
          condições especiais de financiamento — Minha Casa Minha Vida e Caixa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#empreendimentos" className="btn-primary">
            Ver Empreendimentos
          </a>
          <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-secondary">
            <MessageCircle size={18} />
            Falar com Especialista
          </a>
        </motion.div>
      </div>

      <a
        href="#diferenciais"
        aria-label="Rolar para baixo"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 md:flex flex-col items-center gap-1"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Explorar</span>
        <ChevronDown size={20} className="animate-bounce" />
      </a>
    </section>
  )
}
