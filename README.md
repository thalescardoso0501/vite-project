# Slenderman — Apartamentos Cury em São Paulo

Landing page de alta conversão para captação de leads via WhatsApp,
construída com **Vite + React + JavaScript + Tailwind CSS**.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

Os arquivos finais ficam em `dist/`, prontos para deploy em qualquer
hospedagem estática (Vercel, Netlify, Cloudflare Pages, etc).

## Estrutura

```
src/
├── assets/img/       # imagens extraídas oficialmente do book do Guarapiranga
├── components/       # componentes reutilizáveis (Navbar, Hero, Galeria, FAQ...)
├── pages/             # Home, Guarapiranga, Empreendimentos, Sobre, FAQ, Contato
├── hooks/useSEO.js    # title + meta description por página
├── utils/whatsapp.js  # fonte única do número e mensagens do WhatsApp
├── utils/data.js       # conteúdo (empreendimentos, diferenciais, FAQ...)
└── utils/images.js     # mapa central das imagens do Guarapiranga
```

## Onde ajustar o essencial

- **Número/mensagens do WhatsApp:** `src/utils/whatsapp.js`
- **Textos e dados dos empreendimentos:** `src/utils/data.js`
- **Cores/tipografia da marca:** `tailwind.config.js`
- **SEO (meta tags, JSON-LD):** `index.html` e `src/hooks/useSEO.js`

## Sobre as imagens

Todas as fotos e plantas do **Cidade Parque Guarapiranga** foram extraídas
diretamente do book oficial em PDF enviado (fachada, piscina, rooftop,
plantas, mapa de localização etc). Os outros 4 empreendimentos (Carrão,
Vila Leopoldina, Alto da Granja Julieta, The One) ainda não têm fotos reais
disponíveis — por isso usam um tratamento visual com a paleta da marca
(sem fotos de banco de imagens genéricas). Assim que você tiver os books
desses empreendimentos, é só trocar em `src/utils/data.js` (campo `imagem`).

## Paleta e tipografia

- **Fraunces** (serifada, editorial) para títulos — remete à sofisticação
  do logotipo "Cidade Parque Guarapiranga".
- **Inter** para corpo de texto — legibilidade em qualquer tela.
- **Azul-marinho profundo** (`deep`) — cor de água/reflexo, usada no book.
- **Verde-oliva** (`moss`) — vegetação/parque.
- **Terracota** (`clay`) — cor de destaque/CTA, inspirada no wayfinding
  laranja do playground e das plantas do book.
