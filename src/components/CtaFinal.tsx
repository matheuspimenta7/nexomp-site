import { WA_DEFAULT } from './Header';
import { Btn, MaskReveal, Reveal, Title } from './ui';

export function CtaFinal() {
  return (
    <section className="bg-white px-5 sm:px-8 pb-24 sm:pb-32">
      <MaskReveal className="mx-auto max-w-[1200px] rounded-2xl">
        <div className="relative bg-[linear-gradient(100deg,#071026_0%,#0a1733_45%,#15336f_100%)] px-7 sm:px-14 py-16 sm:py-20">
          <div aria-hidden="true" className="absolute right-0 top-0 h-full w-1/2 opacity-[0.08] bg-[linear-gradient(135deg,transparent_49.6%,#d4ab56_50%,transparent_50.4%)] bg-[length:90px_90px]" />
          <div className="relative max-w-[560px]">
            <span className="block h-px w-6 bg-gold mb-6" aria-hidden="true" />
            <Title dark text="Dê agora o primeiro passo para investir com clareza" hl="o primeiro passo" baseClass="text-[#f6e7b8]" />
            <Reveal delay={0.3}>
              <p className="text-[18px] font-light text-[#e2e8f0] mt-5">Pronto para começar? Uma conversa rápida para entender seu objetivo.</p>
              <div className="mt-9"><Btn href={WA_DEFAULT()} external variant="wa">Conversar no WhatsApp</Btn></div>
            </Reveal>
          </div>
        </div>
      </MaskReveal>
    </section>
  );
}
