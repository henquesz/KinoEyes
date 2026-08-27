# Rafaela Neves — Portfólio

Site de portfólio para a fotógrafa **Rafaela Neves**
([@kino.eyes](https://instagram.com/kino.eyes) · [behance.net/rafaelanr](https://www.behance.net/rafaelanr))

Construído com **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**,
com animações em **GSAP + ScrollTrigger**, **Framer Motion** (transições de
página) e **Lenis** (scroll suave).

## Conceito visual

Um "rolo de contato" (contact sheet) digital: cursor em forma de lupa,
pré-loader como abertura de obturador, grão de filme, contador de rolo/frame
fixo na lateral, e cada trabalho numerado como um quadro do rolo (Nº 01–12).
Paleta escura e editorial (tinta quase-preta, osso/bege claro, vermelho de
câmera escura) com serifada Fraunces para títulos e Space Grotesk para
UI/legendas.

## Rodando localmente

Requer Node.js 20+.

```bash
npm install
npm run dev
```

Abra http://localhost:3000

```bash
npm run build   # build de produção
npm run start   # roda o build de produção
npm run lint    # eslint
```


## Estrutura

```
src/
  app/
    layout.tsx              # fontes, preloader, cursor, grao, transicoes
    page.tsx                # home (Hero, Marquee, Sobre, Trabalhos, Contato)
    icon.tsx                # favicon gerado
    opengraph-image.tsx     # imagem de compartilhamento gerada
    not-found.tsx           # 404 no mesmo estilo do site
    trabalho/[slug]/        # pagina de cada trabalho
  components/                # Hero, Work, About, Contact, cursor, etc.
  lib/
    projects.ts              # dados dos 12 trabalhos (fonte de tudo)
    motion.ts                 # helper de prefers-reduced-motion
```

## Créditos

Fotografias de Rafaela Neves (behance.net/rafaelanr).
Fontes Fraunces e Space Grotesk (Google Fonts, licença SIL Open Font License).
