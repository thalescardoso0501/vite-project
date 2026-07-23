import fachada from '../assets/img/fachada.jpg'
import carraoFachada from '../assets/img/carrao-fachada.jpg'
import vilaLeopoldinaFachada from '../assets/img/vila-leopoldina-fachada.jpg'
import granjaJulietaFachada from '../assets/img/granja-julieta-fachada.jpg'

// ---------------------------------------------------------------------------
// EMPREENDIMENTOS — dados oficiais fornecidos pelo cliente.
// "The One" foi removido do projeto por solicitação (não é um lançamento real).
// ---------------------------------------------------------------------------
export const empreendimentos = [
  {
    slug: 'guarapiranga',
    nome: 'Cidade Parque Guarapiranga',
    subtitulo: 'Condomínio Rio Bonito',
    localizacao: 'Av. Rio Bonito — Zona Sul, ao lado do Parque Barragem de Guarapiranga',
    dormitorios: '1 e 2 dormitórios',
    metragem: '27 m² a 48 m²',
    descricao:
      'O principal lançamento Cury na Zona Sul: 2 torres à beira da represa, com lazer completo, rooftop com vista panorâmica e a poucos passos da CPTM Jurubatuba.',
    imagem: fachada,
    destaque: true,
    paginaDedicada: true,
    rota: '/guarapiranga',
  },
  {
    slug: 'novo-mundo-carrao',
    nome: 'Novo Mundo Carrão',
    subtitulo: 'Carrão — Zona Leste',
    localizacao: 'Rua Lutécia — Carrão, Zona Leste de São Paulo',
    dormitorios: '1 e 2 dormitórios',
    metragem: '28 m² a 52 m²',
    descricao:
      'Lançamento Cury no Carrão com 4 torres e lazer completo do térreo ao rooftop, a poucos minutos do Shopping Aricanduva e do Shopping Analia Franco.',
    imagem: carraoFachada,
    destaque: false,
    paginaDedicada: true,
    rota: '/novo-mundo-carrao',
  },
  {
    slug: 'nova-leopoldina',
    nome: 'Nova Leopoldina',
    subtitulo: 'Condomínio Art — Vila Leopoldina, Zona Oeste',
    localizacao: 'Rua Othão — Vila Leopoldina, Zona Oeste de São Paulo',
    dormitorios: '2 dormitórios',
    metragem: '36 m² a 42 m²',
    descricao:
      'Lançamento Cury na Vila Leopoldina, ao lado de um dos maiores polos criativos do mundo: 4 torres com lazer completo, a poucos minutos do Parque Villa-Lobos e da Estação Imperatriz Leopoldina (Linha 8).',
    imagem: vilaLeopoldinaFachada,
    destaque: false,
    paginaDedicada: true,
    rota: '/nova-leopoldina',
  },
  {
    slug: 'parque-das-nacoes-granja-julieta',
    nome: 'Parque das Nações',
    subtitulo: 'Condomínio Granja Julieta — Santo Amaro, Zona Sul',
    localizacao: 'Granja Julieta — Santo Amaro, Zona Sul de São Paulo',
    dormitorios: '1 e 2 dormitórios',
    metragem: '27 m² a 53 m²',
    descricao:
      'A Cury reforça sua presença em Santo Amaro: 2 torres com lazer completo e rooftop, no centro de todas as conexões da Zona Sul, a poucos minutos da Estação Granja Julieta e do Parque Burle Marx.',
    imagem: granjaJulietaFachada,
    destaque: false,
    paginaDedicada: true,
    rota: '/parque-das-nacoes-granja-julieta',
  },
]

export const diferenciaisGerais = [
  { titulo: 'Minha Casa Minha Vida', desc: 'Condições especiais para quem se enquadra no programa.' },
  { titulo: 'Entrada Facilitada', desc: 'Parcelamento facilitado direto com a construtora.' },
  { titulo: 'Financiamento Caixa', desc: 'Suporte completo na simulação e aprovação de crédito.' },
  { titulo: 'Atendimento Especializado', desc: 'Acompanhamento próximo do início ao pós-venda.' },
  { titulo: 'Localizações Estratégicas', desc: 'Empreendimentos próximos a metrô, CPTM e comércio.' },
  { titulo: 'Lazer Completo', desc: 'Áreas comuns pensadas para todas as idades.' },
  { titulo: 'Especialista Cury', desc: 'Atendimento direto com quem entende dos lançamentos Cury.' },
]

