export type Project = {
  slug: string;
  frame: string; // film-frame number, e.g. "01"
  title: string;
  category: string;
  location: string;
  synopsis: string; // short line for the grid
  description: string; // longer placeholder paragraph for the detail page
  cover: string;
  coverWidth: number;
  coverHeight: number;
  behanceUrl: string;
};

export const projects: Project[] = [
  {
    slug: "filhos-da-terra",
    frame: "01",
    title: "Filhos da Terra",
    category: "Documental",
    location: "São Paulo, Brasil",
    synopsis: "Retratos de pertencimento e resistência.",
    description:
      "Uma série documental sobre a relação entre corpo, terra e memória — construída a partir de convivência e escuta antes da câmera.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/568dcd220855195.Y3JvcCw1MTEzLDQwMDAsNDQzLDA.jpg",
    coverWidth: 5113,
    coverHeight: 4000,
    behanceUrl: "https://www.behance.net/gallery/220855195/Filhos-da-Terra",
  },
  {
    slug: "projeto-gabriella-serra",
    frame: "02",
    title: "Projeto Gabriella Serra",
    category: "Editorial",
    location: "São Paulo, Brasil",
    synopsis: "Um ensaio editorial sobre presença e luz.",
    description:
      "Ensaio editorial construído em parceria com a modelo Gabriella Serra, explorando enquadramento, luz natural e direção de arte minimalista.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/1dc686166096385.Y3JvcCwxMjE5LDk1Myw4Nyw2OTQ.jpg",
    coverWidth: 1219,
    coverHeight: 953,
    behanceUrl:
      "https://www.behance.net/gallery/166096385/Projeto-Gabriella-Serra",
  },
  {
    slug: "terremoto-soundsystem",
    frame: "03",
    title: "Terremoto Soundsystem",
    category: "Cultura",
    location: "São Paulo, Brasil",
    synopsis: "Som, suor e coletivo na madrugada paulistana.",
    description:
      "Registro documental de uma noite de sound system — a energia do grave, o corpo coletivo e a cultura de rua que resiste depois da meia-noite.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/264d1e220859493.Y3JvcCwzMzk1LDI2NTUsNTk2LDE5MzM.jpg",
    coverWidth: 3395,
    coverHeight: 2655,
    behanceUrl:
      "https://www.behance.net/gallery/220859493/Terremoto-Soundsystem",
  },
  {
    slug: "para-alem-da-fluidez",
    frame: "04",
    title: "Para Além da Fluidez",
    category: "Retrato",
    location: "São Paulo, Brasil",
    synopsis: "Um estudo de retrato sobre identidade e corpo.",
    description:
      "Série de retratos que investiga identidade, fluidez e representação — um exercício de olhar atento e colaboração com quem está diante da lente.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/5453f8185655359.Y3JvcCwxNDAwLDEwOTUsMCwzMjI.jpg",
    coverWidth: 1400,
    coverHeight: 1095,
    behanceUrl:
      "https://www.behance.net/gallery/185655359/Para-Alm-da-Fluidez",
  },
  {
    slug: "rua",
    frame: "05",
    title: "Rua",
    category: "Rua",
    location: "São Paulo, Brasil",
    synopsis: "Fotografia de rua — o acaso como composição.",
    description:
      "Caminhadas pelo centro de São Paulo em busca do gesto involuntário: pessoas, sombras e o acaso urbano organizado em quadro.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/f1b759166097445.Y3JvcCwxMzMzLDEwNDIsMCw0Nzg.jpg",
    coverWidth: 1333,
    coverHeight: 1042,
    behanceUrl: "https://www.behance.net/gallery/166097445/Rua",
  },
  {
    slug: "kyra",
    frame: "06",
    title: "KYRA",
    category: "Retrato",
    location: "São Paulo, Brasil",
    synopsis: "Um ensaio de retrato intimista.",
    description:
      "Ensaio de retrato construído a partir da confiança entre fotógrafa e modelo — luz baixa, silêncio e proximidade.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/65db91166095767.Y3JvcCwxMjAwLDkzOCwwLDIwNA.jpg",
    coverWidth: 1200,
    coverHeight: 938,
    behanceUrl: "https://www.behance.net/gallery/166095767/KYRA",
  },
  {
    slug: "ratha-yatra",
    frame: "07",
    title: "Ratha Yatra",
    category: "Documental",
    location: "São Paulo, Brasil",
    synopsis: "A procissão dos carros — fé em movimento.",
    description:
      "Cobertura documental do festival Ratha Yatra: cor, devoção e comunidade em uma das celebrações mais vibrantes da cidade.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/6a8209220856493.Y3JvcCw0ODY1LDM4MDYsNjI2LDA.jpg",
    coverWidth: 4865,
    coverHeight: 3806,
    behanceUrl: "https://www.behance.net/gallery/220856493/Ratha-Yatra",
  },
  {
    slug: "retratos",
    frame: "08",
    title: "Retratos",
    category: "Retrato",
    location: "São Paulo, Brasil",
    synopsis: "Estudos de rosto, luz e permanência.",
    description:
      "Coleção contínua de retratos — um caderno de rostos, expressões e a luz específica de cada encontro.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/8dca41166096757.Y3JvcCwzNjUxLDI4NTUsMCwxMzEw.jpg",
    coverWidth: 3651,
    coverHeight: 2855,
    behanceUrl: "https://www.behance.net/gallery/166096757/Retratos",
  },
  {
    slug: "ocupacao-9-de-julho",
    frame: "09",
    title: "Ocupação 9 de julho",
    category: "Documental",
    location: "São Paulo, Brasil",
    synopsis: "Moradia, luta e cotidiano em uma ocupação urbana.",
    description:
      "Registro do cotidiano de uma ocupação urbana no centro de São Paulo — moradia como pauta política e como casa.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/f591ad220858017.Y3JvcCw0MzUxLDM0MDQsNjU3LDA.jpg",
    coverWidth: 4351,
    coverHeight: 3404,
    behanceUrl:
      "https://www.behance.net/gallery/220858017/Ocupacao-9-de-julho",
  },
  {
    slug: "spray-motions",
    frame: "10",
    title: "Spray Motions",
    category: "Rua",
    location: "São Paulo, Brasil",
    synopsis: "O grafite em movimento — gesto, lata e concreto.",
    description:
      "Série sobre arte urbana em ação: a mão que pinta, a lata que solta e o concreto que vira suporte.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/9850fc186198477.Y3JvcCw0ODI0LDM3NzQsNDE4LDA.jpg",
    coverWidth: 4824,
    coverHeight: 3774,
    behanceUrl: "https://www.behance.net/gallery/186198477/Spray-Motions",
  },
  {
    slug: "espresso",
    frame: "11",
    title: "Espresso",
    category: "Editorial",
    location: "São Paulo, Brasil",
    synopsis: "Um ensaio curto sobre pausa e ritual.",
    description:
      "Pequeno ensaio editorial sobre o ritual do café — textura, vapor e a pausa de um instante fotografado.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/980ff4185656397.Y3JvcCwzNDI4LDI2ODEsMCwxNDA4.jpg",
    coverWidth: 3428,
    coverHeight: 2681,
    behanceUrl: "https://www.behance.net/gallery/185656397/Espresso",
  },
  {
    slug: "ana-joao",
    frame: "12",
    title: "Ana & João",
    category: "Editorial",
    location: "São Paulo, Brasil",
    synopsis: "Um ensaio de casal — cumplicidade em quadro.",
    description:
      "Ensaio editorial sobre dois — cumplicidade, gesto e a leveza de um vínculo fotografado sem pose.",
    cover:
      "https://mir-s3-cdn-cf.behance.net/projects/404/c63443187950443.Y3JvcCwzOTk5LDMxMjgsMCwyODYx.jpg",
    coverWidth: 3999,
    coverHeight: 3128,
    behanceUrl: "https://www.behance.net/gallery/187950443/Ana-Joao",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  return { next, prev };
}
