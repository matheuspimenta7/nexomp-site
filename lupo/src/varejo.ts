// Varejo: 922 pontos = 922 lojas. Eles se organizam em bandeiras e depois formam o "L".
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, calmo, foto, limita } from './util';
import { LOGO_SVG, L_DENTRO, L_FORA } from './logo';

const REDES = [
  { n: 'Lupo', q: 759, c: '#ffffff' }, { n: 'Lupo Sport', q: 51, c: '#ffd23e' },
  { n: 'Scala', q: 45, c: '#ffa9c4' }, { n: 'Trifil', q: 67, c: '#101116' },
];
const N = 922;

export function montaPontos() {
  const cv = $<HTMLCanvasElement>('#pontos'), x = cv.getContext('2d')!, rot = $('#rotulos'), falas = $$('.fala');
  rot.innerHTML = REDES.map((r) => `<span><b>${r.q}</b>${r.n}</span>`).join('');
  const spans = $$('span', rot);
  const dono: number[] = []; REDES.forEach((r, i) => { for (let k = 0; k < r.q; k++) dono.push(i); });
  const azar = Array.from({ length: N }, (_, i) => { const s = Math.sin(i * 127.1) * 43758.5453; const t = Math.sin(i * 311.7) * 24634.6345; return [s - Math.floor(s), t - Math.floor(t)]; });
  let w = 0, h = 0, raio = 3, raioB = 3, raioC = 3, A: number[][] = [], B: number[][] = [], C: number[][] = [], prog = 0;

  const mede = () => {
    const d = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight; if (!w) return;
    cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
    const topo = calmo ? 20 : 84, baixo = calmo ? h - 16 : h - $('.falas').offsetHeight - Math.max(48, h * .09), alt = baixo - topo, larg = w * .9;
    const passo = Math.sqrt(larg * alt / N), cols = Math.ceil(larg / passo);
    raio = Math.max(2, passo * .27);
    A = azar.map((_, i) => [w * .05 + ((i % cols) + .5) * (larg / cols), topo + (Math.floor(i / cols) + .5) * passo]);
    // Bandeiras: círculos cheios, com área proporcional ao número de lojas.
    const deitado = w > h * .95;
    const R = REDES.map((r) => Math.sqrt(r.q));
    const esc = deitado ? Math.min(alt * .86 / 2 / R[0], larg / (2 * (R[0] + R[1] + R[2] + R[3]) + 14)) : Math.min(larg * .78 / 2 / R[0], Math.min(alt * .46, (alt - 150) * .7) / 2 / R[0]);
    const cs: number[][] = [];
    if (deitado) { let cx = w / 2 - (R.reduce((a, b) => a + b, 0) * 2 * esc + esc * 14) / 2; R.forEach((r) => { cx += r * esc; cs.push([cx, topo + alt * .47]); cx += r * esc + esc * 4.6; }); }
    else { cs.push([w / 2, topo + R[0] * esc + 4]); const y = topo + R[0] * esc * 2 + 76 + R[3] * esc; [1, 2, 3].forEach((i) => cs.push([w * (.2 + (i - 1) * .3), y])); }
    const conta = [0, 0, 0, 0];
    B = dono.map((g) => { const k = conta[g]++, a = k * 2.39996, rr = Math.sqrt((k + .5) / REDES[g].q) * R[g] * esc; return [cs[g][0] + Math.cos(a) * rr, cs[g][1] + Math.sin(a) * rr]; });
    spans.forEach((s, i) => { const y = cs[i][1] + R[i] * esc + 10; s.style.transform = `translate(-50%,0) translate(${cs[i][0]}px,${y}px)`; });
    // O "L" da marca: espalha os 922 pontos dentro dos dois fios.
    const lado = Math.min(alt * .98, w * .8), F = 4, o = document.createElement('canvas'); o.width = 424 * 2 / F; o.height = 512 * 2 / F;
    const y = o.getContext('2d')!; y.scale(2 / F, 2 / F); y.fill(new Path2D(L_DENTRO)); y.fill(new Path2D(L_FORA));
    const px = y.getImageData(0, 0, o.width, o.height).data, dentro = (a: number, b: number) => a >= 0 && b >= 0 && a < o.width && b < o.height && px[((b | 0) * o.width + (a | 0)) * 4 + 3] > 110;
    // Procura o espaçamento em que uma trama regular preenche a letra com exatamente uma loja por ponto.
    const trama = (s: number) => { const l: number[][] = []; let j = 0; for (let b = s / 2; b < o.height; b += s * .866, j++) for (let a = s / 2 + (j % 2) * s / 2; a < o.width; a += s) if (dentro(a, b)) l.push([a, b]); return l; };
    let s0 = 1, s1 = 30; for (let k = 0; k < 24; k++) { const m = (s0 + s1) / 2; trama(m).length >= N ? s0 = m : s1 = m; }
    const pts = trama(s0), e = lado / o.height, ox = w / 2 - o.width * e / 2, oy = topo + (alt - lado) / 2;
    C = Array.from({ length: N }, (_, i) => { const [a, b] = pts[Math.floor(i * pts.length / N)]; return [ox + a * e, oy + b * e]; });
    raioB = esc * .66; raioC = s0 * e * .4;
    pinta();
  };
  const suave = (t: number) => t * t * (3 - 2 * t);
  const pinta = () => {
    if (!w) return;
    const e0 = limita(prog / .16), e1 = limita((prog - .3) / .22), e2 = limita((prog - .66) / .22);
    x.clearRect(0, 0, w, h);
    for (let g = 0; g < 4; g++) {
      for (let i = 0; i < N; i++) {
        if (dono[i] !== g) continue;
        const atr = azar[i][0] * .4;
        const k0 = suave(limita((e0 * 1.4 - atr))), k1 = suave(limita(e1 * 1.4 - atr)), k2 = suave(limita(e2 * 1.4 - azar[i][1] * .4));
        let px = A[i][0], py = A[i][1] + (1 - k0) * (h * (.5 + azar[i][1]));
        px += (B[i][0] - px) * k1; py += (B[i][1] - py) * k1; px += (C[i][0] - px) * k2; py += (C[i][1] - py) * k2;
        x.fillStyle = k1 > .5 && k2 < .85 ? REDES[g].c : '#fff';
        x.beginPath(); const ra = raio + (raioB - raio) * k1; x.arc(px, py, ra + (raioC - ra) * k2, 0, 6.283); x.fill();
      }
    }
    const lab = limita((e1 - .75) * 4) * (1 - limita(e2 * 5));
    spans.forEach((s) => { s.style.opacity = String(lab); });
    if (calmo) return;
    const q = prog < .34 ? 0 : prog < .7 ? 1 : 2;
    if (q !== fala) { fala = q; falas.forEach((f, i) => { f.style.pointerEvents = i === q ? '' : 'none'; gsap.to(f, { autoAlpha: i === q ? 1 : 0, y: i === q ? 0 : i < q ? -36 : 36, duration: .5, ease: 'power3.out', overwrite: true }); }); }
  };
  let fala = -1;
  if (calmo) prog = .6;
  new ResizeObserver(mede).observe(cv); mede();
  if (!calmo) ScrollTrigger.create({ trigger: '#varejo', start: 'top 60%', end: 'bottom bottom', onUpdate: (s) => { prog = s.progress; pinta(); } });
}

