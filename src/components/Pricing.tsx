import { motion } from 'motion/react';
import { PLAN_TIERS, formatBRL, type BillingId, type PlanTierId } from '../data/nexoData';
import { CountUp, Eyebrow, Item, Reveal, Section, Stagger, Title, scrollToId } from './ui';

interface Props {
  tier: PlanTierId;
  onTier: (t: PlanTierId) => void;
  onChoose: (t: PlanTierId, b: BillingId) => void;
}

export function Pricing({ tier, onTier, onChoose }: Props) {
  const t = PLAN_TIERS[tier];

  return (
    <Section id="planos" className="bg-mist">
      <Reveal className="text-center">
        <Eyebrow center>Planos</Eyebrow>
        <Title text="Escolha o formato ideal para você" hl="ideal para você" />
        <p className="text-[18px] font-light text-body mt-4">Todos os encontros são ao vivo, por videochamada.</p>

        <div role="tablist" aria-label="Formato" className="inline-flex mt-8 rounded-full bg-white border border-line p-1">
          {(Object.keys(PLAN_TIERS) as PlanTierId[]).map((id) => (
            <button
              key={id}
              role="tab"
              aria-selected={tier === id}
              onClick={() => onTier(id)}
              className={`relative rounded-full px-6 py-2 text-[15px] font-bold cursor-pointer ${tier === id ? 'text-white' : 'text-body hover:text-brand'}`}
            >
              {tier === id && (
                <motion.span layoutId="tierTab" className="absolute inset-0 rounded-full bg-navy" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{PLAN_TIERS[id].name}</span>
            </button>
          ))}
        </div>
        <p className="text-[16px] text-body mt-5 max-w-[52ch] mx-auto">{t.summary}</p>
      </Reveal>

      <div className="mt-12 grid md:grid-cols-3 gap-5">
        {t.options.map((o, i) => (
          <Reveal key={tier + o.id} delay={i * 0.06}>
            <div className={`relative h-full rounded-2xl p-8 flex flex-col bg-white ${o.featured ? 'border-2 border-navy shadow-mock' : 'border border-line'}`}>
              {o.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-gold text-navy text-[12px] font-semibold px-3 py-1">Melhor custo</span>
              )}
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-medium text-[22px] text-ink">{o.label}</h3>
                <span className="text-[14px] font-semibold text-muted">{o.duration}</span>
              </div>
              <p className="mt-6 font-light text-[42px] text-ink leading-none tracking-tight tabular-nums whitespace-nowrap">
                <CountUp value={formatBRL(o.price)} duration={1.4} />
                {o.priceSuffix && <span className="text-[16px] font-normal tracking-normal ml-1.5 text-muted">{o.priceSuffix}</span>}
              </p>
              <p className="text-[15px] mt-3 text-body">{o.detail}</p>
              {o.saving && <p className="text-[15px] mt-1 font-bold text-[#047857]">{o.saving}</p>}
              <div className="h-8 shrink-0" />
              <button
                type="button"
                onClick={() => { onChoose(tier, o.id); scrollToId('contato'); }}
                className={`mt-auto h-12 rounded-lg text-[16px] font-semibold transition-colors cursor-pointer ${
                  o.featured ? 'bg-navy text-white hover:bg-[#13275a]' : 'border border-navy/40 text-navy hover:border-navy'
                }`}
              >
                Quero este
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <Stagger as="ul" gap={0.1} className="mt-12 grid sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3 text-[15px] text-body border-t border-line pt-8">
          {t.includes.map((x) => (
            <Item as="li" key={x} className="flex gap-2"><span className="text-[#047857] font-bold" aria-hidden="true">✓</span>{x}</Item>
          ))}
        </Stagger>
      </Reveal>
    </Section>
  );
}
