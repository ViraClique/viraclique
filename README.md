# ViraClique — projeto React

Landing page da ViraClique convertida do HTML estático para uma aplicação React com Vite.

## Tecnologias

- React
- Vite
- JavaScript/JSX
- CSS responsivo
- Intersection Observer para animações de entrada

## Como rodar

Requisito: Node.js 20.19 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço exibido pelo Vite no terminal.

## Build de produção

```bash
npm run build
```

A versão pronta para publicação será criada em `dist/`.

Para testar o build localmente:

```bash
npm run preview
```

## Onde editar os dados da empresa

Edite apenas:

```text
src/config/site.js
```

Nesse arquivo você pode trocar:

- número e mensagem do WhatsApp;
- telefone exibido;
- e-mail;
- Instagram, LinkedIn e YouTube;
- domínio do site.

## Estrutura principal

```text
viraclique-react/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Process.jsx
│   │   ├── Solutions.jsx
│   │   ├── Cases.jsx
│   │   ├── FinalCta.jsx
│   │   ├── Footer.jsx
│   │   └── WhatsAppFloat.jsx
│   ├── config/
│   │   └── site.js
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── dist/
├── index.html
├── package.json
└── vite.config.js
```

## Publicação

Em hospedagens como Vercel ou Netlify, use:

- comando de build: `npm run build`
- diretório de saída: `dist`

## Observação sobre as imagens dos cases

As imagens dos cards de cases continuam usando as URLs do Unsplash presentes no HTML original. Os dois arquivos de logo em Base64 foram extraídos e organizados em `public/assets`.
