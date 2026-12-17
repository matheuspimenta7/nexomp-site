import { LEGAL } from '../data/legal';
import { NEXO_CONTACT } from '../data/nexoData';
import { openLegal } from './LegalModal';
import { WA_DEFAULT } from './Header';
import { Logo, scrollToId } from './ui';

const COLS = [
  { title: 'Mentoria', links: [['como-funciona', 'Como funciona'], ['aprenda', 'O que você aprende'], ['planos', 'Planos']] },
  { title: 'Nexomp', links: [['sobre', 'Quem ensina'], ['duvidas', 'Perguntas frequentes'], ['contato', 'Fale conosco']] },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep px-5 sm:px-8 pt-16 pb-10 text-[#cbd5e1]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1.3fr] gap-10 pb-12 border-b border-white/15">
          <div>
            <Logo />
            <p className="text-[15px] leading-relaxed mt-4 max-w-[32ch]">Mentoria ao vivo para usar a inteligência artificial a favor das suas finanças.</p>
          </div>
          {COLS.map((c) => (
            <div key={c.title}>
              <p className="text-[14px] font-semibold text-white mb-4 after:block after:w-6 after:h-px after:bg-gold after:mt-2">{c.title}</p>
              <ul className="flex flex-col gap-3 text-[15px]">
                {c.links.map(([id, l]) => (
                  <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToId(id); }} className="hover:text-white transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[14px] font-semibold text-white mb-4 after:block after:w-6 after:h-px after:bg-gold after:mt-2">Contato</p>
            <ul className="flex flex-col gap-3 text-[15px]">
              <li><a href={WA_DEFAULT()} target="_blank" rel="noopener noreferrer" className="font-semibold text-wa hover:underline">WhatsApp {NEXO_CONTACT.whatsappDisplay}</a></li>
              <li className="break-all">{NEXO_CONTACT.email}</li>
            </ul>
          </div>
        </div>
        <p className="text-[13px] leading-relaxed text-[#b6c2d4] mt-8 max-w-[100ch]">
          A Nexomp oferece mentoria de caráter educacional sobre uso de inteligência artificial e organização financeira. Os encontros não
          constituem recomendação de compra ou venda de valores mobiliários nem promessa de rentabilidade. Todo investimento envolve risco.
          Os dados de pesquisas citados no site trazem a fonte original. Claude é marca da Anthropic, ChatGPT é marca da OpenAI e Gemini é marca do
          Google; a Nexomp é independente e não tem vínculo com essas empresas.
        </p>
        <p className="text-[13px] leading-relaxed text-[#b6c2d4] mt-5 flex flex-wrap gap-x-2 gap-y-1">
          <span>© {LEGAL.year} {LEGAL.controller} – CPF: {LEGAL.cpf}</span><span aria-hidden="true">|</span>
          <span className="break-all">Contato: {LEGAL.email}</span><span aria-hidden="true">|</span>
          <span>
            <a href="#privacidade" onClick={(e) => { e.preventDefault(); openLegal('privacidade'); }} className="text-white underline underline-offset-2 hover:text-gold">Política de Privacidade</a>
            {' • '}
            <a href="#termos" onClick={(e) => { e.preventDefault(); openLegal('termos'); }} className="text-white underline underline-offset-2 hover:text-gold">Termos de Uso</a>
          </span>
        </p>
      </div>
    </footer>
  );
}
