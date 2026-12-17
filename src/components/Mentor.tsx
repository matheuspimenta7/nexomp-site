import { WA_DEFAULT } from './Header';
import { Btn, Eyebrow, Reveal, Title } from './ui';

export function Mentor() {
  return (
    <section id="sobre" className="bg-mist2 px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-2 gap-10 lg:gap-20 items-end">
        <div>
          <Eyebrow>Nossos mentores</Eyebrow>
          <Title text="Aprenda com quem usa IA na própria carteira" hl="na própria carteira" />
        </div>
        <Reveal delay={0.3}>
          <p className="text-[18px] font-light leading-[1.6] text-body max-w-[52ch]">
            A Nexomp nasceu para resolver um problema comum: informação demais e tempo de menos para analisar ações.
            Nossos mentores usam a IA para ler e resumir, e o próprio critério para conferir e decidir. É exatamente esse processo que ensinamos.
          </p>
          <div className="mt-9"><Btn href={WA_DEFAULT()} external variant="navy">Falar com um mentor</Btn></div>
        </Reveal>
      </div>
    </section>
  );
}
