import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { granjaPlantas } from '../utils/data'
import { buildWhatsAppLink, whatsappMessages } from '../utils/whatsapp'
import images from '../utils/images'

export default function PlantasGranja() {
  return (
    <section id="plantas-granja" className="bg-sand py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow text-clay-600">Plantas disponíveis</p>
          <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
            Escolha a metragem ideal para o seu momento
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {granjaPlantas.map((p, i) => (
            <motion.div
              key={p.area + p.imgKey}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="card-surface group overflow-hidden"
            >
              <div className="relative h-52 overflow-hidden bg-white">
                <img
                  src={images[p.imgKey]}
                  alt={`Planta de ${p.area}, ${p.dormitorios}, Parque das Nações Granja Julieta`}
                  className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
              <div className="border-t border-deep-900/8 p-6">
                <p className="font-display text-2xl text-deep-900">{p.area}</p>
                <p className="mt-1 text-sm text-deep-700/70">{p.dormitorios}</p>
                <a
                  href={buildWhatsAppLink(whatsappMessages.plantaEmpreendimento(p.area, 'Parque das Nações'))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-deep-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-clay-600"
                >
                  <MessageCircle size={15} />
                  Quero saber valores
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
