import { motion } from 'framer-motion'
import { TreePine, ShieldCheck, ShoppingCart, TrainFront, Store } from 'lucide-react'
import { granjaLocalizacaoPontos } from '../utils/data'
import granjaRooftop2 from '../assets/img/granja-rooftop2.jpg'

const iconMap = {
  lazer: TreePine,
  seguranca: ShieldCheck,
  mercado: ShoppingCart,
  shopping: Store,
  transporte: TrainFront,
}

export default function LocalizacaoGranja() {
  return (
    <section id="localizacao-granja" className="bg-white py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow text-clay-600">Localização</p>
          <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
            Você no centro de todas as conexões da Zona Sul
          </h2>
          <p className="mt-4 text-base leading-relaxed text-deep-700/75">
            Granja Julieta, em Santo Amaro — fácil acesso à Av. Cecília
            Lottemberg, Av. João Dias, Av. das Nações Unidas e Marginal
            Pinheiros, perto do Parque Burle Marx e do Morumbi Shopping.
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
              src={granjaRooftop2}
              alt="Rooftop do Parque das Nações, Granja Julieta, perspectiva ilustrativa"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {granjaLocalizacaoPontos.map((p, i) => {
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
