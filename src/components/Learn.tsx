import { Eyebrow, Item, Reveal, Stagger, Title, scrollToId } from './ui';

const ITEMS = [
  'Análise de empresas com IA: balanços, indicadores e riscos',
  'Leitura de mercado: tendências e setores, sem ruído',
  'Organização da carteira com planilhas e roteiros',
  'Serviços com IA: relatórios e diagnósticos que clientes pagam',
  'Rotinas e automações para ganhar horas na semana',
];

export function Learn() {
  return (
    <section id="aprenda" className="bg-navy px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-start">
        <div>
          <Eyebrow dark>O que você aprende</Eyebrow>
          <Title dark text="Claude, ChatGPT e Gemini a serviço das suas decisões" hl="a serviço" />
          <Reveal delay={0.4}>
            <a href="#planos" onClick={(e) => { e.preventDefault(); scrollToId('planos'); }} className="group mt-9 inline-flex items-center gap-2 text-[15px] font-semibold text-gold">
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">⟶</span> Ver os planos
            </a>
          </Reveal>
        </div>
        <Stagger as="ul" gap={0.12} delay={0.2} className="flex flex-col border-t border-white/10">
          {ITEMS.map((t, i) => (
            <Item as="li" from="right" key={t} className="flex items-baseline gap-5 py-5 border-b border-white/10 text-[17px] font-light text-[#e2e8f0]">
              <span className="font-mono text-[13px] text-gold" aria-hidden="true">0{i + 1}</span>{t}
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
