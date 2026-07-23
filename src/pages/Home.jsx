import { useSEO } from '../hooks/useSEO'
import Hero from '../components/Hero'
import Diferenciais from '../components/Diferenciais'
import Empreendimentos from '../components/Empreendimentos'
import SobreEspecialista from '../components/SobreEspecialista'
import CTABanner from '../components/CTABanner'
import FAQ from '../components/FAQ'

export default function Home() {
  useSEO(
    'Apartamentos Cury em São Paulo | Fale com Especialista no WhatsApp',
    'Apartamentos Cury em São Paulo com Minha Casa Minha Vida, financiamento Caixa e entrada facilitada. Conheça o Cidade Parque Guarapiranga e outros lançamentos.',
  )

  return (
    <>
      <Hero />
      <Diferenciais />
      <Empreendimentos limit={4} />
      <SobreEspecialista />
      <CTABanner />
      <FAQ />
    </>
  )
}
