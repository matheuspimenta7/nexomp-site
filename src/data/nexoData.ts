// Conteúdo do site: textos, preços e contatos ficam aqui para editar sem mexer no layout.

export type PlanTierId = 'individual' | 'turma';
export type BillingId = 'mensal' | 'avista' | 'anual';
export type AnnualPaymentMethodId = 'pix' | 'cartao';

export const NEXO_CONTACT = {
  whatsappRaw: '5511934641727',
  whatsappDisplay: '(11) 93464-1727',
  email: 'nexompinvestiment@gmail.com',
};

export const OBJECTIVE_OPTIONS = [
  {
    value: 'Mentoria de IA para finanças',
    title: 'IA para finanças',
    subtitle: 'Investir e organizar minhas finanças com a ajuda da IA',
  },
  {
    value: 'Desenvolver com IA',
    title: 'Desenvolver com IA',
    subtitle: 'Automatizar tarefas, organizar e tirar projetos do papel',
  },
  {
    value: 'Os dois: IA para finanças e para desenvolver',
    title: 'Os dois',
    subtitle: 'IA para finanças e para desenvolver, com o mesmo método',
  },
] as const;

export interface PlanOption {
  id: BillingId;
  label: string;
  duration: string;
  price: number;
  priceSuffix: string;
  detail: string;
  saving?: string;
  featured?: boolean;
}

export interface PlanTier {
  id: PlanTierId;
  name: string;
  summary: string;
  includes: string[];
  options: PlanOption[];
}

export const PLAN_TIERS: Record<PlanTierId, PlanTier> = {
  individual: {
    id: 'individual',
    name: 'Individual',
    summary: 'Só você e o seu mentor. O conteúdo segue o seu objetivo e o seu ritmo.',
    includes: [
      'Encontros ao vivo por videochamada',
      'Plano montado a partir do seu objetivo',
      'Revisão das suas análises e projetos',
      'Contato direto entre os encontros',
    ],
    options: [
      { id: 'mensal', label: 'Mensal', duration: '6 meses', price: 500, priceSuffix: '/mês', detail: 'Total de R$ 3.000 em 6 meses' },
      { id: 'avista', label: 'À vista', duration: '6 meses', price: 2000, priceSuffix: '', detail: 'Pagamento único', saving: 'R$ 1.000 a menos que o mensal' },
      { id: 'anual', label: 'Anual', duration: '12 meses', price: 3900, priceSuffix: 'no PIX', detail: 'ou 12x de R$ 358 no cartão', saving: '35% a menos que 12 meses no mensal', featured: true },
    ],
  },
  turma: {
    id: 'turma',
    name: 'Turma',
    summary: 'Grupo de até 5 pessoas. Mesmo método, com troca entre participantes.',
    includes: [
      'Encontros ao vivo em grupo de até 5',
      'Exercícios práticos de finanças e de projetos com IA',
      'Biblioteca de prompts e estudos de caso',
      'Valores por pessoa',
    ],
    options: [
      { id: 'mensal', label: 'Mensal', duration: '8 meses', price: 110, priceSuffix: '/mês', detail: 'Total de R$ 880 em 8 meses' },
      { id: 'avista', label: 'À vista', duration: '8 meses', price: 780, priceSuffix: '', detail: 'Pagamento único', saving: 'R$ 100 a menos que o mensal' },
      { id: 'anual', label: 'Anual', duration: '12 meses', price: 1080, priceSuffix: 'no PIX', detail: 'ou 12x de R$ 99 no cartão', saving: '18% a menos que 12 meses no mensal', featured: true },
    ],
  },
};

export function planLabel(tier: PlanTierId, billing: BillingId): string {
  const t = PLAN_TIERS[tier];
  const o = t.options.find((x) => x.id === billing)!;
  const price = `${formatBRL(o.price)}${o.priceSuffix ? ' ' + o.priceSuffix : ''}`.replace(' /mês', '/mês');
  return `${t.name} · ${o.label} (${o.duration}) · ${price}`;
}

// Cálculo do plano anual (mantido para testes e para exibir economia real).
const ANNUAL = {
  individual: { monthly: 500, cash: 3900, installment: 358 },
  turma: { monthly: 110, cash: 1080, installment: 99 },
} as const;

export function calculateAnnualPayment(tierId: PlanTierId, paymentMethod: AnnualPaymentMethodId) {
  const cfg = ANNUAL[tierId];
  const baseAnnualTotal = cfg.monthly * 12;
  const installmentCount = 12;
  const effectiveTotal = paymentMethod === 'cartao' ? cfg.installment * installmentCount : cfg.cash;
  const savingsAmount = baseAnnualTotal - effectiveTotal;
  return {
    tierId,
    paymentMethod,
    baseAnnualTotal,
    installmentCount,
    installmentValue: cfg.installment,
    effectiveTotal,
    effectiveMonthly: Math.round(effectiveTotal / 12),
    savingsAmount,
    savingsPercent: Math.round((savingsAmount / baseAnnualTotal) * 100),
  };
}

export function formatBRL(value: number): string {
  return `R$ ${Math.round(value).toLocaleString('pt-BR')}`;
}

export function buildDiagnosticMessage(params: {
  objetivo: string;
  plano: string;
  nome?: string;
  telefone?: string;
  email?: string;
  paymentNote?: string;
}): string {
  const nome = params.nome?.trim() ?? '';
  const oi = nome ? `Olá! Me chamo ${nome}.` : 'Olá!';
  const tel = params.telefone?.trim() ? `\nTelefone: ${params.telefone.trim()}` : '';
  const mail = params.email?.trim() ? `\nE-mail: ${params.email.trim()}` : '';
  const pagamento = params.paymentNote ? `\nPagamento: ${params.paymentNote}` : '';
  return `${oi} Vim pelo site da Nexomp.\nPrioridade: ${params.objetivo}\nPlano de interesse: ${params.plano}${tel}${mail}${pagamento}\nPodemos conversar?`;
}

