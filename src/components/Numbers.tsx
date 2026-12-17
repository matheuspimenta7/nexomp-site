import { CLAUDE_BRASIL } from '../data/mercado';
import { CountUp, Eyebrow, Item, Reveal, Stagger, Title } from './ui';

// Fatos reais da mentoria. Sem números inventados de clientes ou patrimônio.
const STATS = [
  { n: '100%', l: 'dos encontros ao vivo, por videochamada' },
  { n: 'até 5', l: 'pessoas por turma, para dar atenção a cada um' },
  { n: '12 meses', l: 'de acompanhamento no plano anual' },
  { n: '2 frentes', l: 'investimentos e renda com IA' },
];
// As únicas IAs que a mentoria ensina. O Claude é o foco principal.
const IAS = [
  { n: 'Claude', by: 'Anthropic', d: 'É a IA que mais usamos na mentoria e no nosso dia a dia.', main: true },
  { n: 'ChatGPT', by: 'OpenAI', d: 'Também ensinamos, para quem já usa ou prefere.', main: false },
  { n: 'Gemini', by: 'Google', d: 'Também ensinamos, para quem vive no ecossistema Google.', main: false },
];

export function Numbers() {
  return (
    <section className="bg-white px-5 sm:px-8 pt-24 sm:pt-28 pb-16">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow>Nossos números</Eyebrow>
        <Title text="Fatos que definem a mentoria" hl="definem" />
        <Stagger as="dl" gap={0.14} className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {STATS.map((s) => (
            <Item key={s.l} className="border-b border-line pb-5">
              <dt className="sr-only">{s.l}</dt>
              <dd className="text-[clamp(2.2rem,4vw,3rem)] font-extralight leading-none text-brand-dark"><CountUp value={s.n} duration={2} /></dd>
              <dd className="text-[15px] font-light text-body mt-3 leading-snug">{s.l}</dd>
            </Item>
          ))}
        </Stagger>
        <div id="ias" className="mt-20 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <p className="text-[14px] font-semibold text-gold-ink">As IAs que ensinamos</p>
            <p className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)] font-extralight leading-tight text-ink">
              Somente três. <span className="font-medium text-brand-dark">E principalmente o Claude.</span>
            </p>
            <p className="mt-4 text-[16px] font-light leading-relaxed text-body max-w-[44ch]">
              Ensinamos o que usamos de verdade, todos os dias. Outras ferramentas de IA ficam fora da mentoria.
            </p>
          </Reveal>
          <div>
            <Stagger gap={0.12} className="grid sm:grid-cols-2 gap-4">
              {IAS.map((x) => (
                <Item key={x.n} className={x.main ? 'sm:col-span-2' : ''}>
                  <div className={`h-full rounded-2xl p-6 ${x.main ? 'bg-navy text-white ring-1 ring-gold/50' : 'bg-mist border border-line'}`}>
                    <div className="flex items-center justify-between gap-3">
                      <p className={`text-[26px] font-semibold tracking-[-0.02em] ${x.main ? 'text-white' : 'text-ink'}`}>{x.n}
                        <span className={`ml-2 text-[13px] font-normal ${x.main ? 'text-[#b6c2d4]' : 'text-muted'}`}>{x.by}</span></p>
                      {x.main && <span className="text-[12px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gold text-navy">Foco principal</span>}
                    </div>
                    <p className={`mt-2 text-[15px] leading-relaxed ${x.main ? 'text-[#dbe3ef]' : 'text-body'}`}>{x.d}</p>
                    {x.main && (
                      <a href={CLAUDE_BRASIL.url} target="_blank" rel="noopener noreferrer" className="group mt-4 inline-flex items-start gap-2 text-[13px] text-[#b6c2d4] hover:text-gold transition-colors">
                        <span>{CLAUDE_BRASIL.t} Fonte: {CLAUDE_BRASIL.fonte} · {CLAUDE_BRASIL.data}</span><span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </Item>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
