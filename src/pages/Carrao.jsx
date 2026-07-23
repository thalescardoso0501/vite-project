import { useSEO } from '../hooks/useSEO'
import CarraoHero from '../components/CarraoHero'
import LocalizacaoCarrao from '../components/LocalizacaoCarrao'
import DiferenciaisCarrao from '../components/DiferenciaisCarrao'
import PlantasCarrao from '../components/PlantasCarrao'
import GaleriaCarrao from '../components/GaleriaCarrao'
import CTABanner from '../components/CTABanner'
import { whatsappMessages } from '../utils/whatsapp'
import { carraoInfo } from '../utils/data'
import { motion } from 'framer-motion'

const numeros = [
  { valor: '4', label: 'Torres (A, B, C e D)' },
  { valor: '1.248', label: 'Unidades' },
  { valor: '24', label: 'Pavimentos' },
  { valor: '6.860 m²', label: 'Área do terreno' },
]

const fichaTecnica = [
  { label: 'Endereço', valor: carraoInfo.endereco },
  { label: 'Área do terreno', valor: carraoInfo.areaTerreno },
  { label: 'Número de torres', valor: carraoInfo.torres },
  { label: 'Elevadores', valor: carraoInfo.elevadores },
  { label: 'Unidades', valor: carraoInfo.unidades },
  { label: 'Vagas', valor: carraoInfo.vagas },
  { label: 'Andares', valor: carraoInfo.andares },
  { label: 'Apartamentos por andar', valor: carraoInfo.aptosPorAndar },
  { label: 'Tipologia', valor: carraoInfo.tipologia },
  { label: 'Realização', valor: carraoInfo.realizacao },
]

export default function Carrao() {
  useSEO(
    'Novo Mundo Carrão | Apartamentos Cury no Carrão, Zona Leste | WhatsApp',
    'Novo Mundo Carrão: apartamentos de 1 e 2 dormitórios na Rua Lutécia, Carrão, Zona Leste de São Paulo, com lazer completo e rooftop. Fale com o especialista pelo WhatsApp.',
  )

  return (
    <>
      <CarraoHero />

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

      <LocalizacaoCarrao />
      <DiferenciaisCarrao />
      <PlantasCarrao />
      <GaleriaCarrao />

      <section className="bg-sand py-20 md:py-28">
        <div className="container-page">
          <div className="max-w-xl">
            <p className="eyebrow text-clay-600">Ficha técnica</p>
            <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
              Dados oficiais do Novo Mundo Carrão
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
        eyebrow="Novo Mundo Carrão"
        title="Fale com o especialista e conheça as condições disponíveis"
        message={whatsappMessages.empreendimento('Novo Mundo Carrão')}
      />
    </>
  )
}
