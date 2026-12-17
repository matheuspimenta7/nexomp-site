import { motion } from 'motion/react';
import { scrollToId } from './ui';

// Botão fixo no canto: leva às perguntas frequentes (o WhatsApp já aparece no topo e nas seções).
export function FloatingWhats() {
  return (
    <motion.a href="#duvidas" aria-label="Ver perguntas frequentes" onClick={(e) => { e.preventDefault(); scrollToId('duvidas'); }}
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.4 }}
      className="group fixed z-50 bottom-5 right-5 inline-flex items-center gap-2 h-14 pl-3 pr-5 rounded-full bg-navy text-white text-[16px] font-semibold ring-1 ring-gold/60 shadow-[0_12px_30px_-8px_rgba(10,23,51,0.55)] hover:bg-[#13275a] transition-colors">
      <span className="grid place-items-center w-8 h-8 rounded-full bg-gold text-navy text-[18px] font-bold" aria-hidden="true">?</span>
      Dúvidas
    </motion.a>
  );
}
