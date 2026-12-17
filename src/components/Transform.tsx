import { Btn, Eyebrow, Reveal, Title, scrollToId } from './ui';

export function Transform() {
  return (
    <section id="transformacao" className="relative bg-navy-deep px-5 sm:px-8 py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-2 gap-10 lg:gap-20 items-end">
        <div>
          <Eyebrow dark>Transformação</Eyebrow>
          <Title dark text="Imagine investir com clareza, sem depender de dica pronta" hl="com clareza" />
        </div>
        <Reveal delay={0.3}>
          <p className="text-[18px] font-light leading-[1.6] text-[#d5ddea] max-w-[48ch]">
            A IA lê, resume e organiza. Você aprende a perguntar certo, conferir as fontes e decidir com o seu critério. É isso que a mentoria ensina.
          </p>
          <div className="mt-9">
            <Btn href="#como-funciona" variant="gold" onClick={(e) => { e.preventDefault(); scrollToId('como-funciona'); }}>Comece sua jornada</Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
