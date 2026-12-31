// Ficha do produto: a foto do cartão "voa" para dentro dela (View Transitions, quando o navegador tem).
import { $, $$, calmo, foto, peca, valor } from './util';
import { poeNaSacola } from './sacola';

const dlg = $<HTMLDialogElement>('#ficha');
let volta: HTMLElement | null = null;

const transita = (fn: () => void) => {
  const d = document as Document & { startViewTransition?: (f: () => void) => { finished: Promise<void> } };
  if (calmo || !d.startViewTransition) { fn(); return Promise.resolve(); }
  return d.startViewTransition(fn).finished.catch(() => {});
};

export function abreFicha(id: string, codigo?: string, origem?: HTMLElement | null) {
  const p = peca(id);
  let c = p.cores.find((x) => x.codigo === codigo) ?? p.cores[0], tam = -1, lado = 0;

  const pinta = () => {
    dlg.innerHTML = `<button type="button" class="fecha" aria-label="Fechar">Fechar</button>
      <div class="fotos"><img src="${foto(c.fotos[lado] ?? c.fotos[0])}" alt="${p.nome}, cor ${c.nome}" />${c.fotos.length > 1 ? '<button type="button" class="bt claro mini vira">Outro ângulo</button>' : ''}</div>
      <div class="txt"><h2 id="ficha-nome">${p.nome}</h2><p class="res">${p.resumo}</p>${valor(c.preco)}
        <h3>Cor <span>${c.nome}</span></h3>
        <div class="bolas">${p.cores.map((x) => `<button type="button" aria-label="${x.nome}" aria-pressed="${x === c}" data-c="${x.codigo}"><i style="--c:${x.hex}"></i></button>`).join('')}</div>
        <h3>Tamanho <span>${c.tamanhos.some((t) => t.n) ? 'com a numeração embaixo' : ''}</span></h3>
        <div class="tams">${c.tamanhos.map((t, i) => `<button type="button" data-t="${i}" aria-pressed="${i === tam}" ${t.ok ? '' : 'disabled aria-label="' + t.t + ' esgotado"'}>${t.t}${t.n ? `<small>${t.n}</small>` : ''}</button>`).join('')}</div>
        <ul class="motivos">${p.porques.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>
        ${p.ia ? '<p class="ia">Imagem cocriada com inteligência artificial pela Lupo.</p>' : ''}
        <p class="acoes"><button type="button" class="bt escuro" id="por" ${c.tamanhos.some((t) => t.ok) ? '' : 'disabled'}>${c.tamanhos.some((t) => t.ok) ? 'Pôr na sacola' : 'Esgotado hoje'}</button><a class="bt linha-e" href="${c.url}" target="_blank" rel="noopener">Loja oficial</a></p></div>`;
    $('.fecha', dlg).onclick = fecha;
    $('.vira', dlg)?.addEventListener('click', () => {
      lado = 1 - lado;
      const im = $<HTMLImageElement>('.fotos img', dlg), novo = im.cloneNode() as HTMLImageElement;
      novo.src = foto(c.fotos[lado]); im.after(novo);
      if (calmo) { im.remove(); return; }
      novo.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => im.remove();
    });
    $$('[data-c]', dlg).forEach((b) => b.addEventListener('click', () => { c = p.cores.find((x) => x.codigo === b.dataset.c)!; tam = -1; lado = 0; transita(pinta); }));
    $$('[data-t]', dlg).forEach((b) => b.addEventListener('click', () => {
      tam = +b.dataset.t!; $$('[data-t]', dlg).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      $('#por', dlg).textContent = 'Pôr na sacola';
    }));
    $('#por', dlg).addEventListener('click', () => {
      if (tam < 0) { $('#por', dlg).textContent = 'Escolha o tamanho'; $('.tams', dlg).scrollIntoView({ block: 'center', behavior: calmo ? 'auto' : 'smooth' }); return; }
      poeNaSacola({ v: c.tamanhos[tam].v, id: p.id, cor: c.codigo, tam: c.tamanhos[tam].t });
      fecha();
    });
  };

  volta = origem ?? null;
  const im = volta?.querySelector<HTMLElement>('img');
  if (im) im.style.setProperty('view-transition-name', 'foto');
  transita(() => {
    im?.style.removeProperty('view-transition-name');
    pinta(); dlg.showModal(); document.documentElement.style.overflow = 'hidden'; dispatchEvent(new CustomEvent('trava', { detail: true }));
    $('.fotos img', dlg).style.setProperty('view-transition-name', 'foto');
  }).then(() => $('.fotos img', dlg)?.style.removeProperty('view-transition-name'));
}

function fecha() {
  if (!dlg.open) return;
  const im = volta?.querySelector<HTMLElement>('img');
  $('.fotos img', dlg)?.style.setProperty('view-transition-name', 'foto');
  transita(() => { dlg.close(); im?.style.setProperty('view-transition-name', 'foto'); }).then(() => im?.style.removeProperty('view-transition-name'));
}
dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; dispatchEvent(new CustomEvent('trava', { detail: false })); });
dlg.addEventListener('cancel', (e) => { e.preventDefault(); fecha(); });
dlg.addEventListener('click', (e) => { if (e.target === dlg) fecha(); });
