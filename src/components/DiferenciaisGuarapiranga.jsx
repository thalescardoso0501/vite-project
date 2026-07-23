import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { diferenciaisGuarapiranga } from '../utils/data'
import rooftop from '../assets/img/rooftop3.jpg'

export default function DiferenciaisGuarapiranga() {
  return (
    <section className="relative overflow-hidden bg-deep-900 py-20 md:py-28">
      <div className="container-page relative grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-xl2 shadow-soft"
        >
          <img
            src={rooftop}
            alt="Rooftop do Cidade Parque Guarapiranga com vista para a represa ao entardecer"
            className="h-[420px] w-full object-cover md:h-[520px]"
          />
        </motion.div>

        <div>
          <p className="eyebrow text-clay-300">Onde o lazer reflete infinitas possibilidades</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-white md:text-4xl">
            Lazer completo, do térreo ao rooftop
          </h2>

          <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-3.5 sm:grid-cols-3">
            {diferenciaisGuarapiranga.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 9) * 0.04 }}
                className="flex items-start gap-2 text-sm text-white/85"
              >
                <Check size={16} className="mt-0.5 shrink-0 text-clay-400" strokeWidth={2.5} />
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
