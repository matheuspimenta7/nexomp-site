import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import { Contact } from './components/Contact';
import { CtaFinal } from './components/CtaFinal';
import { Faq } from './components/Faq';
import { FloatingWhats } from './components/FloatingWhats';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { LegalModal } from './components/LegalModal';
import { Mercado } from './components/Mercado';
import { Mentor } from './components/Mentor';
import { Numbers } from './components/Numbers';
import { Pricing } from './components/Pricing';
import { Transform } from './components/Transform';
import { Values } from './components/Values';
import { OBJECTIVE_OPTIONS, type BillingId, type PlanTierId } from './data/nexoData';

export default function App() {
  const [objective, setObjective] = useState<string>(OBJECTIVE_OPTIONS[0].value);
  const [tier, setTier] = useState<PlanTierId>('individual');
  const [billing, setBilling] = useState<BillingId>('anual');
  const choose = (t: PlanTierId, b: BillingId) => { setTier(t); setBilling(b); };

  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        {/* Captação de lead logo abaixo do topo: o site existe para gerar conversas. */}
        <Contact objective={objective} onObjective={setObjective} tier={tier} billing={billing} onPlan={choose} />
        <Mercado />
        <Transform onObjective={setObjective} />
        <Numbers />
        <Journey />
        <Mentor />
        <Values />
        <Pricing tier={tier} onTier={setTier} onChoose={choose} />
        <CtaFinal />
        <Faq />
      </main>
      <Footer />
      <FloatingWhats />
      <LegalModal />
    </MotionConfig>
  );
}