// ---------------------------------------------------------------------------
// CIDADE PARQUE GUARAPIRANGA
// ---------------------------------------------------------------------------
export const localizacaoPontos = [
  { titulo: 'Parque Barragem de Guarapiranga', distancia: 'Ao lado', tipo: 'lazer' },
  { titulo: 'Delegacia 102', distancia: 'Em frente', tipo: 'seguranca' },
  { titulo: 'Tenda Atacadista', distancia: 'A poucos passos', tipo: 'mercado' },
  { titulo: 'Akki Atacadista', distancia: '5 min', tipo: 'mercado' },
  { titulo: 'Shopping SP Market', distancia: '10 min', tipo: 'shopping' },
  { titulo: 'Roldão Atacadista', distancia: '11 min', tipo: 'mercado' },
  { titulo: 'Estação Jurubatuba CPTM', distancia: '12 min', tipo: 'transporte' },
]

export const diferenciaisGuarapiranga = [
  '1 e 2 dormitórios',
  'Opção de terraço',
  'Opção de suíte',
  'Opção de vaga',
  'Lazer completo',
  'Piscina adulto e infantil',
  'Coworking',
  'Pet Place & Pet Care',
  'Academia (Fitness)',
  'Sauna',
  'Playground',
  'Sport Bar',
  'Salão de Jogos',
  'Brinquedoteca',
  'Sky Bar',
  'Rooftop',
  'Lavanderia',
  'Easy Market',
  'Churrasqueira',
]

export const plantas = [
  { area: '27 m²', dormitorios: '1 dormitório', imgKey: 'planta-27' },
  { area: '34 m²', dormitorios: '2 dormitórios', imgKey: 'planta-34' },
  { area: '35 m²', dormitorios: '2 dormitórios', imgKey: 'planta-35' },
  { area: '37 m²', dormitorios: '2 dormitórios', imgKey: 'planta-37a' },
  { area: '38 m²', dormitorios: '2 dormitórios', imgKey: 'planta-37b' },
  { area: '42 m²', dormitorios: '2 dormitórios', imgKey: 'planta-42' },
  { area: '48 m²', dormitorios: '2 dormitórios (suíte)', imgKey: 'planta-48' },
]

export const galeriaCategorias = [
  { key: 'fachada', label: 'Fachada', imgKey: 'fachada' },
  { key: 'piscina', label: 'Piscina', imgKey: 'piscina' },
  { key: 'rooftop', label: 'Rooftop', imgKey: 'rooftop3' },
  { key: 'academia', label: 'Academia', imgKey: 'fitness' },
  { key: 'coworking', label: 'Coworking', imgKey: 'coworking' },
  { key: 'playground', label: 'Playground', imgKey: 'playground' },
  { key: 'brinquedoteca', label: 'Brinquedoteca', imgKey: 'brinquedoteca' },
  { key: 'festas', label: 'Salão de Festas', imgKey: 'salao-festas' },
  { key: 'sportbar', label: 'Sport Bar', imgKey: 'sport-bar' },
  { key: 'petcare', label: 'Pet Care', imgKey: 'pet-care' },
  { key: 'churrasqueira', label: 'Churrasqueira', imgKey: 'churrasqueira' },
  { key: 'easymarket', label: 'Easy Market', imgKey: 'easy-market' },
  { key: 'lavanderia', label: 'Lavanderia', imgKey: 'lavanderia' },
  { key: 'salaojogos', label: 'Salão de Jogos', imgKey: 'salao-jogos' },
  { key: 'gourmet', label: 'Gourmet com Estar', imgKey: 'gourmet' },
  { key: 'sauna', label: 'Sauna', imgKey: 'sauna' },
  { key: 'portaria', label: 'Portaria', imgKey: 'portaria' },
  { key: 'miniquadra', label: 'Miniquadra', imgKey: 'miniquadra' },
]

