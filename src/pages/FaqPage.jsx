import { useSEO } from '../hooks/useSEO'
import { motion } from 'framer-motion'
import FAQ from '../components/FAQ'

export default function FaqPage() {
  useSEO(
    'Perguntas Frequentes | Apartamentos Cury em São Paulo',
    'Tire suas dúvidas sobre financiamento, Minha Casa Minha Vida, FGTS e visitas aos apartamentos Cury em São Paulo.',
  )

  return (
    <>
      <section className="bg-deep-900 pb-10 pt-40">
        <div className="container-page">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow text-clay-300"
          >
            FAQ
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mt-3 max-w-2xl font-display text-4xl text-white md:text-5xl"
          >
            Perguntas frequentes
          </motion.h1>
        </div>
      </section>
      <FAQ />
    </>
  )
}
