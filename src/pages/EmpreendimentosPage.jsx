import { useSEO } from '../hooks/useSEO'
import Empreendimentos from '../components/Empreendimentos'
import CTABanner from '../components/CTABanner'
import { motion } from 'framer-motion'

export default function EmpreendimentosPage() {
  useSEO(
    'Empreendimentos Cury em São Paulo | Lançamentos com Especialista',
    'Conheça os principais lançamentos Cury em São Paulo: Cidade Parque Guarapiranga, Novo Mundo Carrão, Nova Leopoldina e Parque das Nações (Granja Julieta).',
  )

  return (
    <>
      <section className="bg-deep-900 pb-14 pt-40 md:pb-20">
        <div className="container-page">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-clay-300"
          >
            Lançamentos Cury
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-3 max-w-2xl font-display text-4xl text-white md:text-5xl"
          >
            Empreendimentos selecionados em São Paulo
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-4 max-w-xl text-base text-white/75"
          >
            Zona Sul, Zona Leste e Zona Oeste — encontre a localização e a
            metragem ideal com condições facilitadas de financiamento.
          </motion.p>
        </div>
      </section>

      <Empreendimentos />
      <CTABanner />
    </>
  )
}
