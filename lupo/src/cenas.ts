// Palco: cinco destaques, cada um com seu campo de cor, trocados por "carreiras".
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, calmo, carreiras, foto, limita, peca, valor } from './util';
import { abreFicha } from './ficha';

type Cena = { id: string; palavra: string; tam: string; m: string; f: string; p: string; w?: string; t: string; q: string; cor?: string; img: string[]; h: string; extra: string };
const CENAS: Cena[] = [
  { id: 'curve', palavra: 'Curve', tam: '27vw', m: '37vw', f: '#4d1230', p: '#8d2f59', t: '#fff', q: 'curve', img: ['curve'], h: 'Sutiã Curve Sem Costura', extra: '' },
  { id: 'samba', palavra: 'Algodão', tam: '23vw', m: '25vw', f: '#b3ccf2', p: '#7ea6e2', t: '#101a33', q: 'samba', img: ['samba'], h: 'Samba-Canção Tecido Plano', extra: '' },
  { id: 'pijama-f', palavra: 'Modal', tam: '28vw', m: '35vw', f: '#1b2747', p: '#f1d987', w: '#3a4d82', t: '#fff', q: 'pijama', img: ['pijama-f', 'pijama-m'], h: 'Pijama Curto Modal, dela e dele', extra: 'pijama-m' },
  { id: 'moema', palavra: 'Moema', tam: '26vw', m: '30vw', f: '#f6c12c', p: '#e39a12', t: '#101116', q: 'moema', img: ['moema'], h: 'Tênis Slim Moema Feminino', extra: '' },
  { id: 'meia', palavra: '1921', tam: '34vw', m: '45vw', f: '#c92a15', p: '#f0563c', t: '#fff', q: 'meia', cor: '0799', img: ['meia'], h: 'Meia Cano Longo Algodão Masculina', extra: '' },
];

export function montaPalco() {
  const caixa = $('#cenas');
  caixa.innerHTML = CENAS.map((c, i) => {
    const p = peca(c.id), cor = p.cores.find((x) => x.codigo === c.cor) ?? p.cores[0];
    return `<article class="cena" style="--f:${c.f};--p:${c.p};--w:${c.w ?? c.p};--t:${c.t};--tam:${c.tam};--tam-m:${c.m};z-index:${i + 1}">
      <div class="palavra" aria-hidden="true">${c.palavra}</div>
      <div class="quadro q-${c.q}">${c.img.map((n) => `<img src="${foto('r-' + n)}" alt="${c.h}" />`).join('')}</div>
      <div class="lado-e"><h2>${c.h}</h2><p class="res">${p.resumo}</p>${valor(cor.preco)}
        <p class="acoes"><button type="button" class="bt ${c.t === '#fff' ? 'claro' : 'escuro'}" data-ficha="${c.id}" data-cor="${c.cor ?? ''}">${c.extra ? 'Ver o dela' : 'Ver peça'}</button>${c.extra ? `<button type="button" class="bt linha so-largo" data-ficha="${c.extra}">Ver o dele</button>` : ''}</p></div>
      <ul class="motivos lado-d">${p.porques.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>
      ${p.ia ? '<small class="ia">Imagem cocriada com inteligência artificial pela Lupo</small>' : ''}
    </article>`;
  }).join('') + `<div class="passos" role="group" aria-label="Ir para o destaque">${CENAS.map((c) => `<button type="button" aria-label="${c.h}"><i></i></button>`).join('')}</div>`;

  $$('[data-ficha]', caixa).forEach((b) => b.addEventListener('click', () => abreFicha(b.dataset.ficha!, b.dataset.cor)));
  if (calmo) return;

  const cenas = $$('.cena', caixa), n = cenas.length, sec = $('#destaques');
  sec.style.height = `calc(var(--alt) * ${1 + (n - 1) * 1.15})`;
  const partes = cenas.map((c) => ({ fig: $('.quadro', c), pal: $('.palavra', c), imgs: $$('img', c), mot: $$('.motivos li', c), esq: $$('.lado-e > *', c) }));
  const passos = $$('.passos button', caixa);
  let atual = -1;

  const entra = (i: number) => {
    if (i === atual) return; atual = i;
    passos.forEach((b, k) => b.classList.toggle('on', k === i));
    caixa.style.setProperty('--guia', CENAS[i].t);
    const { mot, esq } = partes[i];
    gsap.fromTo(esq, { y: 34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .7, stagger: .06, ease: 'power3.out', overwrite: true });
    gsap.fromTo(mot, { '--fio': 0 }, { '--fio': 1, duration: .9, stagger: .12, ease: 'power3.inOut', overwrite: 'auto' });
    mot.forEach((li, k) => gsap.fromTo(li.children, { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, delay: .15 + k * .12, stagger: .05, ease: 'power3.out', overwrite: true }));
  };

  // Cada cena fica parada um trecho e só depois a próxima é tecida por cima.
  const pinta = (prog: number) => {
    const t = prog * (n - 1);
    let dono = 0;
    cenas.forEach((c, i) => {
      const q = i ? limita((t - (i - 1) - .38) / .5) : 1;
      if (i) carreiras(c, q);
      if (q > .55) dono = i;
      const sai = i < n - 1 ? limita((t - i - .38) / .5) : 0;
      if (sai >= 1) { c.style.visibility = 'hidden'; return; }
      const vida = limita((t - i + .62) / 1.24);
      const { fig, pal, imgs } = partes[i];
      pal.style.transform = `translate3d(${(5 - vida * 10).toFixed(2)}vw,0,0)`;
      fig.style.transform = `translate3d(0,${((1 - q) * 16 + sai * -5).toFixed(2)}%,0)`;
      if (CENAS[i].q === 'moema') imgs[0].style.transform = `rotate(${(-14 + vida * 20).toFixed(2)}deg)`;
      if (CENAS[i].q === 'meia') imgs[0].style.transform = `rotate(${(9 - vida * 12).toFixed(2)}deg)`;
      if (CENAS[i].q === 'pijama') imgs.forEach((im, k) => { im.style.transform = `translate3d(${((k ? 1 : -1) * (1 - q) * 40).toFixed(1)}%,0,0)`; });
    });
    entra(dono);
  };
  const st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => pinta(s.progress), onRefresh: (s) => pinta(s.progress) });
  passos.forEach((b, i) => b.addEventListener('click', () => {
    const y = st.start + (st.end - st.start) * ((i + (i ? .05 : 0)) / (n - 1));
    window.dispatchEvent(new CustomEvent('vai', { detail: Math.min(y, st.end) }));
  }));
  pinta(0);
}
