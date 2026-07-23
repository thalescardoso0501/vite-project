import { useSEO } from '../hooks/useSEO'
import GuarapirangaHero from '../components/GuarapirangaHero'
import Localizacao from '../components/Localizacao'
import DiferenciaisGuarapiranga from '../components/DiferenciaisGuarapiranga'
import Plantas from '../components/Plantas'
import Galeria from '../components/Galeria'
import CTABanner from '../components/CTABanner'
import { whatsappMessages } from '../utils/whatsapp'
import { motion } from 'framer-motion'

const numeros = [
  { valor: '2', label: 'Torres (A e B)' },
  { valor: '960', label: 'Unidades' },
  { valor: '24', label: 'Pavimentos + Rooftop' },
  { valor: '6.340 m²', label: 'Área do terreno' },
]

export default function Guarapiranga() {
  useSEO(
    'Cidade Parque Guarapiranga | Apartamentos Cury à beira da Represa | WhatsApp',
    'Cidade Parque Guarapiranga: apartamentos de 1 e 2 dormitórios com lazer completo, rooftop e localização à beira da Represa Guarapiranga. Fale com o especialista pelo WhatsApp.',
  )

  return (
    <>
      <GuarapirangaHero />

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

      <Localizacao />
      <DiferenciaisGuarapiranga />
      <Plantas />
      <Galeria />
      <CTABanner
        eyebrow="Cidade Parque Guarapiranga"
        title="Garanta sua visita ao apartamento decorado"
        message={whatsappMessages.visita}
      />
    </>
  )
}
