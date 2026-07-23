import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

const Home = lazy(() => import('./pages/Home'))
const Guarapiranga = lazy(() => import('./pages/Guarapiranga'))
const Carrao = lazy(() => import('./pages/Carrao'))
const Granja = lazy(() => import('./pages/Granja'))
const Leopoldina = lazy(() => import('./pages/Leopoldina'))
const EmpreendimentosPage = lazy(() => import('./pages/EmpreendimentosPage'))
const Sobre = lazy(() => import('./pages/Sobre'))
const FaqPage = lazy(() => import('./pages/FaqPage'))
const Contato = lazy(() => import('./pages/Contato'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-deep-900">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-clay-500" />
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-sand">
      <Navbar />
      <main>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/guarapiranga" element={<Guarapiranga />} />
            <Route path="/novo-mundo-carrao" element={<Carrao />} />
            <Route path="/parque-das-nacoes-granja-julieta" element={<Granja />} />
            <Route path="/nova-leopoldina" element={<Leopoldina />} />
            <Route path="/empreendimentos" element={<EmpreendimentosPage />} />
            <Route path="/sobre" element={<Sobre />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
