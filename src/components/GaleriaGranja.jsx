import { useState, useMemo } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { granjaGaleriaCategorias } from '../utils/data'
import images from '../utils/images'

export default function GaleriaGranja() {
  const [ativo, setAtivo] = useState('todos')

  const filtradas = useMemo(
    () => (ativo === 'todos' ? granjaGaleriaCategorias : granjaGaleriaCategorias.filter((g) => g.key === ativo)),
    [ativo],
  )

  return (
    <section id="galeria-granja" className="bg-white py-20 md:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow text-clay-600">Galeria</p>
          <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
            Conheça cada detalhe do Parque das Nações
          </h2>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setAtivo('todos')}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              ativo === 'todos' ? 'bg-deep-900 text-white' : 'bg-sand text-deep-700 hover:bg-deep-900/10'
            }`}
          >
            Todas
          </button>
          {granjaGaleriaCategorias.map((c) => (
            <button
              key={c.key}
              onClick={() => setAtivo(c.key)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                ativo === c.key ? 'bg-deep-900 text-white' : 'bg-sand text-deep-700 hover:bg-deep-900/10'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-10">
          <Swiper
            modules={[Navigation, Pagination, Keyboard]}
            navigation
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1.05}
            breakpoints={{
              640: { slidesPerView: 1.6 },
              1024: { slidesPerView: 2.4 },
            }}
            className="!pb-14 rounded-xl2"
          >
            {filtradas.map((c) => (
              <SwiperSlide key={c.key}>
                <div className="group relative aspect-[4/3] overflow-hidden rounded-xl2 bg-deep-900">
                  <img
                    src={images[c.imgKey]}
                    alt={`${c.label} — Parque das Nações, Granja Julieta, perspectiva ilustrativa`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep-950/85 to-transparent p-5">
                    <p className="font-display text-lg text-white">{c.label}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
