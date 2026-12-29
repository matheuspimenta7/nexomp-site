import catalogo from './dados/catalogo.json';
import origem from './dados/imagens.json';

export interface Tam { v: number; t: string; n: string; ok: boolean }
export interface Cor { codigo: string; nome: string; hex: string; fotos: string[]; url: string; preco: number; tamanhos: Tam[] }
export interface Peca { id: string; nome: string; grupo: string; trama: string; resumo: string; porques: [string, string][]; ia?: boolean; sku: string; cores: Cor[] }
export const PECAS = catalogo.pecas as unknown as Peca[];
export const DATA = catalogo.data.split('-').reverse().join('/');
export const peca = (id: string) => PECAS.find((p) => p.id === id)!;

const locais = import.meta.glob('./img/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const deOnde: Record<string, string> = { ...origem.imagens, ...Object.fromEntries(Object.entries(origem.recortes).map(([k, v]) => [`r-${k}`, v])) };
/** Foto local otimizada; se a pasta src/img não existir, usa o CDN da loja oficial. */
export const foto = (n: string) => locais[`./img/${n}.webp`] ?? `${deOnde[n]}?width=800`;

export const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
export const limita = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const reais = (c: number) => brl.format(c / 100);
export const parcela = (c: number) => `ou 6x de ${reais(Math.round(c / 6))}`;
export const valor = (c: number) => `<p class="valor">${reais(c)}<small>${parcela(c)}</small></p>`;

/**
 * Transição "carreiras": a cena entra como a máquina de meia-malha tece,
 * uma faixa por vez, indo e voltando, de baixo para cima.
 */
export function carreiras(el: HTMLElement, p: number, n = 7) {
  if (p <= 0) { el.style.visibility = 'hidden'; return; }
  el.style.visibility = 'visible';
  if (p >= 1) { el.style.clipPath = 'none'; return; }
  const w = el.offsetWidth, h = el.offsetHeight, fx = h / n;
  let d = '';
  for (let i = 0; i < n; i++) {
    const q = limita((p * (n + 2) - i) / 3);
    if (q <= 0) break;
    const c = w * (1 - (1 - q) ** 2.4), y = h - (i + 1) * fx;
    d += `M${i % 2 ? (w - c).toFixed(1) : 0} ${y.toFixed(1)}h${c.toFixed(1)}v${(fx + 1).toFixed(1)}h${(-c).toFixed(1)}z`;
  }
  el.style.clipPath = `path("${d}")`;
}

let t = 0;
export function recado(txt: string) {
  const r = $('#recado'); r.textContent = txt; r.classList.add('on');
  clearTimeout(t); t = window.setTimeout(() => r.classList.remove('on'), 2600);
}
