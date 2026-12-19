import { OBJECTIVE_OPTIONS } from '../data/nexoData';
import { Eyebrow, Item, Stagger, Title, scrollToId } from './ui';

// As 3 frentes da mentoria. Cada cartão já marca a opção certa no formulário de contato.
const TOPICS = [
  {
    t: 'IA para finanças',
    d: 'A IA lê, resume e organiza. Você aprende a perguntar certo, conferir as fontes e decidir com o seu critério. É isso que a mentoria ensina.',
    objective: OBJECTIVE_OPTIONS[0].value,
  },
  {
    t: 'IA para desenvolver',
    d: 'Aprenda a automatizar tarefas, organizar a rotina e tirar projetos do papel com IA. Menos tempo e energia gastos no repetitivo, mais foco no que importa.',
    objective: OBJECTIVE_OPTIONS[1].value,
  },
  {
    t: 'Os dois juntos',
    d: 'Um só método para as duas frentes: você cuida das suas finanças e desenvolve seus projetos com IA, sempre conferindo e decidindo por conta própria.',
    objective: OBJECTIVE_OPTIONS[2].value,
  },
];

export function Transform({ onObjective }: { onObjective: (v: string) => void }) {
  const pick = (e: React.MouseEvent, v: string) => { e.preventDefault(); onObjective(v); scrollToId('contato'); };

  return (
    <section id="transformacao" className="relative bg-navy-deep px-5 sm:px-8 py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow dark>Transformação</Eyebrow>
        <Title dark text="Imagine a IA trabalhando a seu favor, com você no comando" hl="a seu favor" />
        <Stagger gap={0.14} className="mt-14 grid md:grid-cols-3 gap-5">
          {TOPICS.map((x, i) => (
            <Item key={x.t} className="h-full">
              <div className="h-full flex flex-col rounded-2xl border border-gold/25 bg-white/[0.03] p-7">
                <span className="font-mono text-[13px] font-semibold text-gold">0{i + 1}</span>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.01em] text-white">{x.t}</h3>
                <p className="mt-3 text-[16px] font-light leading-[1.6] text-[#d5ddea] flex-1">{x.d}</p>
                <a href="#contato" onClick={(e) => pick(e, x.objective)}
                  className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-gold hover:text-[#f6de8f] transition-colors">
                  Quero priorizar isso <span aria-hidden="true">→</span>
                </a>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
