import { motion } from 'framer-motion'
import { Home, Wallet, Landmark, Headset, MapPinned, Trees, BadgeCheck } from 'lucide-react'
import { diferenciaisGerais } from '../utils/data'

const icons = [Home, Wallet, Landmark, Headset, MapPinned, Trees, BadgeCheck]

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="bg-sand py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow text-clay-600">Por que comprar com a gente</p>
          <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
            Condições pensadas para facilitar sua conquista
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {diferenciaisGerais.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <motion.div
                key={item.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="card-surface group relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-deep-800 text-clay-300 transition-colors duration-300 group-hover:bg-clay-500 group-hover:text-white">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="mt-5 font-display text-lg text-deep-900">{item.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-deep-700/70">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