// ---------------------------------------------------------------------------
// NOVO MUNDO CARRÃO — dados extraídos do book oficial
// ---------------------------------------------------------------------------
export const carraoInfo = {
  endereco: 'Rua Lutécia — São Paulo/SP',
  areaTerreno: '6.860,00 m²',
  torres: '4 (Torres A, B, C e D)',
  elevadores: 'Torres A e C — 5 / Torres B e D — 4',
  unidades: '1.248 unidades',
  vagas: '180 carro · 9 moto · 3 PCD',
  andares: 'Térreo + 24 pavimentos',
  aptosPorAndar: 'Torres A e C — 15 por andar / Torres B e D — 11 por andar',
  tipologia: 'Apartamentos de 1 e 2 dormitórios',
  realizacao: 'Cury Construtora e Incorporadora S/A',
}

export const carraoLocalizacaoPontos = [
  { titulo: 'Shopping Aricanduva', distancia: 'Próximo', tipo: 'shopping' },
  { titulo: 'Shopping Analia Franco', distancia: 'Próximo', tipo: 'shopping' },
  { titulo: 'Telhanorte Aricanduva', distancia: 'Próximo', tipo: 'mercado' },
  { titulo: 'Carrefour', distancia: 'Próximo', tipo: 'mercado' },
  { titulo: 'Assaí Atacadista', distancia: 'Próximo', tipo: 'mercado' },
  { titulo: 'Sonda Supermercados', distancia: 'Próximo', tipo: 'mercado' },
  { titulo: 'Drogaria São Paulo', distancia: 'Próximo', tipo: 'mercado' },
  { titulo: 'Quintal do Espeto', distancia: 'Próximo', tipo: 'mercado' },
  { titulo: 'Academia Smart Fit', distancia: 'Próximo', tipo: 'lazer' },
  { titulo: 'Hospital São Luiz', distancia: 'Próximo', tipo: 'seguranca' },
  { titulo: 'Ceret / Unicid', distancia: 'Próximo', tipo: 'lazer' },
  { titulo: 'Futuras Estações Santa Isabel e Guilherme Giorgi', distancia: 'Futuro', tipo: 'transporte' },
]

export const diferenciaisCarrao = [
  '1 e 2 dormitórios',
  'Opção de varanda',
  'Opção de suíte',
  'Lazer completo',
  'Piscina adulto e infantil',
  'Coworking',
  'Pet Care & Pet Place',
  'Fitness + Fitness Externo',
  'Sala de descanso / Sauna',
  'Playground',
  'Beach Tennis',
  'Sport Bar',
  'Brinquedoteca',
  'Bicicletário',
  'Espaço Beleza',
  'Rooftop',
  'Lavanderia',
  'Easy Market',
  'Churrasqueira',
]

export const carraoPlantas = [
  { area: '28 m²', dormitorios: '1 dormitório com varanda', imgKey: 'planta-carrao-28' },
  { area: '33 m²', dormitorios: '2 dormitórios', imgKey: 'planta-carrao-33' },
  { area: '42 m²', dormitorios: '2 dormitórios com varanda', imgKey: 'planta-carrao-42' },
  { area: '52 m²', dormitorios: '2 dormitórios com varanda e suíte', imgKey: 'planta-carrao-52' },
]

export const carraoGaleriaCategorias = [
  { key: 'fachada', label: 'Fachada', imgKey: 'carrao-fachada' },
  { key: 'piscina', label: 'Piscina', imgKey: 'carrao-piscina' },
  { key: 'churrasqueira', label: 'Churrasqueira', imgKey: 'carrao-churrasqueira' },
  { key: 'fitness', label: 'Fitness', imgKey: 'carrao-fitness' },
  { key: 'fitness-externo', label: 'Fitness Externo', imgKey: 'carrao-fitness-externo' },
  { key: 'beach-tennis', label: 'Beach Tennis', imgKey: 'carrao-beach-tennis' },
  { key: 'playground', label: 'Playground', imgKey: 'carrao-playground' },
  { key: 'salao-festas', label: 'Salão de Festas', imgKey: 'carrao-salao-festas' },
  { key: 'pet-place', label: 'Pet Place', imgKey: 'carrao-pet-place' },
  { key: 'brinquedoteca', label: 'Brinquedoteca', imgKey: 'carrao-brinquedoteca' },
  { key: 'sport-bar', label: 'Sport Bar', imgKey: 'carrao-sport-bar' },
  { key: 'delivery', label: 'Delivery', imgKey: 'carrao-delivery' },
  { key: 'bicicletario', label: 'Bicicletário', imgKey: 'carrao-bicicletario' },
  { key: 'easy-market', label: 'Easy Market', imgKey: 'carrao-easy-market' },
  { key: 'lavanderia', label: 'Lavanderia', imgKey: 'carrao-lavanderia' },
]

