// Fonte única de verdade para o contato do especialista.
// Qualquer alteração de número/mensagem padrão deve ser feita apenas aqui.

export const WHATSAPP_NUMBER = '5511993970214'

export const DEFAULT_MESSAGE =
  'Olá! Vim pelo site e gostaria de saber mais sobre os apartamentos da Cury.'

/**
 * Monta o link do WhatsApp com uma mensagem customizada opcional.
 * @param {string} [message] mensagem pré-preenchida
 */
export function buildWhatsAppLink(message = DEFAULT_MESSAGE) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}

export const whatsappMessages = {
  default: DEFAULT_MESSAGE,
  guarapiranga:
    'Olá! Vim pelo site e tenho interesse no Cidade Parque Guarapiranga. Pode me passar mais informações?',
  planta: (area) =>
    `Olá! Vim pelo site e gostaria de saber os valores da planta de ${area} no Cidade Parque Guarapiranga.`,
  plantaEmpreendimento: (area, nome) =>
    `Olá! Vim pelo site e gostaria de saber os valores da planta de ${area} no ${nome}.`,
  empreendimento: (nome) =>
    `Olá! Vim pelo site e quero conhecer mais sobre o empreendimento ${nome}.`,
  visita: 'Olá! Vim pelo site e gostaria de agendar uma visita ao Cidade Parque Guarapiranga.',
  simulacao: 'Olá! Vim pelo site e gostaria de simular o financiamento pela Caixa / Minha Casa Minha Vida.',
}
