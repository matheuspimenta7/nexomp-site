import { FAQ_ITEMS } from '../data/nexoData';
import { Eyebrow, Item, Stagger, Title } from './ui';

export function Faq() {
  return (
    <section id="duvidas" className="bg-mist px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <Title text="Perguntas frequentes" hl="frequentes" />
        </div>
        <Stagger gap={0.08} className="border-t border-line">
          {FAQ_ITEMS.map((f) => (
            <Item key={f.id}>
              <details className="group border-b border-line open:border-gold-ink">
                <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none text-[17px] font-normal text-ink [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span className="relative shrink-0 w-4 h-4" aria-hidden="true">
                    <span className="absolute top-1/2 left-0 w-4 h-px bg-ink" />
                    <span className="absolute top-1/2 left-0 w-4 h-px bg-ink rotate-90 transition-transform duration-300 group-open:rotate-0" />
                  </span>
                </summary>
                <p className="pb-6 -mt-1 text-[16px] font-light leading-relaxed text-body max-w-[62ch]">{f.answer}</p>
              </details>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