// ---------------------------------------------------------------------------
// PARQUE DAS NAÇÕES — Condomínio Granja Julieta — dados extraídos do book oficial
// ---------------------------------------------------------------------------
export const granjaInfo = {
  endereco: 'Granja Julieta — Santo Amaro, São Paulo/SP',
  areaTerreno: '4.799,24 m²',
  torres: '2 (Torre A e Torre B)',
  elevadores: 'Torre A — 6 / Torre B — 7',
  unidades: '840 unidades',
  andares: 'Torre A — Térreo + 24 pavimentos + rooftop / Torre B — Térreo + 24 pavimentos',
  aptosPorAndar: 'Torre A — 16 por andar / Torre B — 19 por andar',
  tipologia: 'Apartamentos de 1 e 2 dormitórios',
  realizacao: 'Cury Construtora e Incorporadora S/A',
}

export const granjaLocalizacaoPontos = [
  { titulo: 'Droga Raia', distancia: '3 min', tipo: 'mercado' },
  { titulo: 'Carrefour Hipermercado', distancia: '3 min', tipo: 'mercado' },
  { titulo: 'Shopping Parque da Cidade', distancia: '4 min', tipo: 'shopping' },
  { titulo: 'Universidade São Judas', distancia: '5 min', tipo: 'lazer' },
  { titulo: 'Estação Granja Julieta', distancia: '6 min', tipo: 'transporte' },
  { titulo: 'Pão de Açúcar', distancia: '9 min', tipo: 'mercado' },
  { titulo: 'Estação Alto da Boa Vista', distancia: '9 min', tipo: 'transporte' },
  { titulo: 'Morumbi Shopping', distancia: '9 min', tipo: 'shopping' },
]

export const diferenciaisGranja = [
  '1 e 2 dormitórios',
  'Opção de terraço',
  'Opção de suíte',
  'Lazer completo',
  'Piscinas adulto e infantil',
  'Fitness + Fitness externo',
  'Sauna',
  'Playground',
  'Beach Tennis',
  'Miniquadra grama sintética',
  'Brinquedoteca',
  'Pet Place',
  'Bicicletário',
  'Horta',
  'Rooftop com Luau e Lounge',
  'Lavanderia',
  'Easy Market',
  'Salão de festas',
  'Churrasqueira gourmet',
]

export const granjaPlantas = [
  { area: '26,56 m²', dormitorios: '1 dormitório com terraço', imgKey: 'planta-granja-26' },
  { area: '32,01 m²', dormitorios: '2 dormitórios', imgKey: 'planta-granja-32' },
  { area: '36,80 m²', dormitorios: '2 dormitórios com terraço', imgKey: 'planta-granja-36' },
  { area: '41,70 m²', dormitorios: '2 dormitórios com terraço', imgKey: 'planta-granja-41' },
  { area: '42,64 m²', dormitorios: '2 dormitórios com terraço', imgKey: 'planta-granja-42' },
  { area: '52,64 m²', dormitorios: '2 dormitórios com suíte e terraço', imgKey: 'planta-granja-52a' },
  { area: '52,92 m²', dormitorios: '2 dormitórios com suíte e terraço', imgKey: 'planta-granja-52b' },
  { area: '53,82 m²', dormitorios: '2 dormitórios com suíte e terraço', imgKey: 'planta-granja-53' },
]

