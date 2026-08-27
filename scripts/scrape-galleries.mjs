// Extrai a lista de imagens de cada galeria do Behance a partir do JSON
// embutido na pagina, e gera src/lib/galleries.ts
import { readFileSync, writeFileSync } from "node:fs";

const ROOT = process.argv[2];
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

// le slug + behanceUrl direto do projects.ts, sem precisar compilar TS
const src = readFileSync(`${ROOT}/src/lib/projects.ts`, "utf8");
const projects = [];
const re = /slug:\s*"([^"]+)"[\s\S]*?behanceUrl:\s*\n?\s*"([^"]+)"/g;
let m;
while ((m = re.exec(src))) projects.push({ slug: m[1], url: m[2] });

/** anda pelas chaves a partir de um indice e devolve o objeto JSON completo */
function sliceObject(text, start) {
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return text.slice(start, i + 1);
    }
  }
  return null;
}

/**
 * O Behance lista variantes que nao existem de verdade (os modulos de GIF
 * anunciam .../1400_still/... e ele responde 404). Por isso devolvemos uma lista
 * de candidatos em ordem de preferencia e quem chama confere com um HEAD.
 */
function candidates(sizes) {
  const all = Array.isArray(sizes.allAvailable) ? sizes.allAvailable : [];
  const list = all.filter((a) => a.url && a.width);

  const disp = sizes.size_disp;
  if (disp && disp.url) list.push({ url: disp.url, width: disp.width });
  if (!list.length) return [];

  // a partir do nome do arquivo dava pra derivar outras variantes; a 1400_webp
  // e a que socorre os modulos de GIF
  const file = (disp?.url || list[0].url).split("/").pop();
  list.push({
    url: `https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/${file}`,
    width: 1400,
  });

  const ratio = disp && disp.width && disp.height ? disp.height / disp.width : 1;

  const under = list.filter((a) => a.width <= 1400).sort((a, b) => b.width - a.width);
  const over = list.filter((a) => a.width > 1400).sort((a, b) => a.width - b.width);

  return [...under, ...over].map((a) => ({
    src: a.url,
    width: a.width,
    height: Math.round(a.width * ratio),
  }));
}

async function firstThatExists(list) {
  for (const img of list) {
    try {
      const r = await fetch(img.src, { method: "HEAD" });
      if (r.ok && (r.headers.get("content-type") || "").startsWith("image/")) {
        return img;
      }
    } catch {
      // tenta a proxima variante
    }
  }
  return null;
}

const out = {};

for (const p of projects) {
  const galleryId = (p.url.match(/gallery\/(\d+)/) || [])[1];
  const res = await fetch(p.url, { headers: { "user-agent": UA } });
  const html = await res.text();

  const images = [];
  const seen = new Set();
  let idx = 0;
  const key = '"imageSizes":';
  while ((idx = html.indexOf(key, idx)) !== -1) {
    const objStart = html.indexOf("{", idx + key.length);
    const raw = sliceObject(html, objStart);
    idx = objStart + 1;
    if (!raw) continue;

    let sizes;
    try {
      sizes = JSON.parse(raw);
    } catch {
      continue;
    }

    const list = candidates(sizes);
    // o id da galeria vem no nome do arquivo: descarta as recomendacoes do rodape
    if (!list.length || !list[0].src.includes(galleryId)) continue;
    const file = list[0].src.split("/").pop();
    if (seen.has(file)) continue;
    seen.add(file);

    const img = await firstThatExists(list);
    if (!img) {
      console.log(`  ! nenhuma variante valida para ${file}`);
      continue;
    }
    images.push(img);
  }

  out[p.slug] = images;
  console.log(
    `${res.status} ${p.slug}: ${images.length} imagens` +
      (images.length ? ` (1a: ${images[0].width}x${images[0].height})` : "")
  );
  await new Promise((r) => setTimeout(r, 400));
}

const total = Object.values(out).reduce((s, a) => s + a.length, 0);
console.log(`\ntotal: ${total} imagens em ${Object.keys(out).length} galerias`);

const banner = `// GERADO AUTOMATICAMENTE a partir das galerias do Behance.
// Para atualizar depois que a Rafaela publicar ou reordenar fotos, rode de novo
// o extrator (scripts/scrape-galleries.mjs) e substitua este arquivo.

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
};

export const galleries: Record<string, GalleryImage[]> = `;

const body = JSON.stringify(out, null, 2)
  .replace(/"(src|width|height)":/g, "$1:")
  .replace(/"([a-z0-9-]+)": \[/g, '"$1": [');

writeFileSync(`${ROOT}/src/lib/galleries.ts`, `${banner}${body};\n`, "utf8");
console.log("escrito: src/lib/galleries.ts");
