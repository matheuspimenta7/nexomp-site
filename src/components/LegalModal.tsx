import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { LEGAL, PRIVACY, TERMS, type LegalDoc } from '../data/legal';
import { EASE } from './ui';

const DOCS: Record<string, LegalDoc> = { privacidade: PRIVACY, termos: TERMS };
const fromHash = () => { const h = window.location.hash.slice(1); return h in DOCS ? h : null; };

// Abre a Política ou os Termos por link (#privacidade / #termos), sem sair da página.
export function openLegal(id: 'privacidade' | 'termos') { window.location.hash = id; }

export function LegalModal() {
  const [open, setOpen] = useState<string | null>(fromHash);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    const on = () => setOpen(fromHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  const close = () => {
    history.replaceState(null, '', window.location.pathname + window.location.search);
    setOpen(null);
  };
  const doc = open ? DOCS[open] : null;

  return (
    <AnimatePresence>
      {doc && (
        <motion.div key="legal" role="dialog" aria-modal="true" aria-labelledby="legal-title"
          className="fixed inset-0 z-[70] bg-navy-deep/70 backdrop-blur-sm flex justify-center items-end sm:items-center sm:p-6"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <motion.div className="w-full sm:max-w-[760px] max-h-[92svh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-white shadow-mock overflow-hidden"
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            <div className="flex items-center justify-between gap-4 px-6 sm:px-8 h-16 border-b border-line shrink-0">
              <div role="tablist" aria-label="Documentos legais" className="flex gap-1">
                {Object.values(DOCS).map((d) => (
                  <button key={d.id} role="tab" aria-selected={d.id === doc.id} onClick={() => openLegal(d.id)}
                    className={`px-3 h-9 rounded-md text-[14px] font-semibold transition-colors ${d.id === doc.id ? 'bg-navy text-white' : 'text-muted hover:text-navy'}`}>
                    {d.id === 'privacidade' ? 'Privacidade' : 'Termos de Uso'}
                  </button>
                ))}
              </div>
              <button ref={closeRef} onClick={close} aria-label="Fechar"
                className="grid place-items-center w-10 h-10 rounded-full text-[22px] text-ink hover:bg-mist">×</button>
            </div>
            <article className="overflow-y-auto px-6 sm:px-8 py-8 text-[15px] leading-relaxed text-body">
              <h2 id="legal-title" className="text-[28px] font-light text-ink">{doc.title}</h2>
              <p className="mt-1 text-[13px] text-muted">Última atualização: {LEGAL.updated}</p>
              {doc.intro.map((t) => <p key={t} className="mt-4">{t}</p>)}
              {doc.blocks.map((b, i) => (
                <section key={i} className={b.h ? 'mt-7' : 'mt-3'}>
                  {b.h && <h3 className="text-[17px] font-semibold text-ink">{b.h}</h3>}
                  {b.p?.map((t) => <p key={t} className="mt-2">{t}</p>)}
                  {b.ul && <ul className="mt-2 flex flex-col gap-2 list-disc pl-5 marker:text-gold-ink">{b.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
                </section>
              ))}
            </article>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
