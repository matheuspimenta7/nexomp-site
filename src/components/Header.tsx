import { useEffect, useState } from 'react';
import { buildWhatsAppHref } from '../data/nexoData';
import { Logo, scrollToId } from './ui';

const LINKS = [
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'aprenda', label: 'O que você aprende' },
  { id: 'planos', label: 'Planos' },
  { id: 'duvidas', label: 'Dúvidas' },
];

export const WA_DEFAULT = () =>
  buildWhatsAppHref('Olá! Vim pelo site da Nexomp e quero saber mais sobre a mentoria.');

// Transparente sobre o topo escuro; vira azul-marinho sólido com desfoque ao rolar.
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const go = (e: React.MouseEvent, id: string) => { e.preventDefault(); scrollToId(id); };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${scrolled ? 'bg-navy/90 backdrop-blur-md shadow-[0_1px_0_rgba(212,171,86,0.18)]' : 'bg-transparent'}`}>
      <div className="mx-5 sm:mx-8">
        <div className="mx-auto max-w-[1200px] h-[76px] flex items-center justify-between gap-6">
          <a href="#topo" onClick={(e) => go(e, 'topo')} aria-label="Nexomp, início"><Logo /></a>
          <nav aria-label="Principal" className="hidden lg:flex items-center gap-9 text-[15px] font-normal text-[#dbe3ef]">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="hover:text-white transition-colors">{l.label}</a>
            ))}
          </nav>
          <div aria-hidden="true" className="w-[1px]" />
        </div>
      </div>
    </header>
  );
}
