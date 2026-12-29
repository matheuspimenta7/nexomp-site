// Virada 2027: cada desejo tinge a seção inteira.
import { gsap } from 'gsap';
import { $, $$, calmo, foto, peca, valor } from './util';
import { abreFicha } from './ficha';

const D = [
  { d: 'Paz', cor: 'Branca', r: 'branca', p: 'ribana', c: '1110', hex: '#ffffff', f: '#ffffff', q: '#d5dcea', t: '#101116', pal: '#0a6ea6' },
  { d: 'Fartura', cor: 'Amarelo', r: 'amarelo', p: 'ribana', c: '3460', hex: '#f7c21a', f: '#f8c720', q: '#0f5a45', t: '#101116', pal: '#0f5a45' },
  { d: 'Amor', cor: 'Rosa Suave', r: 'rosa', p: 'duplo', c: '5140', hex: '#f0c4d0', f: '#f2cbd6', q: '#d9738f', t: '#2c0d18', pal: '#c23f64' },
  { d: 'Paixão', cor: 'Pomodoro', r: 'vermelho', p: 'ribana', c: '0730', hex: '#ee2010', f: '#c81d0e', q: '#ff8a74', t: '#fff', pal: '#ffb3a4', alt: 'basico' },
  { d: 'Esperança', cor: 'Verde', r: 'verde', p: 'ribana', c: '4831', hex: '#0f5a45', f: '#0c4636', q: '#f7c21a', t: '#fff', pal: '#f7c21a' },
  { d: 'Calma', cor: 'Royal', r: 'royal', p: 'ribana', c: '2815', hex: '#2a2f8c', f: '#1f2470', q: '#8f9bf2', t: '#fff', pal: '#a9b3ff' },
  { d: 'Coragem', cor: 'Roxo', r: 'roxo', p: 'ribana', c: '2980', hex: '#6b2a86', f: '#481a5c', q: '#d59af0', t: '#fff', pal: '#e0b0f5' },
];

export function montaCores() {
  const sec = $('#cores'), tinta = $('.tinta', sec), gente = $('#gente'), desejo = $('#desejo'), info = $('#cor-peca');
  $('#cartela').innerHTML = D.map((x, i) => `<button type="button" aria-pressed="false" data-i="${i}"><span>${x.d}</span><i style="--c:${x.hex}"></i></button>`).join('');
  const bts = $$('#cartela button');
  let agora = -1;

  const troca = (i: number, ev?: MouseEvent) => {
    if (i === agora) return;
    const x = D[i], antes = agora; agora = i;
    bts.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    const p = peca(x.p), c = p.cores.find((k) => k.codigo === x.c)!, tem = c.tamanhos.some((t) => t.ok);
    const alt = 'alt' in x && x.alt ? peca(x.alt) : null;
    info.innerHTML = `<h3>${p.nome} ${x.cor}</h3>${valor(c.preco)}${tem ? '' : `<p class="falta">Esgotada hoje na loja online. A mesma cor está disponível no ${alt!.nome}.</p>`}<button type="button" class="bt ${x.t === '#fff' ? 'claro' : 'escuro'}">${tem ? 'Ver peça' : 'Ver sutiã nesta cor'}</button>`;
    $('button', info).addEventListener('click', () => tem ? abreFicha(x.p, x.c) : abreFicha(alt!.id, x.c));

    const novo = new Image(); novo.src = foto('r-cor-' + x.r); novo.alt = `${p.nome} na cor ${x.cor}`;
    const velho = $('img', gente);
    const fixa = () => { sec.style.setProperty('--f', x.f); sec.style.setProperty('--t', x.t); };
    sec.style.setProperty('--p', x.q);
    // A palavra ocupa a largura disponível: quanto mais letras, menor o corpo.
    const l = x.d.length;
    sec.style.setProperty('--dt', `${Math.min(26, 86 / l)}vw`); sec.style.setProperty('--dm', `${Math.min(46, 172 / l)}vw`);
    desejo.style.color = x.pal; desejo.textContent = x.d;
    gente.append(novo);
    if (antes < 0 || calmo) { velho?.remove(); fixa(); return; }

    const r = sec.getBoundingClientRect(), b = $('i', bts[i]).getBoundingClientRect();
    const cx = (ev?.clientX || b.left + b.width / 2) - r.left, cy = (ev?.clientY || b.top + b.height / 2) - r.top;
    const raio = Math.hypot(Math.max(cx, r.width - cx), Math.max(cy, r.height - cy));
    tinta.style.background = x.f; sec.style.setProperty('--t', x.t);
    gsap.fromTo(tinta, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(${raio}px at ${cx}px ${cy}px)`, duration: .9, ease: 'power3.inOut', overwrite: true, onComplete: () => { fixa(); tinta.style.clipPath = 'circle(0 at 50% 50%)'; } });
    gsap.fromTo(novo, { xPercent: -50, x: 90, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .8, delay: .18, ease: 'power3.out' });
    $$('img', gente).filter((im) => im !== novo).forEach((im) => gsap.to(im, { xPercent: -50, x: -90, autoAlpha: 0, duration: .45, ease: 'power2.in', overwrite: true, onComplete: () => im.remove() }));
    gsap.fromTo(desejo, { yPercent: 46, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .8, delay: .15, ease: 'power4.out', overwrite: true });
    gsap.fromTo(info.children, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, delay: .3, stagger: .06, ease: 'power3.out' });
  };
  bts.forEach((b, i) => b.addEventListener('click', (ev) => troca(i, ev as MouseEvent)));
  troca(0);
}
