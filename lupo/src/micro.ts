// Lente de aumento: mostra a trama de cada tecnologia e diz por que ela importa.
import { gsap } from 'gsap';
import { Malha, TRAMAS, type Trama } from './malha';
import { $, $$, calmo, peca } from './util';
import { abreFicha } from './ficha';

const T: { t: Trama; nome: string; cor: string; ponto: number; oque: string; porque: string; p: [string, string][] }[] = [
  { t: 'seamless', nome: 'Seamless', cor: '#27358f', ponto: 46, oque: 'A máquina tece a peça em forma de tubo, já no formato do corpo. Não existe lateral para costurar.', porque: 'Por que importa: sem costura não há relevo para marcar a roupa nem atrito para incomodar a pele.', p: [['bambu', 'Sutiã Touch Bambu'], ['redutora', 'Calcinha Redutora Slim']] },
  { t: 'canelado', nome: 'Ribana', cor: '#c81d0e', ponto: 40, oque: 'Colunas de pontos que avançam e recuam formam o canelado.', porque: 'Por que importa: as colunas abrem e fecham como uma sanfona. A peça estica com você e volta para o lugar.', p: [['ribana', 'Blusa Regata Ribana'], ['power', 'Top Power Básico']] },
  { t: 'fusao', nome: 'Tecnofusão', cor: '#3a3947', ponto: 38, oque: 'As partes da peça são soldadas umas às outras. Nenhuma linha, nenhuma agulha.', porque: 'Por que importa: no lugar da costura fica uma emenda plana, que acompanha o corpo sem raspar.', p: [['boxer', 'Boxer Tecnofusão Micromodal']] },
  { t: 'brilho', nome: 'Fio brilhante', cor: '#8a2450', ponto: 30, oque: 'O fio trilobal reflete a luz de lado e desenha a estampa direto na trama, em jacquard.', porque: 'Por que importa: o acetinado faz parte do fio. Não é estampa aplicada por cima do tecido.', p: [['curve', 'Sutiã Curve Sem Costura']] },
  { t: 'algodao', nome: 'Algodão', cor: '#e0a21a', ponto: 44, oque: 'Fibra natural, de superfície levemente felpuda, que absorve a umidade.', porque: 'Por que importa: toque macio e pele respirando, do primeiro pijama à meia do trabalho.', p: [['samba', 'Samba-Canção Tecido Plano'], ['meia', 'Meia Cano Longo Algodão']] },
];

export function montaMicro() {
  const cv = $<HTMLCanvasElement>('#malha-micro');
  const m = new Malha(cv, { ponto: T[0].ponto, cor: T[0].cor, quieto: calmo });
  const abas = $('#abas'), aba = $('#aba'), bc = $('#costura');
  abas.innerHTML = T.map((x, i) => `<button type="button" role="tab" id="tab-${x.t}" aria-controls="aba" aria-selected="false" data-i="${i}">${x.nome}</button>`).join('');
  const bts = $$('button', abas);
  let costura = false, i0 = -1;

  const poe = (i: number) => {
    if (i === i0) return; i0 = i;
    const x = T[i];
    bts.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    aba.setAttribute('aria-labelledby', `tab-${x.t}`);
    aba.innerHTML = `<h3>${x.nome}</h3><p>${x.oque}</p><p class="pq">${x.porque}</p><p class="acoes">${x.p.map(([id, n]) => `<button type="button" class="bt linha mini" data-p="${id}">${n}</button>`).join('')}</p>`;
    $$('[data-p]', aba).forEach((b) => b.addEventListener('click', () => { peca(b.dataset.p!); abreFicha(b.dataset.p!); }));
    bc.style.display = x.t === 'seamless' ? '' : 'none';
    if (costura) alterna();
    m.novelo(x.cor);
    gsap.to(m.e, { ...TRAMAS[x.t], troca: 1, ponto: x.ponto, duration: calmo ? 0 : 1.5, ease: 'power2.inOut', overwrite: true, onUpdate: () => { if (calmo) m.pinta(); }, onComplete: () => m.pinta() });
    if (!calmo) gsap.fromTo(aba.children, { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: .6, stagger: .07, ease: 'power3.out' });
  };
  const alterna = () => {
    costura = !costura;
    bc.setAttribute('aria-pressed', String(costura)); bc.textContent = costura ? 'Tirar a costura' : 'Comparar com costura comum';
    gsap.to(m.e, { costura: costura ? 1 : 0, duration: calmo ? 0 : .8, ease: 'power2.inOut', onUpdate: () => m.pinta() });
  };
  bc.addEventListener('click', alterna);
  bts.forEach((b, i) => {
    b.addEventListener('click', () => poe(i));
    b.addEventListener('keydown', (e) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const k = (i + d + T.length) % T.length; poe(k); bts[k].focus(); }
    });
  });
  poe(0);
}
