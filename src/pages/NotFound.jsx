import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'

export default function NotFound() {
  useSEO('Página não encontrada | Especialista Cury São Paulo', 'Página não encontrada.')

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-deep-900 px-6 text-center pt-24">
      <p className="eyebrow text-clay-300">Erro 404</p>
      <h1 className="mt-3 font-display text-4xl text-white md:text-5xl">Página não encontrada</h1>
      <p className="mt-4 max-w-md text-white/70">
        O conteúdo que você procura não existe mais ou mudou de endereço.
      </p>
      <Link to="/" className="btn-primary mt-8">
        Voltar para o início
      </Link>
    </section>
  )
}
