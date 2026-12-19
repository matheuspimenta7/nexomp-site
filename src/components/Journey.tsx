import { motion } from 'motion/react';
import { WA_DEFAULT } from './Header';
import { Btn, EASE, Eyebrow, Icon, Item, Reveal, Stagger, Title } from './ui';

const STEPS = [
  { icon: Icon.question, t: 'Conversa inicial', d: 'Pelo WhatsApp, você conta seu momento e o que quer: IA para finanças, desenvolver com IA ou os dois.' },
  { icon: Icon.user, t: 'Diagnóstico do objetivo', d: 'No primeiro encontro, mapeamos o que você já sabe, as ferramentas que usa e onde quer chegar.' },
  { icon: Icon.layers, t: 'Plano de estudo', d: 'Você recebe uma trilha na ordem certa para o seu objetivo, sem conteúdo genérico.' },
  { icon: Icon.video, t: 'Encontros ao vivo', d: 'Por videochamada, com tela compartilhada, construindo os roteiros e análises juntos.' },
  { icon: Icon.check, t: 'Acompanhamento', d: 'Revisão das análises que você faz entre os encontros e ajustes no plano ao longo do caminho.' },
];

export function Journey() {
  return (
    <section id="como-funciona" className="bg-mist px-5 sm:px-8 py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-[640px]">
            <Eyebrow>Passo a passo</Eyebrow>
            <Title text="Permita-se aprender no seu ritmo, com método" hl="no seu ritmo" />
            <Reveal delay={0.3}><p className="text-[18px] font-light text-body mt-5">Veja como funciona a mentoria, da primeira conversa ao acompanhamento.</p></Reveal>
          </div>
          <Reveal delay={0.4}><Btn href={WA_DEFAULT()} external variant="navy">Começar pela etapa 1</Btn></Reveal>
        </div>
        <Stagger gap={0.15} className="mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-12">
          {STEPS.map((s, i) => (
            <Item key={s.t}>
              <div className="flex items-center gap-3">
                <span className="grid place-items-center w-10 h-10 rounded-md bg-white border border-line text-brand-dark">{s.icon}</span>
                <h3 className="text-[18px] font-normal leading-tight">{s.t}</h3>
              </div>
              <div className="relative mt-5 h-px bg-line">
                <motion.span className="absolute inset-y-0 left-0 w-full bg-gold-ink origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.4 + i * 0.2, ease: EASE }} />
              </div>
              <p className="text-right font-mono text-[12px] text-muted mt-2">{i + 1}/{STEPS.length}</p>
              <p className="text-[15px] font-light leading-relaxed text-body mt-2">{s.d}</p>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
