// Catálogo: um cartão por modelo (com todas as cores), filtro e ordem com reorganização animada.
import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, DATA, PECAS, calmo, foto, valor } from './util';
import { abreFicha } from './ficha';

export function montaPecas() {
  const grade = $('#grade'), grupos = ['Tudo', ...new Set(PECAS.map((p) => p.grupo))];
  grade.innerHTML = PECAS.map((p, i) => {
    const c = p.cores[0];
    return `<article class="peca" data-i="${i}" data-g="${p.grupo}" data-preco="${c.preco}" data-cor="${c.codigo}">
      <button type="button" class="foto" aria-label="Ver ${p.nome}"><img src="${foto(c.fotos[0])}" alt="" loading="lazy" decoding="async" />${c.fotos[1] ? `<img class="dois" src="${foto(c.fotos[1])}" alt="" loading="lazy" decoding="async" />` : ''}</button>
      <div class="bolas">${p.cores.map((x, k) => `<button type="button" aria-label="${p.nome} na cor ${x.nome}" aria-pressed="${!k}" data-c="${x.codigo}"><i style="--c:${x.hex}"></i></button>`).join('')}</div>
      <h3>${p.nome}</h3><p class="res">${p.resumo}</p>${valor(c.preco)}</article>`;
  }).join('');
  $('#chips').innerHTML = grupos.map((g, i) => `<button type="button" aria-pressed="${!i}">${g}</button>`).join('');
  $('#nota-catalogo').textContent = `Seleção de ${PECAS.length} modelos. Preços e estoque consultados em lupo.com.br em ${DATA}.`;

  const cards = $$('.peca', grade);
  cards.forEach((el) => {
    const p = PECAS[+el.dataset.i!], bt = $('.foto', el);
    bt.addEventListener('click', () => abreFicha(p.id, el.dataset.cor, bt));
    $$('[data-c]', el).forEach((b) => b.addEventListener('click', () => {
      const c = p.cores.find((x) => x.codigo === b.dataset.c)!; if (el.dataset.cor === c.codigo) return;
      el.dataset.cor = c.codigo;
      $$('[data-c]', el).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const [um, dois] = $$<HTMLImageElement>('img', bt), novo = um.cloneNode() as HTMLImageElement;
      novo.src = foto(c.fotos[0]); novo.loading = 'eager'; um.after(novo);
      if (dois) dois.src = foto(c.fotos[1] ?? c.fotos[0]);
      const pr = $('.valor', el); pr.outerHTML = valor(c.preco); el.dataset.preco = String(c.preco);
      if (calmo) { um.remove(); return; }
      novo.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => um.remove();
    }));
  });

  let grupo = 'Tudo';
  const arruma = () => {
    const est = Flip.getState(cards), como = $<HTMLSelectElement>('#ordem').value;
    const dir = como === 'menor' ? 1 : como === 'maior' ? -1 : 0;
    [...cards].sort((a, b) => dir ? dir * (+a.dataset.preco! - +b.dataset.preco!) : +a.dataset.i! - +b.dataset.i!).forEach((c) => grade.append(c));
    cards.forEach((c) => { c.style.display = grupo === 'Tudo' || c.dataset.g === grupo ? '' : 'none'; });
    if (calmo) { ScrollTrigger.refresh(); return; }
    Flip.from(est, { duration: .65, ease: 'power3.inOut', stagger: .012, absolute: true, scale: false,
      onEnter: (e) => gsap.fromTo(e, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .5, stagger: .03 }),
      onLeave: (e) => gsap.to(e, { autoAlpha: 0, duration: .25 }),
      onComplete: () => { gsap.set(cards, { clearProps: 'opacity,visibility,transform' }); ScrollTrigger.refresh(); } });
  };
  $$('#chips button').forEach((b) => b.addEventListener('click', () => {
    grupo = b.textContent!; $$('#chips button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); arruma();
  }));
  $('#ordem').addEventListener('change', arruma);

  if (!calmo) {
    ScrollTrigger.batch(cards, { start: 'top 92%', once: true, onEnter: (l) => (l as HTMLElement[]).forEach((c, i) =>
      $('.foto', c).animate([{ clipPath: 'inset(100% 0 0 0 round 18px)' }, { clipPath: 'inset(0 0 0 0 round 18px)' }], { duration: 850, delay: i * 80, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' })) });
  }
}
