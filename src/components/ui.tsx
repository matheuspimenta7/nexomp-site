import { animate, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/** Entrada ao rolar: sobe 20px e aparece, uma vez. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

const VIEW = { once: true, margin: '0px 0px -12% 0px' } as const;

/** Título que aparece palavra por palavra, subindo de uma "janela". */
export function Words({ text, delay = 0, wordClassName = '' }: { text: string; delay?: number; wordClassName?: string }) {
  const words = text.split(' ');
  return (
    <motion.span aria-label={text} role="text" className="inline" initial="hidden" whileInView="show" viewport={VIEW}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span className={`inline-block ${wordClassName}`}
            variants={{ hidden: { y: '105%', opacity: 0 }, show: { y: '0%', opacity: 1, transition: { duration: 0.7, ease: EASE } } }}>
            {w}{i < words.length - 1 ? '\u00a0' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Contêiner que faz os filhos <Item> entrarem um depois do outro. */
export function Stagger({ children, className = '', as = 'div', gap = 0.1, delay = 0 }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'dl'; gap?: number; delay?: number }) {
  const C = motion[as] as typeof motion.div;
  return (
    <C className={className} initial="hidden" whileInView="show" viewport={VIEW} transition={{ staggerChildren: gap, delayChildren: delay }}>
      {children}
    </C>
  );
}

export function Item({ children, className = '', as = 'div', from = 'up' }: { children: ReactNode; className?: string; as?: 'div' | 'li'; from?: 'up' | 'left' | 'right' }) {
  const C = motion[as] as typeof motion.div;
  const off = from === 'left' ? { x: -32 } : from === 'right' ? { x: 32 } : { y: 28 };
  return (
    <C className={className} variants={{
      hidden: { opacity: 0, filter: 'blur(6px)', ...off },
      show: { opacity: 1, filter: 'blur(0px)', x: 0, y: 0, transition: { duration: 0.7, ease: EASE } },
    }}>
      {children}
    </C>
  );
}

/** Número que conta de 0 até o valor ao entrar na tela. Mantém prefixo/sufixo e formato brasileiro. */
export function CountUp({ value, className = '', duration = 1.6 }: { value: string; className?: string; duration?: number }) {
  const m = value.match(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -2% 0px' });
  const reduce = useReducedMotion();
  const target = m ? parseFloat(m[0].replace(/\./g, '').replace(',', '.')) : 0;
  const dec = m && m[0].includes(',') ? m[0].split(',')[1].length : 0;
  const fmt = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const [shown, setShown] = useState(() => fmt(0));
  const from = useRef(0);
  useEffect(() => {
    if (!m || !inView) return;
    if (reduce) { setShown(fmt(target)); return; }
    const c = animate(from.current, target, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setShown(fmt(v)) });
    from.current = target;
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target]);
  if (!m) return <span className={className}>{value}</span>;
  const pre = value.slice(0, m.index), post = value.slice((m.index ?? 0) + m[0].length);
  return <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}><span aria-hidden="true">{pre}{shown}{post}</span></span>;
}

/** Texto "digitado" letra por letra. */
export function Typewriter({ text, className = '', speed = 0.018 }: { text: string; className?: string; speed?: number }) {
  return (
    <motion.span className={className} aria-label={text} initial="hidden" animate="show" transition={{ staggerChildren: speed }}>
      {Array.from(text).map((ch, i) => (
        <motion.span key={i} aria-hidden="true" variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.01 } } }}>{ch}</motion.span>
      ))}
    </motion.span>
  );
}

export function Section({ id, className = '', children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`px-5 sm:px-8 py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-[1200px]">{children}</div>
    </section>
  );
}

/** Rótulo com ícone em caixinha, como nas seções de produto da referência. */
export function Label({ icon, children, dark = false }: { icon: ReactNode; children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className={`grid place-items-center w-9 h-9 rounded-lg ${dark ? 'bg-white/10 text-gold' : 'bg-brand-soft text-brand'}`}>{icon}</span>
      <span className={`text-[15px] font-semibold ${dark ? 'text-white/85' : 'text-muted'}`}>{children}</span>
    </div>
  );
}

export function Pills({ items }: { items: readonly string[] }) {
  return (
    <Stagger as="ul" gap={0.08} delay={0.2} className="flex flex-wrap gap-2 mt-6">
      {items.map((t) => (
        <Item as="li" key={t} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[14px] font-medium text-body">
          <span className="w-1.5 h-1.5 rounded-full bg-brand" aria-hidden="true" />{t}
        </Item>
      ))}
    </Stagger>
  );
}

/** Moldura de navegador para as telas ilustrativas. */
export function BrowserFrame({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white border border-line shadow-mock overflow-hidden ${className}`}>
      <div className="flex items-center gap-2 px-4 h-10 border-b border-line bg-[#f8fafc]">
        <span className="font-display font-extrabold text-[13px] text-ink">nexomp</span>
        <span className="text-[12px] text-muted">›</span>
        <span className="text-[12px] font-semibold text-ink truncate">{title}</span>
      </div>
      {children}
    </div>
  );
}

const ic = 'w-[18px] h-[18px]';
export const Icon = {
  chart: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>,
  spark: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>,
  monitor: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="2" y="4" width="20" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></svg>,
  coin: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2" /></svg>,
  video: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="14" height="12" rx="2" /><path d="m16 10 6-3v10l-6-3" /></svg>,
  user: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>,
  question: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7M12 17h.01" /></svg>,
  layers: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5" /></svg>,
  check: <svg className={ic} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>,
};

