// Lê o catálogo público da loja oficial e grava preço, tamanhos e estoque das peças escolhidas.
// Uso: npm run catalogo   (ou: node scripts/catalogo.mjs pasta-com-json-ja-baixados)
import fs from 'node:fs';
import path from 'node:path';
import { SELECAO, RECORTES } from './selecao.mjs';

const LOJA = 'https://www.lupo.com.br';
const aqui = path.dirname(new URL(import.meta.url).pathname);

async function pagina(n) {
  if (process.argv[2]) {
    const f = path.join(process.argv[2], `${n}.json`);
    return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).products : [];
  }
  const r = await fetch(`${LOJA}/products.json?limit=250&page=${n}`, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!r.ok) throw new Error(`Loja respondeu ${r.status} na página ${n}`);
  return (await r.json()).products;
}

const todos = [];
for (let n = 1; n < 40; n++) {
  const lote = await pagina(n);
  if (!lote.length) break;
  todos.push(...lote);
}

const acha = (sku, cor) => todos.find((p) =>
  p.variants.some((v) => (v.sku || '').startsWith(sku)) && p.options[0].values[0].trim().endsWith(cor));
const limpa = (u) => u.split('?')[0];

const imagens = {};
const pecas = SELECAO.map(({ sku, sku2, cores, ...resto }) => ({
  ...resto, sku,
  cores: cores.map(([codigo, nome, hex, f1, f2]) => {
    const p = acha(sku, codigo) || (sku2 && acha(sku2, codigo));
    if (!p) throw new Error(`Não achei ${sku} na cor ${codigo}`);
    const fotos = [f1, f2].map((i) => p.images[i]).filter(Boolean).map((im, i) => {
      const nomeFoto = `${resto.id}-${codigo}-${i + 1}`;
      imagens[nomeFoto] = limpa(im.src);
      return nomeFoto;
    });
    return {
      codigo, nome, hex, fotos,
      url: `${LOJA}/products/${p.handle}`,
      preco: Math.round(parseFloat(p.variants[0].price) * 100),
      tamanhos: p.variants.map((v) => {
        const m = /^(\S+)\s*\((.+)\)$/.exec(v.option2 || '');
        return { v: v.id, t: m ? m[1] : v.option2, n: m ? m[2].toLowerCase() : '', ok: v.available };
      }),
    };
  }),
}));

const recortes = {};
for (const [arquivo, sku, cor, i] of RECORTES) {
  const p = acha(sku, cor);
  if (!p?.images[i]) throw new Error(`Sem foto para o recorte ${arquivo}`);
  recortes[arquivo] = limpa(p.images[i].src);
}

const data = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(aqui, '../src/dados/catalogo.json'), JSON.stringify({ data, pecas }, null, 1));
fs.writeFileSync(path.join(aqui, '../src/dados/imagens.json'), JSON.stringify({ imagens, recortes }, null, 1));
console.log(`${pecas.length} peças, ${Object.keys(imagens).length} fotos, ${Object.keys(recortes).length} recortes (${data})`);
