import { motion } from 'motion/react';
import { WA_DEFAULT } from './Header';
import { Btn, EASE, Title, scrollToId } from './ui';

export function Hero() {
  return (
    <section id="topo" className="relative bg-navy-hero min-h-[100svh] flex flex-col justify-center px-5 sm:px-8 pt-28 pb-16 overflow-hidden">
      <div aria-hidden="true" className="absolute right-0 top-0 h-full w-[38%] opacity-[0.07] bg-[linear-gradient(135deg,transparent_49.6%,#d4ab56_50%,transparent_50.4%)] bg-[length:120px_120px]" />
      <div className="relative mx-auto w-full max-w-[1200px]">
        <div className="max-w-[820px]">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }} className="text-[15px] font-medium text-gold">
            Mentoria ao vivo · IA para finanças e para desenvolver
          </motion.p>
          <motion.span aria-hidden="true" className="block h-px w-6 bg-gold mt-2 mb-7 origin-left" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
          <Title as="h1" size="h1" dark text="Aprenda a usar a IA a favor das suas finanças e dos seus projetos" hl="a favor das suas finanças e dos seus projetos" baseClass="text-[#f6e7b8]" />
          <motion.p initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            className="text-[18px] font-light leading-[1.6] text-[#e2e8f0] mt-7 max-w-[52ch]">
            Mentoria por videochamada com profissionais que usam IA no dia a dia. Você aprende a usar a IA e a criar prompts certeiros com método, e continua sendo quem decide.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 1.05, ease: EASE }} className="flex flex-wrap gap-3 mt-10">
            <Btn href={WA_DEFAULT()} external variant="wa">Conversar no WhatsApp</Btn>
            <Btn href="#contato" variant="outline-gold" onClick={(e) => { e.preventDefault(); scrollToId('contato'); }}>Montar minha mensagem</Btn>
          </motion.div>
          <motion.a href="#contato" onClick={(e) => { e.preventDefault(); scrollToId('contato'); }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
            className="mt-14 inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.2em] text-[#aab6c8] hover:text-white">
            <span className="relative w-5 h-8 rounded-full border border-[#aab6c8]/70" aria-hidden="true">
              <motion.span className="absolute left-1/2 top-1.5 w-1 h-1.5 -ml-0.5 rounded-full bg-gold" animate={{ y: [0, 10, 0], opacity: [1, 0.2, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
            </span>
            Continue explorando
          </motion.a>
        </div>
      </div>
    </section>
  );
}
