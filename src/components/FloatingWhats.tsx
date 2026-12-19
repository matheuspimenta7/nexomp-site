import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { scrollToId } from './ui';

// Botão fixo no canto: leva às perguntas frequentes (o WhatsApp já aparece no topo e nas seções).
// Só aparece depois que a pessoa sai do topo, para não cobrir os botões de contato no celular.
export function FloatingWhats() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a key="duvidas" href="#duvidas" aria-label="Ver perguntas frequentes" onClick={(e) => { e.preventDefault(); scrollToId('duvidas'); }}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.3 }}
          className="group fixed z-50 bottom-5 right-5 inline-flex items-center gap-2 h-14 pl-3 pr-5 rounded-full bg-navy text-white text-[16px] font-semibold ring-1 ring-gold/60 shadow-[0_12px_30px_-8px_rgba(10,23,51,0.55)] hover:bg-[#13275a] transition-colors">
          <span className="grid place-items-center w-8 h-8 rounded-full bg-gold text-navy text-[18px] font-bold" aria-hidden="true">?</span>
          Dúvidas
        </motion.a>
      )}
    </AnimatePresence>
  );
}
