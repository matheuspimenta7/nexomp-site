import './style.css';
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { LOGO_SVG } from './logo';
import { Malha } from './malha';
import { $, $$, calmo, carreiras, foto, recado } from './util';
import { montaPalco } from './cenas';
import { montaCores } from './cores';
import { montaMicro } from './micro';
import { montaPecas } from './pecas';
import { montaBalcao, montaPontos, montaVitrine } from './varejo';
import { montaHistoria } from './historia';
import { montaSacola } from './sacola';
import { abreFicha } from './ficha';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
ScrollTrigger.config({ ignoreMobileResize: true });

$('.marca').innerHTML = LOGO_SVG; $('.rod-marca').innerHTML = LOGO_SVG;
$$<HTMLImageElement>('img[data-r]').forEach((i) => { i.src = foto('r-' + i.dataset.r); });

// Rolagem suave (só no mouse; no toque fica a nativa do aparelho).
let lenis: Lenis | null = null;
if (!calmo) {
  lenis = new Lenis({ lerp: .11, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
const vai = (y: number | HTMLElement) => lenis ? lenis.scrollTo(y, { duration: 1.3, force: true }) : typeof y === 'number' ? scrollTo(0, y) : y.scrollIntoView();
addEventListener('vai', (e) => vai((e as CustomEvent<number>).detail));
addEventListener('trava', (e) => { (e as CustomEvent<boolean>).detail ? lenis?.stop() : lenis?.start(); });
addEventListener('ficha', (e) => abreFicha((e as CustomEvent<string>).detail));

// Topo e menu
const topo = $('#topo'), menu = $('#menu'), bm = $('#abre-menu');
const estreito = matchMedia('(max-width: 900px)');
const alterna = (abre: boolean) => {
  topo.classList.toggle('aberto', abre); bm.setAttribute('aria-expanded', String(abre)); $('span', bm).textContent = abre ? 'Fechar' : 'Menu';
  abre ? lenis?.stop() : lenis?.start(); document.documentElement.style.overflow = abre ? 'hidden' : '';
  if (calmo) { menu.style.visibility = abre ? 'visible' : 'hidden'; return; }
  const o = { p: abre ? 0 : 1 };
  gsap.to(o, { p: abre ? 1 : 0, duration: .75, ease: 'power2.inOut', onUpdate: () => carreirasMenu(o.p) });
  if (abre) gsap.fromTo($$('a', menu), { xPercent: (i) => i % 2 ? 18 : -18, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: .7, delay: .2, stagger: .05, ease: 'power3.out' });
};
const carreirasMenu = (p: number) => { if (estreito.matches) carreiras(menu, p, 9); };
bm.addEventListener('click', () => alterna(!topo.classList.contains('aberto')));
estreito.addEventListener('change', () => { topo.classList.remove('aberto'); menu.removeAttribute('style'); document.documentElement.style.overflow = ''; lenis?.start(); });
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const alvo = document.querySelector<HTMLElement>(a.getAttribute('href')!); if (!alvo) return;
  e.preventDefault(); if (topo.classList.contains('aberto')) alterna(false); vai(alvo); alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true });
}));
let y0 = 0;
const rola = () => {
  const y = scrollY, ini = $('#inicio').offsetHeight - innerHeight * .4;
  topo.classList.toggle('cheio', y > ini);
  if (Math.abs(y - y0) > 6) { topo.classList.toggle('some', y > y0 && y > innerHeight * .5 && !topo.classList.contains('aberto')); y0 = y; }
};
addEventListener('scroll', rola, { passive: true }); rola();

$('#cupom').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText('BEMVINDO15'); recado('Cupom BEMVINDO15 copiado'); } catch { recado('Use o cupom BEMVINDO15'); }
});

