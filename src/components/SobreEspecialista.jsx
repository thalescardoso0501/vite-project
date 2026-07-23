import { motion } from 'framer-motion'
import { ClipboardCheck, Landmark, PiggyBank, KeySquare, CalendarCheck, MessageCircleMore } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'

const servicos = [
  { icon: ClipboardCheck, titulo: 'Análise de crédito', desc: 'Avaliação rápida do seu perfil para financiamento.' },
  { icon: Landmark, titulo: 'Minha Casa Minha Vida', desc: 'Verificação de enquadramento no programa.' },
  { icon: PiggyBank, titulo: 'Financiamento Caixa', desc: 'Simulação e acompanhamento junto ao banco.' },
  { icon: KeySquare, titulo: 'Uso do FGTS', desc: 'Orientação completa sobre entrada e amortização.' },
  { icon: ClipboardCheck, titulo: 'Escolha da melhor unidade', desc: 'Indicação da planta ideal para seu momento.' },
  { icon: CalendarCheck, titulo: 'Agendamento de visita', desc: 'Visita ao decorado no horário que for melhor pra você.' },
]

export default function SobreEspecialista() {
  return (
    <section className="relative overflow-hidden bg-deep-900 py-20 md:py-28">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-clay-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-moss-600/10 blur-3xl" />

      <div className="container-page relative">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow text-clay-300">Atendimento humano, do início ao fim</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-white md:text-4xl">
              Slenderman, especialista Cury, cuida de cada etapa com você
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75">
              Do primeiro contato até a entrega das chaves, o acompanhamento é
              próximo e direto pelo WhatsApp — sem burocracia, sem formulário,
              sem espera.
            </p>
            <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
              <MessageCircleMore size={18} />
              Falar com Slenderman agora
            </a>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {servicos.map((s, i) => (
              <motion.div
                key={s.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.07 }}
                className="rounded-xl2 border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.08]"
              >
                <s.icon size={24} className="text-clay-300" strokeWidth={1.8} />
                <h3 className="mt-4 font-display text-base text-white">{s.titulo}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