export const granjaGaleriaCategorias = [
  { key: 'rooftop1', label: 'Rooftop', imgKey: 'granja-rooftop1' },
  { key: 'rooftop2', label: 'Rooftop Lounge', imgKey: 'granja-rooftop2' },
  { key: 'piscina', label: 'Piscina', imgKey: 'granja-piscina' },
  { key: 'fitness', label: 'Fitness', imgKey: 'granja-fitness' },
  { key: 'sauna', label: 'Sauna', imgKey: 'granja-sauna' },
  { key: 'beach-tennis', label: 'Beach Tennis', imgKey: 'granja-beach-tennis' },
  { key: 'miniquadra', label: 'Miniquadra', imgKey: 'granja-miniquadra' },
  { key: 'playground', label: 'Playground', imgKey: 'granja-playground' },
  { key: 'brinquedoteca', label: 'Brinquedoteca', imgKey: 'granja-brinquedoteca' },
  { key: 'salao-festas', label: 'Salão de Festas', imgKey: 'granja-salao-festas' },
  { key: 'apoio-festas', label: 'Apoio Festas', imgKey: 'granja-apoio-festas' },
  { key: 'churrasqueira-gourmet', label: 'Churrasqueira Gourmet', imgKey: 'granja-churrasqueira-gourmet' },
  { key: 'pet-place', label: 'Pet Place', imgKey: 'granja-pet-place' },
  { key: 'bicicletario', label: 'Bicicletário', imgKey: 'granja-bicicletario' },
  { key: 'easy-market', label: 'Easy Market', imgKey: 'granja-easy-market' },
  { key: 'delivery', label: 'Delivery', imgKey: 'granja-delivery' },
  { key: 'portaria', label: 'Portaria', imgKey: 'granja-portaria' },
]

// ---------------------------------------------------------------------------
// NOVA LEOPOLDINA — Condomínio Art — dados extraídos do book oficial
// ---------------------------------------------------------------------------
export const leoInfo = {
  endereco: 'Rua Othão — Vila Leopoldina, São Paulo/SP',
  areaTerreno: '7.195,51 m²',
  torres: '4 (Torres A, B, C e D)',
  elevadores: 'Torre A — 3 / Torres B, C e D — 2',
  unidades: '653 unidades',
  andares: 'Torres A/B/C/D — Térreo + 9 pavimentos',
  aptosPorAndar: 'Torre A — 22 por andar / Torres B, C e D — 15 por andar',
  tipologia: 'Apartamentos de 2 dormitórios com terraço',
  realizacao: 'Cury Construtora e Incorporadora S/A',
}

export const leoLocalizacaoPontos = [
  { titulo: 'CEAGESP', distancia: '2 min a pé', tipo: 'mercado' },
  { titulo: 'Estação Imperatriz Leopoldina (Linha 8)', distancia: '1,2 km', tipo: 'transporte' },
  { titulo: 'SESC Leopoldina', distancia: '8 min de carro', tipo: 'lazer' },
  { titulo: 'Estação Ceasa (Linha 9)', distancia: '10 min a pé', tipo: 'transporte' },
  { titulo: 'Campus WPP Vila', distancia: 'Próximo', tipo: 'lazer' },
  { titulo: 'Parque Villa-Lobos', distancia: 'Próximo', tipo: 'lazer' },
  { titulo: 'Shopping Villa-Lobos', distancia: 'Próximo', tipo: 'shopping' },
  { titulo: 'Marginal Tietê e Marginal Pinheiros', distancia: 'Acesso fácil', tipo: 'transporte' },
]

export const diferenciaisLeo = [
  '2 dormitórios com terraço',
  'Lazer completo',
  'Piscina adulto e infantil',
  'Coworking',
  'Pet Place & Pet Care',
  'Fitness + Fitness externo',
  'Sauna/Descanso',
  'Playground',
  'Quadra grama artificial',
  'Sport Bar',
  'Brinquedoteca',
  'Bicicletário',
  'Espaço Beleza',
  'Lounge de convivência e festas',
  'Lavanderia',
  'Easy Market',
  'Salão de festas',
  'Churrasqueiras 01 e 02',
]

export const leoPlantas = [
  { area: '36,80 m²', dormitorios: '2 dormitórios com terraço', imgKey: 'planta-leo-36-80' },
  { area: '36,83 m²', dormitorios: '2 dormitórios com terraço', imgKey: 'planta-leo-36-83' },
  { area: '39,07 m²', dormitorios: '2 dormitórios com terraço', imgKey: 'planta-leo-39-07' },
  { area: '41,63 m²', dormitorios: '2 dormitórios com terraço', imgKey: 'planta-leo-41-63' },
]

