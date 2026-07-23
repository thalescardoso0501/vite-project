import { useSEO } from '../hooks/useSEO'
import { motion } from 'framer-motion'
import { MessageCircle, ShieldCheck, Award, Users } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'
import SobreEspecialista from '../components/SobreEspecialista'
import CTABanner from '../components/CTABanner'

const selos = [
  { icon: Award, label: 'Especialista em lançamentos Cury' },
  { icon: ShieldCheck, label: 'Atendimento transparente e sem pressão' },
  { icon: Users, label: 'Centenas de famílias atendidas' },
]

export default function Sobre() {
  useSEO(
    'Sobre o Especialista Cury em São Paulo | Slenderman',
    'Conheça Slenderman, especialista em imóveis Cury em São Paulo. Atendimento direto pelo WhatsApp, sem formulários e sem burocracia.',
  )

  return (
    <>
      <section className="relative overflow-hidden bg-deep-900 pb-20 pt-40 md:pb-28">
        <div className="container-page">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-clay-300"
          >
            Sobre
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-3 max-w-2xl font-display text-4xl text-white md:text-5xl"
          >
            Um especialista, do primeiro contato até as chaves na mão
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/75"
          >
            Meu trabalho é simplificar a compra do seu apartamento Cury: da análise
            de crédito à escolha da unidade certa, tudo conversado diretamente
            pelo WhatsApp, no seu tempo.
          </motion.p>

          <div className="mt-10 flex flex-wrap gap-4">
            {selos.map((s) => (
              <div key={s.label} className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white/85">
                <s.icon size={16} className="text-clay-300" />
                {s.label}
              </div>
            ))}
          </div>

          <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-9">
            <MessageCircle size={18} />
            Falar com Slenderman
          </a>
        </div>
      </section>

      <SobreEspecialista />
      <CTABanner />
    </>
  )
}
