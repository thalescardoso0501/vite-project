import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import { faqItems } from '../utils/data'
import { buildWhatsAppLink } from '../utils/whatsapp'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((f) => ({
      '@type': 'Question',
      name: f.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: f.resposta },
    })),
  }

  return (
    <section id="faq" className="bg-sand py-20 md:py-28">
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow text-clay-600">Dúvidas frequentes</p>
          <h2 className="mt-3 font-display text-3xl text-deep-900 md:text-4xl">
            Tudo que você precisa saber antes de chamar no WhatsApp
          </h2>
        </div>

        <div className="mt-10 divide-y divide-deep-900/10 border-t border-b border-deep-900/10">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <div key={item.pergunta}>
                <button
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg text-deep-900 md:text-xl">{item.pergunta}</span>
                  <Plus
                    size={22}
                    className={`shrink-0 text-clay-500 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 max-w-2xl text-base leading-relaxed text-deep-700/80">{item.resposta}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-xl2 bg-deep-900 p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg text-white">Ainda com dúvidas? Fale direto com o especialista.</p>
          <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn-primary !py-3">
            <MessageCircle size={18} />
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