// Início: a logo é tricotada na tela, a turma sobe, e a malha se aproxima com a rolagem.
/** Cola a malha acima da faixa de texto e centraliza a logo logo abaixo do menu. */
function assenta(sec: HTMLElement, pe: HTMLElement, m: Malha, topoPx: number, largura: number) {
  const mede = () => {
    sec.style.setProperty('--banda', `${pe.offsetHeight}px`);
    const h = $('.tear', sec).offsetHeight, w = innerWidth;
    m.e.logoL = Math.min(largura, h * .42 / (w * .256));
    m.e.logoY = .5 - (topoPx + m.e.logoL * w * .128) / h;
  };
  mede(); new ResizeObserver(mede).observe(pe); addEventListener('resize', mede);
}

function inicio() {
  const sec = $('#inicio'), larga = innerWidth > 760;
  const m = new Malha($<HTMLCanvasElement>('#malha-inicio'), { ponto: larga ? Math.max(6, innerWidth / 200) : 4.6, cor: '#27358f', logoL: .8, tece: calmo ? 1 : 0, quieto: calmo });
  assenta(sec, $('.chamada'), m, larga ? 92 : 78, larga ? .72 : .88);
  if (calmo) { m.pinta(); return; }
  const turma = $$('.turma img');
  const tl = gsap.timeline();
  tl.to(m.e, { tece: 1, duration: 2.1, ease: 'power1.inOut' })
    .from(turma, { yPercent: 105, duration: 1.15, stagger: { each: .09, from: 'end' }, ease: 'power3.out' }, .75);
  document.fonts.ready.then(() => {
    const s = SplitText.create('.chamada h1', { type: 'lines', linesClass: 'ln', mask: 'lines', autoSplit: true, onSplit: (x) => gsap.from(x.lines, { yPercent: 110, duration: 1, stagger: .09, ease: 'power4.out', delay: .25 }) }); void s;
    gsap.from('.chamada div > *', { y: 26, autoAlpha: 0, duration: .8, stagger: .1, delay: .6, ease: 'power3.out' });
  });

  // De tempos em tempos troca o novelo.
  const nov = ['#7c1f43', '#0f5a45', '#c42614', '#27358f']; let i = 0;
  const troca = () => { if (scrollY < innerHeight) { m.novelo(nov[i++ % nov.length]); gsap.to(m.e, { troca: 1, duration: 2.2, ease: 'power1.inOut' }); } gsap.delayedCall(6, troca); };
  gsap.delayedCall(5.5, troca);

  gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: true } })
    .to(m.e, { zoom: larga ? 7 : 11, focoY: .62, ease: 'power2.in' }, 0)
    .to(turma, { y: (k) => [120, 60, 180, 90, 40][k], x: (k) => [-160, 180, -70, 90, 10][k], scale: 1.12, ease: 'power1.in' }, 0);
}

function fim() {
  const larga = innerWidth > 760;
  const m = new Malha($<HTMLCanvasElement>('#malha-fim'), { ponto: larga ? 7 : 4.6, cor: '#0a6ea6', logoL: .8, tece: calmo ? 1 : 0, quieto: calmo });
  assenta($('#fim'), $('.fim-in'), m, larga ? 90 : 84, .84);
  if (calmo) { m.pinta(); return; }
  gsap.to(m.e, { tece: 1, ease: 'none', scrollTrigger: { trigger: '#fim', start: 'top 95%', end: 'top 25%', scrub: .3 } });
}

function titulos() {
  if (calmo) return;
  document.fonts.ready.then(() => $$('.cores h2, .micro h2, .pecas h2, .balcao h2, .vitrine h2, .fim h2').forEach((h) => {
    SplitText.create(h, { type: 'lines', linesClass: 'ln', mask: 'lines', autoSplit: true, onSplit: (s) => gsap.from(s.lines, { yPercent: 108, duration: 1, stagger: .1, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } }) });
  }));
  gsap.from('.oferta', { y: 40, autoAlpha: 0, duration: .8, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.tira', start: 'top 88%', once: true } });
  gsap.from('.loja', { yPercent: 100, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.rua', start: 'top 80%', once: true } });
}

inicio(); montaPalco(); montaCores(); montaMicro(); montaPecas(); montaPontos(); montaBalcao(); montaVitrine(); montaHistoria(); fim(); titulos(); montaSacola();
addEventListener('load', () => ScrollTrigger.refresh());
