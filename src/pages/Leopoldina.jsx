import { useSEO } from '../hooks/useSEO'
import LeopoldinaHero from '../components/LeopoldinaHero'
import LocalizacaoLeopoldina from '../components/LocalizacaoLeopoldina'
import DiferenciaisLeopoldina from '../components/DiferenciaisLeopoldina'
import PlantasLeopoldina from '../components/PlantasLeopoldina'
import GaleriaLeopoldina from '../components/GaleriaLeopoldina'
import CTABanner from '../components/CTABanner'
import { whatsappMessages } from '../utils/whatsapp'
import { leoInfo } from '../utils/data'
import { motion } from 'framer-motion'

const numeros = [
  { valor: '4', label: 'Torres (A, B, C e D)' },
  { valor: '653', label: 'Unidades' },
  { valor: '9', label: 'Pavimentos' },
  { valor: '7.195 m²', label: 'Área do terreno' },
]

const fichaTecnica = [
  { label: 'Endereço', valor: leoInfo.endereco },
  { label: 'Área do terreno', valor: leoInfo.areaTerreno },
  { label: 'Número de torres', valor: leoInfo.torres },
  { label: 'Elevadores', valor: leoInfo.elevadores },
  { label: 'Unidades', valor: leoInfo.unidades },
  { label: 'Andares', valor: leoInfo.andares },
  { label: 'Apartamentos por andar', valor: leoInfo.aptosPorAndar },
  { label: 'Tipologia', valor: leoInfo.tipologia },
  { label: 'Realização', valor: leoInfo.realizacao },
]

export default function Leopoldina() {
  useSEO(
    'Nova Leopoldina | Apartamentos Cury na Vila Leopoldina, Zona Oeste | WhatsApp',
    'Nova Leopoldina, Condomínio Art: apartamentos de 2 dormitórios com terraço na Vila Leopoldina, Zona Oeste de São Paulo, com lazer completo. Fale com o especialista pelo WhatsApp.',
  )

  return (
    <>
      <LeopoldinaHero />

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

      <LocalizacaoLeopoldina />
      <DiferenciaisLeopoldina />
      <PlantasLeopoldina />
      <GaleriaLeopoldina />

      <section className="bg-sand py-20 md:py-28">
        <div className="container-page">
          <div className="max-w-xl">
            <p className="eyebrow text-clay-600">Ficha técnica</p>
            <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
              Dados oficiais do Nova Leopoldina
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
        eyebrow="Nova Leopoldina"
        title="Fale com o especialista e conheça as condições disponíveis"
        message={whatsappMessages.empreendimento('Nova Leopoldina')}
      />
    </>
  )
}