export function WhatsIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

/** Rótulo de seção com traço fino embaixo. O traço cresce, depois o texto aparece. */
export function Eyebrow({ children, dark = false, center = false }: { children: ReactNode; dark?: boolean; center?: boolean }) {
  return (
    <motion.div className={`mb-5 ${center ? 'flex flex-col items-center' : ''}`} initial="hidden" whileInView="show" viewport={VIEW}>
      <motion.p className={`text-[15px] font-medium ${dark ? 'text-gold' : 'text-gold-ink'}`}
        variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.25 } } }}>{children}</motion.p>
      <motion.span aria-hidden="true" className={`block h-px w-6 mt-2 origin-left ${dark ? 'bg-gold' : 'bg-gold-ink'}`}
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.5, ease: EASE } } }} />
    </motion.div>
  );
}

/** Título fino (peso 200) com a palavra-chave em destaque (peso 500). Entra palavra por palavra. */
export function Title({ text, hl = '', as = 'h2', dark = false, size = 'h2', className = '', baseClass = '', hlClass = '' }: {
  text: string; hl?: string; as?: 'h1' | 'h2'; dark?: boolean; size?: 'h1' | 'h2'; className?: string; baseClass?: string; hlClass?: string;
}) {
  const i = hl ? text.indexOf(hl) : -1;
  const segs: [string, boolean][] = i < 0 ? [[text, false]] : [[text.slice(0, i), false], [hl, true], [text.slice(i + hl.length), false]];
  const words: { w: string; h: boolean; tail?: string }[] = [];
  segs.forEach(([t, h]) => t.trim().split(/\s+/).filter(Boolean).forEach((w) => {
    // Pontuação logo após a palavra destacada fica colada nela, sem espaço.
    const m = w.match(/^([,.;:!?]+)(.*)$/);
    if (m && words.length) { words[words.length - 1].tail = m[1]; if (m[2]) words.push({ w: m[2], h }); }
    else words.push({ w, h });
  }));
  const T = as;
  const sz = size === 'h1' ? 'text-[clamp(2.3rem,4.8vw,3.6rem)] leading-[1.1]' : 'text-[clamp(1.9rem,3.4vw,2.6rem)] leading-[1.25]';
  const hc = hlClass || (dark ? 'text-gold-shine' : 'text-brand-dark');
  return (
    <T aria-label={text} className={`font-extralight ${sz} ${className}`} style={dark ? { color: '#fff' } : undefined}>
      <motion.span className="inline" initial="hidden" whileInView="show" viewport={VIEW} transition={{ staggerChildren: 0.06 }}>
        {words.map(({ w, h, tail }, k) => (
          <span key={k} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
            <motion.span className={`inline-block ${h ? `font-medium ${hc}` : baseClass}`}
              variants={{ hidden: { y: '105%', opacity: 0 }, show: { y: '0%', opacity: 1, transition: { duration: 0.75, ease: EASE } } }}>
              {w}{tail && <span className={`font-extralight ${baseClass}`}>{tail}</span>}{k < words.length - 1 ? '\u00a0' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </T>
  );
}

/** Botão com seta (ou ícone do WhatsApp) que desliza no hover. */
export function Btn({ href, onClick, variant = 'navy', children, className = '', external = false }: {
  href: string; onClick?: (e: React.MouseEvent) => void; variant?: 'wa' | 'gold' | 'navy' | 'outline' | 'outline-gold'; children: ReactNode; className?: string; external?: boolean;
}) {
  const v = {
    wa: 'bg-wa hover:bg-wa-dark text-[#052e16]',
    gold: 'bg-gold hover:bg-[#f5d36a] text-navy',
    navy: 'bg-navy hover:bg-[#13275a] text-white',
    outline: 'border border-navy/30 text-navy hover:border-navy',
    'outline-gold': 'border border-gold/70 text-gold hover:bg-gold/10',
  }[variant];
  return (
    <a href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center gap-3 h-[52px] px-6 rounded-lg text-[16px] font-semibold tracking-[-0.01em] transition-colors ${v} ${className}`}>
      {variant === 'wa' ? <WhatsIcon className="w-5 h-5 transition-transform group-hover:scale-110" /> : <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">⟶</span>}
      {children}
    </a>
  );
}

/** Revelação por cortina (abre de baixo para cima) com leve zoom. */
export function MaskReveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={`overflow-hidden ${className}`} initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
      viewport={VIEW} transition={{ duration: 1.1, ease: EASE }}>
      <motion.div className="h-full" initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={VIEW} transition={{ duration: 1.4, ease: EASE }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Logo Nexomp: duas colunas (você e o mercado) ligadas por uma faixa dourada. "Nexo" = ligação. */
export function Logo({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className="w-9 h-9" aria-hidden="true">
        <defs>
          <linearGradient id="nxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe7a1" /><stop offset="1" stopColor="#d9a92e" /></linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#0a1733" stroke="#f2c94c" strokeOpacity="0.35" />
        <rect x="14" y="15" width="9" height="34" rx="4.5" fill="#ffffff" />
        <rect x="41" y="15" width="9" height="34" rx="4.5" fill="#ffffff" />
        <path d="M18.5 19.5L45.5 44.5" stroke="url(#nxg)" strokeWidth="9" strokeLinecap="round" />
      </svg>
      <span className={`text-[24px] font-semibold tracking-[-0.035em] ${light ? 'text-navy' : 'text-white'}`}>nexo<span className={`font-light ${light ? 'text-gold-ink' : 'text-gold'}`}>mp</span></span>
    </span>
  );
}