export function montaBalcao() {
  const g = $('#cem');
  g.innerHTML = 'm'.repeat(58).concat('f'.repeat(31), 'd'.repeat(7), 'o'.repeat(4)).split('').map((k) => `<i class="${k}"></i>`).join('');
  if (calmo) return;
  gsap.from($$('i', g), { scale: 0, duration: .5, ease: 'back.out(2)', stagger: { each: .009 }, scrollTrigger: { trigger: g, start: 'top 78%', once: true } });
  $$('[data-n]').forEach((el) => {
    const alvo = +el.dataset.n!, s = el.dataset.s ?? '', o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: alvo, duration: 1.3, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v) + s; } }) });
  });
}

const MODELOS = [
  { n: 'G1', area: 45, a: '45 m²', i: 'R$ 500 mil', c: '#0a6ea6', t: 'marca', d: 'Elegância e praticidade, com organização pensada para a tendência de mercado.' },
  { n: 'G3', area: 60, a: '60 m²', i: 'R$ 400 mil', c: '#101116', t: 'marca', d: 'Formato enxuto, para quem quer entrar na rede com um investimento menor.' },
  { n: 'Quiosque', area: 9, a: '7 ou 9 m²', i: 'R$ 130 mil', c: '#c92a15', t: 'marca', d: 'Duas versões, ideais para shoppings e locais de alto fluxo.' },
  { n: 'Lupo Sport', area: 60, a: '60 m²', i: 'R$ 500 mil', c: '#0f5a45', t: 'Sport', d: 'Loja voltada ao universo esportivo da marca.' },
  { n: 'Scala', area: 40, a: '40 m²', i: 'R$ 500 mil', c: '#8d2f59', t: 'Scala', d: 'Produtos com tecnologia moderna e visual merchandising diferenciado.' },
];
export function montaVitrine() {
  const loja = $('#loja'), info = $('#modelo-info'), let_ = $('#letreiro'), cx = $('#modelos');
  cx.innerHTML = MODELOS.map((m) => `<button type="button" aria-pressed="false">${m.n}</button>`).join('');
  const bts = $$('button', cx);
  const poe = (i: number, anima = true) => {
    const m = MODELOS[i]; bts.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    loja.style.setProperty('--cor', m.c);
    let_.innerHTML = m.t === 'Scala' ? '<span>Scala</span>' : `<span>${LOGO_SVG}${m.t === 'Sport' ? 'Sport' : ''}</span>`;
    info.innerHTML = `<div>Área mínima<strong>${m.a}</strong></div><div>Investimento desde<strong>${m.i}</strong></div><p>${m.d}</p>`;
    // Largura da fachada proporcional ao lado de uma planta quadrada com aquela área.
    const larg = `${Math.sqrt(m.area / 60) * 82}%`;
    if (!anima || calmo) { loja.style.width = larg; return; }
    gsap.to(loja, { width: larg, duration: .95, ease: 'elastic.out(1,.72)', overwrite: true });
    gsap.fromTo(let_.children, { yPercent: 120 }, { yPercent: 0, duration: .6, ease: 'power3.out' });
    gsap.fromTo($$('.vidro img'), { yPercent: 40 }, { yPercent: 0, duration: .7, stagger: .06, ease: 'power3.out', overwrite: true });
    gsap.fromTo(info.children, { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .5, stagger: .06 });
  };
  bts.forEach((b, i) => b.addEventListener('click', () => poe(i)));
  poe(0, false); void foto;
}
