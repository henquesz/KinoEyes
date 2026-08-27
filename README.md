# Rafaela Neves — Portfólio

Site de portfólio para a fotógrafa **Rafaela Neves**
([@kino.eyes](https://instagram.com/kino.eyes) · [behance.net/rafaelanr](https://www.behance.net/rafaelanr)),
inspirado na experiência do site [nicolaromei.com](https://www.nicolaromei.com/)
(animações, scroll suave, transições de página).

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

## Publicando (deploy)

O jeito mais simples é a Vercel (mesma empresa do Next.js):

1. Suba este projeto para um repositório no GitHub.
2. Em vercel.com, clique em "New Project" e importe o repositório.
3. Deixe as configurações padrão (Vercel detecta Next.js automaticamente) e
   clique em Deploy.

Também funciona em Netlify, Cloudflare Pages ou qualquer host com suporte a
Next.js.

## O que trocar antes de publicar

Este projeto já usa as fotos de capa reais dos 12 trabalhos do Behance da
Rafaela (carregadas diretamente da CDN do Behance via next/image), mas
alguns textos são **placeholders** e devem ser revisados com ela antes de ir
ao ar:

- **src/lib/projects.ts** — cada projeto tem um campo `description`
  (parágrafo maior, na página do trabalho) e `synopsis` (linha curta, no
  grid). Foram escritos a partir dos títulos dos projetos no Behance — vale a
  Rafaela reescrever com o contexto real de cada série. É aqui também que dá
  pra ajustar `category` (Editorial / Documental / Retrato / Rua / Cultura).
- **E-mail de contato** — `contato@rafaelaneves.com`, em
  `src/components/Contact.tsx` (aparece duas vezes), é só um placeholder.
  Troque pelo e-mail real dela.
- **metadataBase** em `src/app/layout.tsx` — troque
  `https://rafaelaneves.com` pela URL final do site quando publicar (usada só
  para gerar links absolutos de compartilhamento/SEO).
- Se ela adicionar novos trabalhos no Behance, é só adicionar um novo objeto
  em `src/lib/projects.ts` (a imagem de capa, o link do Behance e a
  numeração do rolo são geradas a partir dali automaticamente).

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
