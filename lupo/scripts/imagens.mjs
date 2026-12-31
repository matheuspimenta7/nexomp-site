// Baixa as fotos do CDN público da loja, otimiza e recorta o fundo das cenas grandes.
// O recorte usa um pacote grande (~140 MB), instalado só quando precisa:
//   npm i --no-save @imgly/background-removal-node && npm run imagens
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const aqui = path.dirname(new URL(import.meta.url).pathname);
const saida = path.join(aqui, '../src/img');
const { imagens, recortes } = JSON.parse(fs.readFileSync(path.join(aqui, '../src/dados/imagens.json'), 'utf8'));
fs.mkdirSync(saida, { recursive: true });

const baixa = async (u, w) => {
  const r = await fetch(`${u}?width=${w}`, { headers: { 'user-agent': 'Mozilla/5.0' } });
  if (!r.ok) throw new Error(`${r.status} em ${u}`);
  return Buffer.from(await r.arrayBuffer());
};
async function fila(itens, n, fn) {
  const resto = [...itens];
  await Promise.all(Array.from({ length: n }, async () => { while (resto.length) await fn(resto.shift()); }));
}

await fila(Object.entries(imagens), 8, async ([nome, url]) => {
  const f = path.join(saida, `${nome}.webp`);
  if (fs.existsSync(f)) return;
  await sharp(await baixa(url, 900)).resize({ width: 640, height: 854, fit: 'cover', position: 'top', background: '#fff' })
    .webp({ quality: 74 }).toFile(f);
});
console.log('fotos ok');

const faltam = Object.entries(recortes).filter(([n]) => !fs.existsSync(path.join(saida, `r-${n}.webp`)));
if (faltam.length) {
  const { removeBackground } = await import('@imgly/background-removal-node');
  for (const [nome, url] of faltam) {
    const jpg = await sharp(await baixa(url, 1200)).jpeg({ quality: 95 }).toBuffer();
    const semFundo = await removeBackground(new Blob([jpg], { type: 'image/jpeg' }), { model: 'medium', output: { format: 'image/png' } });
    await sharp(Buffer.from(await semFundo.arrayBuffer())).trim({ threshold: 6 }).resize({ height: 1100, withoutEnlargement: true })
      .webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(saida, `r-${nome}.webp`));
    console.log('recorte', nome);
  }
}
