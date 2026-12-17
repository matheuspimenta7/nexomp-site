import { useState } from 'react';
import {
  NEXO_CONTACT, OBJECTIVE_OPTIONS, PLAN_TIERS, buildDiagnosticMessage, buildMailtoHref,
  buildWhatsAppHref, planLabel, type BillingId, type PlanTierId,
} from '../data/nexoData';
import { MARKETING_LINE } from '../data/legal';
import { openLegal } from './LegalModal';
import { Eyebrow, Reveal, Section, Title, WhatsIcon } from './ui';

interface Props {
  objective: string;
  onObjective: (v: string) => void;
  tier: PlanTierId;
  billing: BillingId;
  onPlan: (t: PlanTierId, b: BillingId) => void;
}

const PLAN_CHOICES = (Object.keys(PLAN_TIERS) as PlanTierId[]).flatMap((t) =>
  PLAN_TIERS[t].options.map((o) => ({ value: `${t}:${o.id}`, label: planLabel(t, o.id) }))
);

export function Contact({ objective, onObjective, tier, billing, onPlan }: Props) {
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);
  const [agree, setAgree] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const base = buildDiagnosticMessage({ objetivo: objective, plano: planLabel(tier, billing), nome: name });
  const message = marketing ? `${base}\n${MARKETING_LINE}` : base;
  // Envio só libera depois do aceite dos Termos e da Política (checkbox obrigatório, desmarcado por padrão).
  const block = (e: React.MouseEvent) => { if (!agree) { e.preventDefault(); document.getElementById('aceite')?.focus(); } };
  const lock = agree ? '' : ' opacity-45 cursor-not-allowed';
  const legalLink = (id: 'privacidade' | 'termos', label: string) => (
    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); openLegal(id); }} className="font-semibold text-navy underline underline-offset-2">{label}</a>
  );

  const copy = async () => {
    try { await navigator.clipboard.writeText(message); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { setCopied(false); }
  };

  return (
    <Section id="contato">
      <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-20">
        <Reveal>
          <Eyebrow>Contato</Eyebrow>
          <Title text="Monte sua mensagem em 30 segundos" hl="30 segundos" />
          <p className="text-[18px] font-light leading-relaxed text-body mt-5 max-w-[42ch]">
            Responda duas perguntas e a mensagem fica pronta para enviar a um mentor da Nexomp pelo
            WhatsApp. Na conversa vocês veem juntos se a mentoria faz sentido para você.
          </p>
          <dl className="mt-10 text-[15px] flex flex-col gap-3">
            <div><dt className="text-muted">WhatsApp</dt><dd className="text-[#047857] font-bold">{NEXO_CONTACT.whatsappDisplay}</dd></div>
            <div><dt className="text-muted">E-mail</dt><dd className="break-all text-ink font-semibold">{NEXO_CONTACT.email}</dd></div>
          </dl>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-7 rounded-xl border border-line bg-white p-6 sm:p-8">
            <fieldset>
              <legend className="text-[16px] font-bold text-ink mb-3">O que você quer priorizar?</legend>
              <div className="flex flex-col gap-2">
                {OBJECTIVE_OPTIONS.map((o) => (
                  <label
                    key={o.value}
                    className={`flex items-start gap-3 rounded-xl border-2 px-4 py-3.5 cursor-pointer transition-colors ${
                      objective === o.value ? 'border-navy bg-mist' : 'border-line hover:border-navy/50'
                    }`}
                  >
                    <input type="radio" name="obj" value={o.value} checked={objective === o.value}
                      onChange={() => onObjective(o.value)} className="mt-1 accent-[#0a1733]" />
                    <span>
                      <span className="block text-[16px] font-bold text-ink">{o.title}</span>
                      <span className="block text-[14px] text-body">{o.subtitle}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-4">
              <label className="flex flex-col gap-2 text-[15px] font-bold text-ink">
                Plano de interesse
                <select
                  value={`${tier}:${billing}`}
                  onChange={(e) => { const [t, b] = e.target.value.split(':'); onPlan(t as PlanTierId, b as BillingId); }}
                  className="w-full min-w-0 h-12 rounded-lg border-2 border-line bg-white px-3 text-[16px] font-normal text-ink truncate"
                >
                  {PLAN_CHOICES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-2 text-[15px] font-bold text-ink">
                Seu nome <span className="sr-only">(opcional)</span>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Opcional" autoComplete="given-name"
                  className="h-12 rounded-lg border-2 border-line bg-white px-3 placeholder:text-muted text-[16px] font-normal text-ink" />
              </label>
            </div>

            <div>
              <p className="text-[13px] font-semibold text-muted mb-2">Prévia da mensagem</p>
              <pre className="whitespace-pre-wrap font-sans text-[15px] leading-relaxed rounded-xl bg-mist p-5 text-ink border border-line">{message}</pre>
            </div>

            <div className="flex flex-col gap-3">
              <label className="flex items-start gap-3 text-[15px] text-ink cursor-pointer">
                <input id="aceite" type="checkbox" required checked={agree} onChange={(e) => setAgree(e.target.checked)}
                  className="mt-1 w-[18px] h-[18px] shrink-0 accent-[#0a1733]" />
                <span>Li e concordo com os {legalLink('termos', 'Termos de Uso')} e a {legalLink('privacidade', 'Política de Privacidade')}. <span className="text-muted">(obrigatório)</span></span>
              </label>
              <label className="flex items-start gap-3 text-[15px] text-body cursor-pointer">
                <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1 w-[18px] h-[18px] shrink-0 accent-[#0a1733]" />
                <span>{MARKETING_LINE} <span className="text-muted">(opcional)</span></span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a href={buildWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" onClick={block} aria-disabled={!agree}
                className={`inline-flex items-center gap-2 h-12 rounded-lg bg-wa hover:bg-wa-dark text-[#052e16] text-[16px] font-semibold px-5 transition-[background-color,opacity] shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)]${lock}`}>
                <WhatsIcon className="w-5 h-5" />
                Enviar pelo WhatsApp
              </a>
              <a href={buildMailtoHref(message, name)} onClick={block} aria-disabled={!agree} className={`inline-flex items-center h-12 rounded-lg border border-navy/40 text-navy hover:border-navy text-[16px] font-semibold px-5 transition-[border-color,opacity]${lock}`}>
                Enviar por e-mail
              </a>
              <button type="button" onClick={copy} className="text-[15px] font-semibold text-navy hover:underline underline-offset-4 px-2 py-3 cursor-pointer">
                {copied ? 'Copiado' : 'Copiar texto'}
              </button>
            </div>
            <p className="text-[13px] text-muted -mt-3">
              {agree ? 'Nada do que você digitar aqui fica salvo no site. A mensagem só sai quando você envia.' : 'Marque o aceite acima para liberar o envio. Nada do que você digitar fica salvo no site.'}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
