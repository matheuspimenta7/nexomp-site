import { Eyebrow, Icon, Item, Stagger, Title } from './ui';

const VALUES = [
  { icon: Icon.video, t: 'Ao vivo de verdade', d: 'Sem curso gravado genérico. Cada encontro parte do seu caso real.' },
  { icon: Icon.user, t: 'Seu critério em primeiro lugar', d: 'A IA organiza a informação; a decisão continua sendo sua.' },
  { icon: Icon.layers, t: 'Método antes de ferramenta', d: 'Ferramentas mudam. O jeito de perguntar, conferir e decidir fica.' },
  { icon: Icon.check, t: 'Transparência', d: 'Educação, não dica de compra. Nenhuma promessa de rentabilidade.' },
];

export function Values() {
  return (
    <section className="bg-white px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow>Nossos valores</Eyebrow>
        <Title text="Valores que guiam cada encontro" hl="cada encontro" />
        <Stagger gap={0.14} className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {VALUES.map((v) => (
            <Item key={v.t} className="border-b border-line pb-6 hover:-translate-y-1 transition-transform">
              <div className="flex items-center gap-3">
                <span className="text-gold-ink">{v.icon}</span>
                <h3 className="text-[18px] font-normal">{v.t}</h3>
              </div>
              <p className="text-[15px] font-light leading-relaxed text-body mt-3">{v.d}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
