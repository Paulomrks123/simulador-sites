import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CINEMATIC_EASE } from './CinematicMotion';

interface SiteSalesCTAProps {
  onRequestWhatsApp: (modelLabel: string) => void;
}

export const SiteSalesCTA: React.FC<SiteSalesCTAProps> = ({ onRequestWhatsApp }) => (
  <section
    aria-labelledby="site-sales-title"
    className="relative isolate mt-auto w-full overflow-hidden border-t border-[#17305a]/70 bg-[#081326] px-5 py-16 text-center sm:py-20"
  >
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-28 overflow-hidden">
      <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="h-full w-full">
        <path d="M0 80 C180 10 270 10 440 78 S700 150 860 78 S1160 5 1440 82 V0 H0Z" fill="#102b55" opacity=".72" />
        <path d="M0 100 C180 155 290 15 470 58 S700 150 900 85 S1190 20 1440 100 V180 H0Z" fill="#081326" />
      </svg>
    </div>

    <div className="relative z-10 mx-auto max-w-4xl pt-5">
      <p className="mb-6 text-sm font-semibold tracking-wide text-[#a9c5f2] sm:text-base">
        KRYA · SEU PRÓXIMO SITE COMEÇA AQUI
      </p>

      <h2
        id="site-sales-title"
        className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Gostou de algum desses modelos de site?
      </h2>

      <p className="mx-auto mt-7 max-w-3xl text-xl font-semibold leading-relaxed text-[#ff982c] sm:text-2xl lg:text-3xl">
        😃 Tenha um site profissional exclusivo, feito para valorizar sua marca e apresentar seu negócio ao mundo, por apenas R$ 450,00.
      </p>

      <p className="mt-5 text-lg text-slate-200 sm:text-xl">
        Sem mensalidades e sem custos extras.
      </p>
      <p className="mt-3 text-lg text-slate-200 sm:text-xl">
        Seu negócio merece um site só dele!
      </p>

      <div className="mt-5 text-3xl" aria-hidden="true">🚀</div>

      <motion.button
        type="button"
        onClick={() => onRequestWhatsApp('Interesse inicial KRYA')}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: .98 }}
        transition={{ duration: .16, ease: CINEMATIC_EASE }}
        className="mt-12 inline-flex min-h-[68px] w-full max-w-[560px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#34e879] to-[#19c964] px-8 py-5 text-lg font-bold text-[#052313] shadow-[0_16px_42px_-12px_rgba(34,197,94,.45)] hover:brightness-105 sm:text-xl"
      >
        <MessageCircle className="h-7 w-7" />
        <span>Quero meu site</span>
      </motion.button>
    </div>
  </section>
);
