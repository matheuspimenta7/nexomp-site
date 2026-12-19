import { CountUp, Eyebrow, Item, Stagger, Title } from './ui';

// Fatos reais da mentoria. Sem números inventados de clientes ou patrimônio.
const STATS = [
  { n: '100%', l: 'dos encontros ao vivo, por videochamada' },
  { n: 'até 5', l: 'pessoas por turma, para dar atenção a cada um' },
  { n: '12 meses', l: 'de acompanhamento no plano anual' },
  { n: '2 frentes', l: 'IA para finanças e para desenvolver' },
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
      </div>
    </section>
  );
}
