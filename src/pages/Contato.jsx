import { useSEO } from '../hooks/useSEO'
import { motion } from 'framer-motion'
import { MessageCircle, Clock, MapPin } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'
import fachada from '../assets/img/fachada.jpg'

export default function Contato() {
  useSEO(
    'Contato | Fale com o Especialista Cury pelo WhatsApp',
    'Entre em contato com o especialista Cury em São Paulo. Atendimento rápido e direto pelo WhatsApp, sem formulários.',
  )

  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-deep-900 pt-40 pb-24">
      <img src={fachada} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-deep-950 via-deep-900/90 to-deep-950" />

      <div className="container-page relative flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-clay-300"
        >
          Fale agora
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-3 max-w-xl font-display text-4xl text-white md:text-5xl"
        >
          Seu próximo apartamento está a uma mensagem de distância
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="mt-5 max-w-lg text-base text-white/75"
        >
          Sem formulários, sem cadastro. Clique no botão abaixo e fale
          diretamente com o especialista Slenderman pelo WhatsApp.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-10 !px-10 !py-4 text-base"
        >
          <MessageCircle size={20} />
          Iniciar conversa no WhatsApp
        </motion.a>

        <div className="mt-14 flex flex-wrap justify-center gap-8 text-sm text-white/70">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-clay-300" />
            Atendimento 7 dias por semana
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-clay-300" />
            Empreendimentos em toda São Paulo
          </div>
        </div>
      </div>
    </section>
  )
}
