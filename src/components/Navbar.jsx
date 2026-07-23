import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'

const links = [
  { to: '/', label: 'Início' },
  { to: '/empreendimentos', label: 'Empreendimentos' },
  { to: '/guarapiranga', label: 'Guarapiranga' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contato', label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-deep-900/95 backdrop-blur-md shadow-soft py-3' : 'bg-transparent py-6'
      }`}
    >
      <nav className="container-page flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
          <svg width="30" height="30" viewBox="0 0 64 64" className="shrink-0">
            <path d="M10 22 Q 32 8 54 22" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M10 34 Q 32 20 54 34" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.7" />
            <path d="M10 46 Q 32 32 54 46" stroke="#c2632a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          </svg>
          <span className="font-display text-lg md:text-xl text-white tracking-wide">
            Slenderman <span className="font-body text-xs md:text-sm font-normal text-white/60 align-middle">| Especialista Cury</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors ${
                  isActive ? 'text-clay-400' : 'text-white/85 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle size={17} strokeWidth={2.4} />
            Falar no WhatsApp
          </a>
          <button
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="lg:hidden text-white p-2"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden container-page mt-6 flex flex-col gap-1 pb-4">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-3.5 border-b border-white/10 text-base font-medium ${
                  isActive ? 'text-clay-400' : 'text-white/90'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white"
          >
            <MessageCircle size={17} />
            Falar no WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
