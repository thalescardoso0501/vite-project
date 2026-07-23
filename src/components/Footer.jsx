import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppLink } from '../utils/whatsapp'

export default function Footer() {
  return (
    <footer className="bg-deep-950 pt-16 pb-8 text-white/70">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <svg width="28" height="28" viewBox="0 0 64 64">
                <path d="M10 22 Q 32 8 54 22" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                <path d="M10 34 Q 32 20 54 34" stroke="#ffffff" strokeWidth="4.5" fill="none" strokeLinecap="round" opacity="0.7" />
                <path d="M10 46 Q 32 32 54 46" stroke="#c2632a" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              </svg>
              <span className="font-display text-lg text-white">Slenderman</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Especialista Cury em São Paulo. Atendimento direto pelo WhatsApp para
              apartamentos com Minha Casa Minha Vida, financiamento Caixa e entrada facilitada.
            </p>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle size={16} />
              Falar no WhatsApp
            </a>
          </div>

          <div>
            <h4 className="font-display text-base text-white">Links rápidos</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white">Início</Link></li>
              <li><Link to="/empreendimentos" className="hover:text-white">Empreendimentos</Link></li>
              <li><Link to="/guarapiranga" className="hover:text-white">Cidade Parque Guarapiranga</Link></li>
              <li><Link to="/sobre" className="hover:text-white">Sobre o Especialista</Link></li>
              <li><Link to="/faq" className="hover:text-white">Perguntas Frequentes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base text-white">Contato</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>WhatsApp: (11) 99397-0214</li>
              <li>São Paulo, SP</li>
              <li>Atendimento pelo WhatsApp, 7 dias por semana</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/40">
          <p>
            © {new Date().getFullYear()} Slenderman — Especialista Cury. Todos os direitos reservados.
            Este site é um canal de atendimento independente para apresentação de empreendimentos
            da construtora Cury e não substitui a central oficial de vendas.
          </p>
          <p className="mt-2">
            Imagens meramente ilustrativas / perspectivas artísticas dos empreendimentos, sujeitas a alterações
            de projeto. Consulte sempre as condições comerciais vigentes com o especialista.
          </p>
        </div>
      </div>
    </footer>
  )
}
