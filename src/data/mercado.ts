// 10 dados públicos sobre como o mercado mudou para quem domina IA.
// Regra: só números de relatórios e pesquisas oficiais, sempre com fonte, data e link.

export type Fato = { n: string; t: string; fonte: string; data: string; url: string; onde: 'Brasil' | 'Mundo' };

const PWC = 'https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html';
const MSFT = 'https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part';
const WEF = 'https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/';

export const FATOS: Fato[] = [
  { n: '62%', t: 'a mais de salário, em média, para vagas que pedem habilidades em IA. No ano anterior, eram 57%.',
    fonte: 'PwC · Global AI Jobs Barometer 2026', data: 'jun/2026', url: PWC, onde: 'Mundo' },
  { n: '66%', t: 'dos líderes dizem que não contratariam alguém sem habilidades em IA.',
    fonte: 'Microsoft e LinkedIn · Work Trend Index 2024', data: 'mai/2024', url: MSFT, onde: 'Mundo' },
  { n: '71%', t: 'dos líderes preferem contratar alguém com menos experiência e habilidades em IA a alguém mais experiente sem elas.',
    fonte: 'Microsoft e LinkedIn · Work Trend Index 2024', data: 'mai/2024', url: MSFT, onde: 'Mundo' },
  { n: '69%', t: 'foi o crescimento das vagas que exigem habilidades específicas de IA, contra 9% do mercado de trabalho como um todo.',
    fonte: 'PwC · Global AI Jobs Barometer 2026', data: 'jun/2026', url: PWC, onde: 'Mundo' },
  { n: 'nº 1', t: '"IA e big data" é a habilidade que mais deve crescer em importância até 2030, segundo empregadores do mundo todo.',
    fonte: 'Fórum Econômico Mundial · Future of Jobs Report 2025', data: 'jan/2025', url: WEF, onde: 'Mundo' },
  { n: '78 mi', t: 'de novos empregos (saldo líquido) até 2030, com alerta de requalificação urgente dos profissionais.',
    fonte: 'Fórum Econômico Mundial · Future of Jobs Report 2025', data: 'jan/2025', url: WEF, onde: 'Mundo' },
  { n: '80%', t: 'dos profissionais dizem que a IA aumentou a produtividade deles. Metade diz que ela ajuda a tomar decisões melhores.',
    fonte: 'McKinsey · The state of AI in 2026', data: 'ago/2026', url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai', onde: 'Mundo' },
  { n: '41,9%', t: 'das indústrias brasileiras com 100 ou mais funcionários usavam IA em 2024. Em 2022, eram 16,9%.',
    fonte: 'IBGE · Pintec Semestral', data: 'set/2025', url: 'https://agenciagov.ebc.com.br/noticias/202509/de-2022-a-2024-percentual-de-empresas-industriais-utilizando-inteligencia-artificial-subiu-de-16-9-para-41-9', onde: 'Brasil' },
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
