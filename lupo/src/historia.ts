// História: o relógio da antiga fábrica conta os anos. A rolagem é a corda.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, calmo, limita } from './util';
import { L_DENTRO, L_FORA } from './logo';

const M: [number, string, string][] = [
  [1888, 'Um menino desembarca em Santos', 'Henrique Lupo chega da Itália com a família, aos 11 anos.'],
  [1902, 'Primeiro, o tempo', 'Henrique abre uma relojoaria no centro de Araraquara, no interior de São Paulo.'],
  [1921, 'Duas máquinas na sala de casa', 'Nasce a fábrica Meias Araraquara. As peças eram tingidas numa banheira.'],
  [1937, 'A família vira marca', 'A empresa passa a se chamar Meias Lupo.'],
  [1955, 'A fábrica do relógio', 'O novo prédio, em L, tem um relógio de quatro faces. A cidade inteira acerta a hora por ele.'],
  [1960, 'Meias também para elas', 'Chegam as primeiras máquinas de meias femininas.'],
  [1987, 'Lupo S.A.', 'A empresa ganha o nome que usa até hoje.'],
  [1993, 'Liliana Aufiero assume', 'A engenheira da família troca o maquinário, abre lojas próprias e diversifica os produtos.'],
  [2016, 'A família cresce', 'O grupo Trifil passa a fazer parte da Lupo.'],
  [2025, 'Novos passos', 'Sai o Origem, primeiro tênis da marca, e abre a primeira fábrica fora do Brasil, no Paraguai.'],
  [2026, '105 anos', 'Mais de um século depois, a missão continua a mesma: dar o seu melhor.'],
];

function predio() {
  const jan = (x0: number, y0: number, cols: number, lin: number, dx: number, dy: number) => {
    let s = ''; for (let j = 0; j < lin; j++) for (let i = 0; i < cols; i++) s += `<rect class="jan" x="${x0 + i * dx}" y="${y0 + j * dy}" width="${dx * .56}" height="${dy * .58}" rx="2"/>`; return s;
  };
  const marc = Array.from({ length: 60 }, (_, i) => `<rect x="-${i % 5 ? 1 : 3}" y="-${i % 5 ? 104 : 106}" width="${i % 5 ? 2 : 6}" height="${i % 5 ? 7 : 17}" transform="rotate(${i * 6})" fill="#15182a"/>`).join('');
  // Torre com relógio à direita, ala longa saindo para a esquerda: o "L" do prédio de 1955.
  return `<svg viewBox="${innerWidth > 900 ? '0 0 1000 900' : '130 90 870 810'}" preserveAspectRatio="xMaxYMax meet">
    <circle id="astro" cx="250" cy="760" r="54" fill="#ffe3a1"/>
    <path d="M-2400 700C-1700 610-1200 690-700 600S100 640 500 590 900 620 1400 600V900H-2400Z" fill="#1a2148" opacity=".42"/>
    <g>
      <rect x="-2400" y="600" width="3000" height="300" fill="#d9cdbf"/><rect x="-2400" y="600" width="3000" height="14" fill="#f3ebe0"/><rect x="-2400" y="614" width="3000" height="10" fill="#a99a8c"/>
      ${jan(-1150, 648, 37, 4, 47, 62)}
      <rect x="860" y="600" width="900" height="300" fill="#b8a999"/><rect x="860" y="600" width="900" height="14" fill="#d9cdbf"/>${jan(920, 648, 6, 4, 47, 62)}
      <path d="M560 250H900V900H560Z" fill="#eee4d7"/><path d="M820 250H900V900H820Z" fill="#c5b6a6"/>
      <path d="M540 232H920V258H540Z" fill="#fbf5ec"/><path d="M540 258H920V268H540Z" fill="#a99a8c"/><path d="M620 196H840V232H620Z" fill="#d9cdbf"/><path d="M790 196H840V232H790Z" fill="#a99a8c"/>
      <g transform="translate(705 128) scale(.13)" fill="#0a6ea6"><path d="${L_FORA}"/><path d="${L_DENTRO}"/></g>
      ${jan(606, 560, 4, 5, 49, 66)}
      <g transform="translate(694 404)"><circle r="132" fill="#a99a8c"/><circle r="124" cy="-3" fill="#23294a"/><circle r="114" fill="#fffdf6" id="face"/>${marc}
        <rect id="pt-h" x="-5" y="-62" width="10" height="76" rx="5" fill="#15182a"/><rect id="pt-m" x="-3.500" y="-94" width="7" height="112" rx="3.500" fill="#0a6ea6"/><circle r="9" fill="#15182a"/></g>
    </g></svg>`;
}

export function montaHistoria() {
  const sec = $('#historia');
  $('#predio').innerHTML = predio();
  $('#marcos').innerHTML = M.map(([a, t, d]) => `<li><time>${a}</time><b>${t}</b>${d}</li>`).join('');
  const jans = $$<SVGRectElement>('.jan'); jans.forEach((j) => j.setAttribute('fill', '#3b4468'));
  if (calmo) return;

  const n = M.length, lis = $$('#marcos li'), ceus = $$('.ceu i'), astro = $<SVGCircleElement>('#astro');
  sec.style.height = `calc(var(--alt) * ${1 + n * .42})`;
  $('#ano').innerHTML = [0, 1, 2, 3].map(() => `<span>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<b>${d}</b>`).join('')}</span>`).join('');
  const cols = $$('#ano span'), ano = { v: M[0][0] };
  const roda = () => { const s = String(Math.round(ano.v)); cols.forEach((c, i) => { gsap.to(c, { yPercent: -10 * +s[i], duration: .3, ease: 'power3.out', overwrite: true }); }); };
  const ordem = jans.map((_, i) => (i * 37) % jans.length);
  let k0 = -1;
  gsap.set(lis, { autoAlpha: 0 });

  const pinta = (p: number) => {
    const t = p * (n - 1), k = Math.round(t);
    $('#pt-m').setAttribute('transform', `rotate(${(t * 360).toFixed(1)})`); $('#pt-h').setAttribute('transform', `rotate(${(t * 30 + 300).toFixed(1)})`);
    // Um dia inteiro passa enquanto 138 anos passam.
    ceus[0].style.opacity = String(limita(p * 5) ); ceus[1].style.opacity = String(limita((p - .45) * 4)); ceus[2].style.opacity = String(limita((p - .7) * 5));
    const a = Math.PI * (1.02 - p * 1.35); astro.setAttribute('cx', String(560 + Math.cos(a) * 330)); astro.setAttribute('cy', String(560 - Math.sin(a) * 440));
    const acesas = limita((p - .5) * 2.1) * jans.length;
    jans.forEach((j, i) => j.setAttribute('fill', ordem[i] < acesas ? '#ffd772' : '#3b4468'));
    if (k !== k0) {
      const ida = k > k0; k0 = k;
      lis.forEach((l, i) => gsap.to(l, i === k ? { autoAlpha: 1, y: 0, duration: .5, ease: 'power3.out', overwrite: true } : { autoAlpha: 0, y: (i < k ? -1 : 1) * 22, duration: .25, overwrite: true }));
      gsap.to(ano, { v: M[k][0], duration: ida ? .4 : .3, ease: 'power2.out', overwrite: true, onUpdate: roda });
    }
  };
  ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: (s) => pinta(s.progress) });
  roda(); pinta(0);
}
