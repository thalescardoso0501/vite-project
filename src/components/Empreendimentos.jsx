import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MapPin, BedDouble, Ruler, MessageCircle, ArrowRight } from 'lucide-react'
import { empreendimentos } from '../utils/data'
import { buildWhatsAppLink, whatsappMessages } from '../utils/whatsapp'

export default function Empreendimentos({ limit }) {
  const lista = limit ? empreendimentos.slice(0, limit) : empreendimentos

  return (
    <section id="empreendimentos" className="bg-white py-20 md:py-28">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow text-clay-600">Lançamentos Cury em São Paulo</p>
            <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
              Empreendimentos selecionados para você
            </h2>
          </div>
          <Link to="/empreendimentos" className="btn-outline-dark hidden md:inline-flex">
            Ver todos <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {lista.map((emp, i) => (
            <motion.div
              key={emp.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
              className={`card-surface group flex flex-col overflow-hidden ${
                emp.destaque ? 'ring-1 ring-clay-400/40 lg:col-span-2 lg:row-span-1' : ''
              }`}
            >
              <div className="relative h-60 overflow-hidden md:h-64">
                <img
                  src={emp.imagem}
                  alt={`Fachada do empreendimento ${emp.nome}, perspectiva ilustrativa`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {emp.destaque && (
                  <span className="absolute left-4 top-4 rounded-full bg-clay-500 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-white shadow-soft">
                    Destaque
                  </span>
                )}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep-950/70 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-xl text-deep-900 md:text-2xl">{emp.nome}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-deep-700/70">
                  <MapPin size={14} className="shrink-0 text-clay-500" />
                  {emp.localizacao}
                </p>
                {emp.dormitorios && (
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-deep-700/70">
                    <BedDouble size={14} className="shrink-0 text-clay-500" />
                    {emp.dormitorios}
                  </p>
                )}
                {emp.metragem && (
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-deep-700/70">
                    <Ruler size={14} className="shrink-0 text-clay-500" />
                    {emp.metragem}
                  </p>
                )}
                <p className="mt-4 text-sm leading-relaxed text-deep-700/80">{emp.descricao}</p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {emp.paginaDedicada ? (
                    <Link to={emp.rota} className="btn-outline-dark !px-5 !py-2.5 text-sm">
                      Saiba Mais
                    </Link>
                  ) : (
                    <a
                      href={buildWhatsAppLink(whatsappMessages.empreendimento(emp.nome))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-dark !px-5 !py-2.5 text-sm"
                    >
                      Saiba Mais
                    </a>
                  )}
                  <a
                    href={buildWhatsAppLink(whatsappMessages.empreendimento(emp.nome))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#25D366]/10 px-5 py-2.5 text-sm font-semibold text-[#128C4A] transition-colors hover:bg-[#25D366]/20"
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:hidden">
          <Link to="/empreendimentos" className="btn-outline-dark">
            Ver todos os empreendimentos <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
