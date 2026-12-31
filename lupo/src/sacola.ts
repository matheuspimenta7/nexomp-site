// Sacola: guarda as escolhas neste aparelho e monta o link de compra da loja oficial.
// Nenhum dado pessoal ou de pagamento passa por aqui.
import { $, $$, DATA, foto, peca, reais, recado } from './util';

interface Item { v: number; id: string; cor: string; tam: string; q?: number }
const dlg = $<HTMLDialogElement>('#sacola'), CHAVE = 'lupo-conceito-sacola', FRETE = 19900;
let itens: Required<Item>[] = [], cupom = true;
try { itens = (JSON.parse(localStorage.getItem(CHAVE) || '[]') as Required<Item>[]).filter((i) => peca(i.id)?.cores.some((c) => c.codigo === i.cor)); } catch { itens = []; }

const cor = (i: Item) => peca(i.id).cores.find((c) => c.codigo === i.cor)!;
const conta = () => itens.reduce((s, i) => s + i.q, 0);
const grava = () => { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch { /* navegação privada */ } $('#conta').textContent = String(conta()); };

export function poeNaSacola(n: Item) {
  const ja = itens.find((i) => i.v === n.v);
  if (ja) ja.q++; else itens.push({ ...n, q: 1 });
  grava(); recado(`${peca(n.id).nome} na sacola`);
  $('#topo').classList.remove('some'); // o contador precisa estar à vista quando muda
  $('#conta').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(1)' }], { duration: 450, easing: 'ease-out' });
}

function pinta() {
  const total = itens.reduce((s, i) => s + cor(i).preco * i.q, 0), falta = FRETE - total;
  const link = `https://www.lupo.com.br/cart/${itens.map((i) => `${i.v}:${i.q}`).join(',')}${cupom ? '?discount=BEMVINDO15' : ''}`;
  dlg.innerHTML = `<button type="button" class="fecha" aria-label="Fechar">Fechar</button><h2 id="sac-t">Sua sacola</h2>` + (itens.length ? `
    <ul>${itens.map((i, k) => `<li><img src="${foto(cor(i).fotos[0])}" alt="" /><div><b>${peca(i.id).nome}</b><span>${cor(i).nome}, ${i.tam}</span><div class="qtd"><button type="button" data-m="${k}" aria-label="Tirar um">−</button><output>${i.q}</output><button type="button" data-a="${k}" aria-label="Pôr mais um">+</button></div></div><strong>${reais(cor(i).preco * i.q)}</strong></li>`).join('')}</ul>
    <div class="sac-pe"><span>${falta > 0 ? `Faltam ${reais(falta)} para o frete grátis` : 'Você ganhou frete grátis'}</span><div class="frete"><i style="transform:scaleX(${Math.min(1, total / FRETE)})"></i></div>
      <label><input type="checkbox" id="usa-cupom" ${cupom ? 'checked' : ''} /> Levar o cupom BEMVINDO15</label>
      <div class="sac-tot"><span>Total</span><span>${reais(total)}</span></div>
      <a class="bt escuro" href="${link}" target="_blank" rel="noopener">Finalizar em lupo.com.br</a>
      <small>A sacola abre pronta na loja oficial, onde você paga. Preços e estoque de ${DATA}; a loja confirma o valor, o cupom e o frete.</small></div>`
    : `<div class="vazia"><p>Ainda não tem nada aqui. Que tal levar a peça que começou tudo?</p><button type="button" class="bt escuro" id="ve-meia">Ver a meia de algodão</button></div>`);
  $('.fecha', dlg).onclick = () => dlg.close();
  $$('[data-a]', dlg).forEach((b) => b.addEventListener('click', () => { itens[+b.dataset.a!].q++; grava(); pinta(); }));
  $$('[data-m]', dlg).forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.m!; if (--itens[k].q < 1) itens.splice(k, 1); grava(); pinta(); }));
  $('#usa-cupom', dlg)?.addEventListener('change', (e) => { cupom = (e.target as HTMLInputElement).checked; pinta(); });
  $('#ve-meia', dlg)?.addEventListener('click', () => { dlg.close(); dispatchEvent(new CustomEvent('ficha', { detail: 'meia' })); });
}

export function montaSacola() {
  grava();
  $('#abre-sacola').addEventListener('click', () => {
    pinta(); dlg.showModal(); document.documentElement.style.overflow = 'hidden'; dispatchEvent(new CustomEvent('trava', { detail: true }));
    dlg.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
  dlg.addEventListener('close', () => { document.documentElement.style.overflow = ''; dispatchEvent(new CustomEvent('trava', { detail: false })); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}