/** Validação simples dos campos obrigatórios do formulário de contato. */
export function validateLead(v: { nome: string; telefone: string; email: string }) {
  const digits = v.telefone.replace(/\D/g, '');
  return {
    nome: v.nome.trim().length >= 2,
    telefone: digits.length >= 10 && digits.length <= 11,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()),
  };
}

/** Máscara de telefone brasileiro: (11) 91234-5678. */
export function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/${NEXO_CONTACT.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoHref(message: string, nome?: string): string {
  const n = nome?.trim() ?? '';
  return `mailto:${NEXO_CONTACT.email}?subject=${encodeURIComponent(
    `Mentoria Nexomp${n ? ' · ' + n : ''}`
  )}&body=${encodeURIComponent(message)}`;
}

export const METHOD_CASES = [
  {
    id: 'investimentos',
    label: 'Analisar uma empresa',
    steps: [
      {
        title: 'Você define a pergunta',
        text: 'Antes de abrir qualquer relatório, você decide o que quer saber. Por exemplo: essa empresa consegue pagar a dívida que tem? A margem vem caindo?',
      },
      {
        title: 'A IA organiza a informação',
        text: 'Com os roteiros que você monta na mentoria, a IA lê balanços e notícias e devolve um resumo com números, comparações e pontos de atenção.',
      },
      {
        title: 'Você confere e decide',
        text: 'Você checa as fontes, testa as premissas e vê se aquilo faz sentido para a sua carteira. A decisão continua sendo sua.',
      },
    ],
  },
  {
    id: 'renda',
    label: 'Criar um serviço',
    steps: [
      {
        title: 'Você encontra um problema real',
        text: 'Começamos por algo que alguém pagaria para resolver: um relatório, um diagnóstico, uma rotina comercial que hoje toma horas.',
      },
      {
        title: 'A IA acelera a entrega',
        text: 'Você monta prompts, modelos e checklists para entregar esse serviço com qualidade em bem menos tempo, sem precisar programar.',
      },
      {
        title: 'Você revisa e vende',
        text: 'Você revisa cada entrega antes de enviar e aprende a apresentar a proposta de um jeito claro para os primeiros clientes.',
      },
    ],
  },
] as const;

export const PILLARS = [
  {
    title: 'A base',
    text: 'Como pedir, conferir e refinar respostas da IA. Como organizar contexto para que ela trabalhe a seu favor. Tudo em linguagem comum, sem código.',
    objective: null,
  },
  {
    title: 'Investimentos',
    text: 'Estudar empresas, fundos e indicadores com mais velocidade. Montar relatórios de acompanhamento e organizar a carteira com critério próprio.',
    objective: OBJECTIVE_OPTIONS[0].value,
  },
  {
    title: 'Renda',
    text: 'Usar a mesma habilidade para criar entregas que clientes pagam: relatórios, diagnósticos, serviços digitais. E estruturar a operação com pouco custo.',
    objective: OBJECTIVE_OPTIONS[1].value,
  },
] as const;

export const PROFILE = {
  yes: [
    'Quer aprender investimentos a fundo, mas perde tempo demais organizando informação.',
    'Quer usar IA para prestar serviços ou tirar um negócio do papel.',
    'Prefere aprender ao vivo, com alguém olhando o seu caso.',
  ],
  no: [
    'Procura dica pronta de compra e venda ou promessa de dinheiro rápido.',
    'Espera que a IA ou a mentoria façam o trabalho no seu lugar.',
  ],
};

export interface FaqItem { id: string; question: string; answer: string }

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'encontros',
    question: 'Como funcionam os encontros?',
    answer: 'São ao vivo, por videochamada, com um mentor da Nexomp. O mentor compartilha a tela, você compartilha a sua, e vocês montam juntos os fluxos que você vai usar no dia a dia. Não há aulas gravadas.',
  },
  {
    id: 'pre-requisitos',
    question: 'Preciso saber programar ou já investir?',
    answer: 'Não. Tudo é feito em linguagem comum, sem código. Em investimentos, começamos pelos fundamentos, para que você consiga analisar uma empresa com critério próprio.',
  },
  {
    id: 'ia-decisao',
    question: 'A IA decide por mim?',
    answer: 'Não. Ela resume balanços, indicadores e notícias rapidamente. Depois você confere as fontes e as premissas com um checklist antes de qualquer decisão.',
  },
  {
    id: 'planos',
    question: 'Qual a diferença entre Individual e Turma?',
    answer: 'No Individual, os encontros são só com você e seguem o seu objetivo. Na Turma, o grupo tem no máximo 5 pessoas. Os dois têm opção mensal, à vista ou anual.',
  },
  {
    id: 'rotina',
    question: 'Dá para estudar IA para finanças e para desenvolver ao mesmo tempo?',
    answer: 'Sim, mas sugerimos começar por um. A base é a mesma, então quando você passar para o segundo, quase tudo que construiu já serve.',
  },
  {
    id: 'recomendacao',
    question: 'A Nexomp recomenda ações?',
    answer: 'Não. A mentoria é educacional. Não fazemos recomendação de compra ou venda de ativos e não prometemos rentabilidade. O objetivo é que você saiba analisar por conta própria.',
  },
];