export const leoGaleriaCategorias = [
  { key: 'piscina', label: 'Piscina', imgKey: 'leo-piscina' },
  { key: 'fitness', label: 'Fitness', imgKey: 'leo-fitness' },
  { key: 'fitness-externo', label: 'Fitness Externo', imgKey: 'leo-fitness-externo' },
  { key: 'sauna-descanso', label: 'Sauna/Descanso', imgKey: 'leo-sauna-descanso' },
  { key: 'sport-bar', label: 'Sport Bar', imgKey: 'leo-sport-bar' },
  { key: 'coworking', label: 'Coworking', imgKey: 'leo-coworking' },
  { key: 'quadra-grama', label: 'Quadra Grama Artificial', imgKey: 'leo-quadra-grama' },
  { key: 'playground', label: 'Playground', imgKey: 'leo-playground' },
  { key: 'brinquedoteca', label: 'Brinquedoteca', imgKey: 'leo-brinquedoteca' },
  { key: 'salao-festas', label: 'Salão de Festas', imgKey: 'leo-salao-festas' },
  { key: 'churrasqueira', label: 'Churrasqueira', imgKey: 'leo-churrasqueira' },
  { key: 'espaco-beleza', label: 'Espaço Beleza', imgKey: 'leo-espaco-beleza' },
  { key: 'pet-place', label: 'Pet Place', imgKey: 'leo-pet-place' },
  { key: 'pet-care', label: 'Pet Care', imgKey: 'leo-pet-care' },
  { key: 'bicicletario', label: 'Bicicletário', imgKey: 'leo-bicicletario' },
  { key: 'easy-market', label: 'Easy Market', imgKey: 'leo-easy-market' },
  { key: 'delivery', label: 'Delivery', imgKey: 'leo-delivery' },
]

export const faqItems = [
  {
    pergunta: 'Posso usar o FGTS na compra do apartamento?',
    resposta:
      'Sim, o FGTS pode ser utilizado tanto na entrada quanto para amortizar o saldo devedor, dependendo do seu enquadramento. Cada caso tem regras específicas — fale com o especialista pelo WhatsApp e receba uma simulação personalizada.',
  },
  {
    pergunta: 'Como funciona o Minha Casa Minha Vida nos lançamentos Cury?',
    resposta:
      'Empreendimentos como o Cidade Parque Guarapiranga contam com unidades enquadradas no programa habitacional, com condições facilitadas de renda e financiamento. Envie sua faixa de renda pelo WhatsApp para saber se você se enquadra.',
  },
  {
    pergunta: 'Preciso dar entrada para comprar?',
    resposta:
      'A entrada pode ser parcelada diretamente com a construtora, facilitando o planejamento financeiro. Fale com o especialista para simular o valor de entrada ideal para o seu perfil.',
  },
  {
    pergunta: 'Como funciona o financiamento pela Caixa?',
    resposta:
      'A Cury tem parceria direta com a Caixa Econômica Federal para agilizar a aprovação de crédito. O especialista Slenderman te ajuda em todo o processo, da análise de crédito até a assinatura do contrato.',
  },
  {
    pergunta: 'Como posso agendar uma visita a um empreendimento?',
    resposta:
      'É simples: chame no WhatsApp e o especialista agenda o melhor horário para você conhecer o apartamento decorado e as áreas de lazer pessoalmente.',
  },
  {
    pergunta: 'Existe opção de apartamento com vaga de garagem?',
    resposta:
      'Sim, há unidades com opção de vaga disponível em diversos empreendimentos. Como as vagas são limitadas, fale agora com o especialista para verificar a disponibilidade na sua planta de interesse.',
  },
  {
    pergunta: 'Existe apartamento com suíte?',
    resposta:
      'Sim — por exemplo, a planta de 48 m² do Cidade Parque Guarapiranga e a de 52 m² do Novo Mundo Carrão contam com opção de suíte. Chame no WhatsApp para ver a planta completa e os valores atualizados.',
  },
]
