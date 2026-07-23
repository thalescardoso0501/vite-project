import { useSEO } from '../hooks/useSEO'
import GranjaHero from '../components/GranjaHero'
import LocalizacaoGranja from '../components/LocalizacaoGranja'
import DiferenciaisGranja from '../components/DiferenciaisGranja'
import PlantasGranja from '../components/PlantasGranja'
import GaleriaGranja from '../components/GaleriaGranja'
import CTABanner from '../components/CTABanner'
import { whatsappMessages } from '../utils/whatsapp'
import { granjaInfo } from '../utils/data'
import { motion } from 'framer-motion'

const numeros = [
  { valor: '2', label: 'Torres (A e B)' },
  { valor: '840', label: 'Unidades' },
  { valor: '24', label: 'Pavimentos' },
  { valor: '4.799 m²', label: 'Área do terreno' },
]

const fichaTecnica = [
  { label: 'Endereço', valor: granjaInfo.endereco },
  { label: 'Área do terreno', valor: granjaInfo.areaTerreno },
  { label: 'Número de torres', valor: granjaInfo.torres },
  { label: 'Elevadores', valor: granjaInfo.elevadores },
  { label: 'Unidades', valor: granjaInfo.unidades },
  { label: 'Andares', valor: granjaInfo.andares },
  { label: 'Apartamentos por andar', valor: granjaInfo.aptosPorAndar },
  { label: 'Tipologia', valor: granjaInfo.tipologia },
  { label: 'Realização', valor: granjaInfo.realizacao },
]

export default function Granja() {
  useSEO(
    'Parque das Nações | Apartamentos Cury na Granja Julieta, Zona Sul | WhatsApp',
    'Parque das Nações, Condomínio Granja Julieta: apartamentos de 1 e 2 dormitórios em Santo Amaro, Zona Sul de São Paulo, com lazer completo e rooftop. Fale com o especialista pelo WhatsApp.',
  )

  return (
    <>
      <GranjaHero />

      <section className="bg-white py-14">
        <div className="container-page grid grid-cols-2 gap-6 md:grid-cols-4">
          {numeros.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <p className="font-display text-3xl text-deep-900 md:text-4xl">{n.valor}</p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-deep-700/60">{n.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <LocalizacaoGranja />
      <DiferenciaisGranja />
      <PlantasGranja />
      <GaleriaGranja />

      <section className="bg-sand py-20 md:py-28">
        <div className="container-page">
          <div className="max-w-xl">
            <p className="eyebrow text-clay-600">Ficha técnica</p>
            <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
              Dados oficiais do Parque das Nações
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl2 bg-deep-900/10 sm:grid-cols-2">
            {fichaTecnica.map((f) => (
              <div key={f.label} className="bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-clay-600">{f.label}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-deep-900">{f.valor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        eyebrow="Parque das Nações"
        title="Fale com o especialista e conheça as condições disponíveis"
        message={whatsappMessages.empreendimento('Parque das Nações')}
      />
    </>
  )
}
