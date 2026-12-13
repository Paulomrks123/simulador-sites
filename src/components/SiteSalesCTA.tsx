import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CINEMATIC_EASE } from './CinematicMotion';

interface SiteSalesCTAProps {
  onRequestWhatsApp: (modelLabel: string) => void;
}

export const SiteSalesCTA: React.FC<SiteSalesCTAProps> = ({ onRequestWhatsApp }) => (
  <section className="relative isolate overflow-hidden border-t border-[#17305a]/70 bg-[#081326] text-center px-5 py-16 sm:py-20">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden">
      <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="h-full w-full">
        <path d="M0 80 C180 10 270 10 440 78 S700 150 860 78 S1160 5 1440 82 V0 H0Z" fill="#102b55" opacity=".72" />
        <path d="M0 100 C180 155 290 15 470 58 S700 150 900 85 S1190 20 1440 100 V180 H0Z" fill="#081326" />
      </svg>
    </div>
    <div className="relative z-10 mx-auto max-w-4xl pt-5">
      <p className="text-sm sm:text-base font-semibold tracking-wide text-[#a9c5f2] mb-6">
        KRYA · SEU PRÓXIMO SITE COMEÇA AQUI
      </p>
      <h2 className="font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
        Gostou de algum desses sites?
      </h2>
      <p className="mx-auto mt-7 max-w-3xl text-xl sm:text-2xl lg:text-3xl font-semibold leading-relaxed text-[#ff982c]">
        😃 Tenha um site profissional exclusivo, feito para valorizar sua marca, por apenas R$ 450,00.
      </p>
      <p className="mt-5 text-lg sm:text-xl text-slate-200">Sem mensalidades e sem custos extras.</p>
      <p className="mt-3 text-lg sm:text-xl text-slate-200">Seu negócio merece uma vitrine só dele!</p>
      <div className="mt-5 text-3xl" aria-hidden="true">🚀</div>
      <motion.button
        type="button"
        onClick={() => onRequestWhatsApp('Interesse inicial KRYA')}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: .98 }}
        transition={{ duration: .16, ease: CINEMATIC_EASE }}
        className="mt-12 inline-flex min-h-[68px] w-full max-w-[560px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#34e879] to-[#19c964] px-8 py-5 text-lg sm:text-xl font-bold text-[#052313] shadow-[0_16px_42px_-12px_rgba(34,197,94,.45)] hover:brightness-105"
      >
        <MessageCircle className="h-7 w-7" />
        <span>Quero meu site</span>
      </motion.button>
    </div>
  </section>
);
