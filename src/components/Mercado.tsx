import { FATOS } from '../data/mercado';
import { CountUp, Eyebrow, Item, Reveal, Stagger, Title } from './ui';

// Logo abaixo do topo: os 3 dados que justificam a mentoria, cada um com fonte e link.
export function Mercado() {
  return (
    <section id="mercado" className="bg-navy-deep px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-16 items-end">
          <div>
            <Eyebrow dark>O que dizem as pesquisas</Eyebrow>
            <Title dark text="O mercado já recompensa quem domina IA" hl="quem domina IA" baseClass="text-[#f6e7b8]" />
          </div>
          <Reveal delay={0.3}>
            <p className="text-[17px] font-light leading-relaxed text-[#cbd5e1] max-w-[46ch]">
              Três números de pesquisas públicas que mostram por que dominar IA já faz diferença no salário e nos investimentos. Cada um tem o link da fonte original.
            </p>
          </Reveal>
        </div>

        <Stagger as="ul" gap={0.07} delay={0.1} className="mt-14 grid md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {FATOS.map((f, i) => (
            <Item as="li" key={f.t} className="bg-navy-deep p-6 sm:p-8 flex flex-col">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[13px] text-gold" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className={`text-[12px] font-semibold px-2.5 py-1 rounded-full ${f.onde === 'Brasil' ? 'bg-wa/15 text-[#86efac]' : 'bg-white/10 text-[#cbd5e1]'}`}>{f.onde}</span>
              </div>
              <p className="mt-4 text-[clamp(2.6rem,5vw,3.6rem)] leading-none font-extralight text-gold"><CountUp value={f.n} duration={1.8} /></p>
              <p className="mt-4 text-[17px] font-light leading-relaxed text-[#e2e8f0]">{f.t}</p>
              <a href={f.url} target="_blank" rel="noopener noreferrer"
                className="group mt-auto pt-5 inline-flex items-start gap-2 text-[14px] text-[#b6c2d4] hover:text-gold transition-colors">
                <span>Fonte: <span className="font-semibold">{f.fonte}</span> · {f.data}</span>
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </a>
            </Item>
          ))}
        </Stagger>
        <p className="mt-6 text-[13px] text-[#94a3b8]">Dados de terceiros, citados como publicados. A Nexomp não tem vínculo com essas instituições.</p>
      </div>
    </section>
  );
}
