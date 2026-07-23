import { motion } from 'framer-motion'
import { TreePine, ShieldCheck, ShoppingCart, TrainFront, Store } from 'lucide-react'
import { leoLocalizacaoPontos } from '../utils/data'
import leoFitnessExterno from '../assets/img/leo-fitness-externo.jpg'

const iconMap = {
  lazer: TreePine,
  seguranca: ShieldCheck,
  mercado: ShoppingCart,
  shopping: Store,
  transporte: TrainFront,
}

export default function LocalizacaoLeopoldina() {
  return (
    <section id="localizacao-leopoldina" className="bg-white py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow text-clay-600">Localização</p>
          <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
            Ao lado de um dos maiores polos criativos do mundo
          </h2>
          <p className="mt-4 text-base leading-relaxed text-deep-700/75">
            Rua Othão, na Vila Leopoldina — Zona Oeste de São Paulo, próximo
            à Marginal Tietê e Marginal Pinheiros, com fácil acesso ao Parque
            Villa-Lobos e ao campus WPP Vila.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-xl2 shadow-card"
          >
            <img
              src={leoFitnessExterno}
              alt="Fitness externo do Nova Leopoldina, perspectiva ilustrativa"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {leoLocalizacaoPontos.map((p, i) => {
              const Icon = iconMap[p.tipo] || TreePine
              return (
                <motion.div
                  key={p.titulo}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: (i % 6) * 0.06 }}
                  className="flex items-start gap-3.5 rounded-xl border border-deep-900/8 bg-sand p-4.5 px-4 py-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep-800 text-clay-300">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-deep-900">{p.titulo}</p>
                    <p className="text-xs font-medium uppercase tracking-wide text-clay-600">{p.distancia}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
