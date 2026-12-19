// Os 3 dados públicos mais fortes para quem investe: salário, mercado de capitais e investidores.
// Regra: só números de relatórios e pesquisas oficiais, sempre com fonte, data e link.

export type Fato = { n: string; t: string; fonte: string; data: string; url: string; onde: 'Brasil' | 'Mundo' };

const PWC = 'https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html';

export const FATOS: Fato[] = [
  { n: '62%', t: 'a mais de salário, em média, para vagas que pedem habilidades em IA. No ano anterior, eram 57%.',
    fonte: 'PwC · Global AI Jobs Barometer 2026', data: 'jun/2026', url: PWC, onde: 'Mundo' },
  { n: '92%', t: 'das instituições do mercado de capitais brasileiro já usam algum tipo de inteligência artificial.',
    fonte: 'Anbima · Retrato da IA no Mercado de Capitais', data: 'set/2026', url: 'https://www.anbima.com.br/pt_br/imprensa/pesquisa-inedita-da-anbima-aponta-que-92-das-instituicoes-do-mercado-de-capitais-ja-utilizam-inteligencia-artificial.htm', onde: 'Brasil' },
  { n: '9%', t: 'dos investidores brasileiros já usam assistentes de IA para se informar sobre investimentos, mais do que Facebook, e-mail, TikTok ou rádio.',
    fonte: 'Anbima · Raio X do Investidor Brasileiro, 9ª edição', data: 'abr/2026', url: 'https://www.anbima.com.br/pt_br/especial/raio-x-do-investidor-brasileiro.htm', onde: 'Brasil' },
];

// Dado de apoio sobre o Claude, usado no bloco "As IAs que ensinamos".
export const CLAUDE_BRASIL = {
  t: 'O Brasil é o 3º país que mais usa o Claude no mundo (3,7% do uso global), atrás só dos EUA e da Índia.',
  fonte: 'Anthropic Economic Index', data: 'set/2025',
  url: 'https://www.anthropic.com/research/anthropic-economic-index-september-2025-report',
};
