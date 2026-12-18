import { LEGAL } from '../data/legal';
import { NEXO_CONTACT } from '../data/nexoData';
import { WA_DEFAULT } from './Header';
import { openLegal } from './LegalModal';

// Rodapé enxuto: só contato (e-mail e telefone) e os documentos legais.
export function Footer() {
  const legal = (id: 'privacidade' | 'termos', label: string) => (
    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); openLegal(id); }}
      className="text-white underline underline-offset-4 decoration-white/40 hover:text-gold hover:decoration-gold transition-colors">{label}</a>
  );
  return (
    <footer className="bg-navy-deep px-5 sm:px-8 pt-10 pb-28 text-[15px] text-[#cbd5e1]">
      <div className="mx-auto max-w-[1200px] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-3">
          <li>
            <span className="text-[#94a3b8]">E-mail: </span>
            <a href={`mailto:${LEGAL.email}`} className="break-all text-white hover:text-gold transition-colors">{LEGAL.email}</a>
          </li>
          <li>
            <span className="text-[#94a3b8]">Telefone e WhatsApp: </span>
            <a href={WA_DEFAULT()} target="_blank" rel="noopener noreferrer" className="font-semibold text-wa hover:underline">{NEXO_CONTACT.whatsappDisplay}</a>
          </li>
        </ul>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {legal('privacidade', 'Política de Privacidade')}
          <span aria-hidden="true" className="text-[#64748b]">•</span>
          {legal('termos', 'Termos de Uso')}
        </p>
      </div>
    </footer>
  );
}
