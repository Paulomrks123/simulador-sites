import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Brain,
  Apple,
  PenTool,
  Mic,
  Scale,
  Building2,
  Compass,
  Sparkles,
  Gem,
  ArrowRight,
  ChevronDown,
  Check,
  MessageCircle,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CATEGORY_REGISTRY } from '../data/categoryRegistry';
import { CategoryId } from '../types/simulator';
import {
  getActiveWhatsAppNumber,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from '../config/krya';
import {
  AtmosphericBackdrop,
  CINEMATIC_EASE,
  HeroDepthStage,
  HeroEntrance,
  HeroParallaxLayer,
  Interactive3DStage,
  KineticHeadline,
  ScrollProgressHorizon,
} from '../components/CinematicMotion';

interface HomeSetupProps {
  companyName: string;
  onCompanyNameChange: (name: string) => void;
  companyAddress: string;
  onCompanyAddressChange: (addr: string) => void;
  selectedCategoryId: CategoryId | null;
  onSelectCategory: (id: CategoryId) => void;
  onRequestWhatsApp: () => void;
  isLoadingCategory: boolean;
}

const CATEGORY_ICONS: Record<CategoryId, React.ReactNode> = {
  fisioterapia: <Activity className="w-4 h-4" />,
  psicologia: <Brain className="w-4 h-4" />,
  nutricao: <Apple className="w-4 h-4" />,
  tatuagem: <PenTool className="w-4 h-4" />,
  fonoaudiologia: <Mic className="w-4 h-4" />,
  advocacia: <Scale className="w-4 h-4" />,
  hoteis: <Building2 className="w-4 h-4" />,
  turismo: <Compass className="w-4 h-4" />,
  odontologia: <Sparkles className="w-4 h-4" />,
  'nail-designer': <Gem className="w-4 h-4" />,
};

export const HomeSetup: React.FC<HomeSetupProps> = ({
  companyName,
  onCompanyNameChange,
  companyAddress,
  onCompanyAddressChange,
  selectedCategoryId,
  onSelectCategory,
  onRequestWhatsApp,
  isLoadingCategory,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const nicheBoxRef = useRef<HTMLDivElement>(null);

  const [draftCategoryId, setDraftCategoryId] = useState<CategoryId | null>(
    selectedCategoryId
  );
  const [nicheOpen, setNicheOpen] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [nicheError, setNicheError] = useState(false);

  const selectedEntry = CATEGORY_REGISTRY.find((c) => c.id === draftCategoryId) || null;
  const activePhone = getActiveWhatsAppNumber();
  const directWhatsAppUrl = buildWhatsAppUrl(
    activePhone,
    buildWhatsAppMessage(
      companyName,
      selectedEntry?.name || 'Ainda não escolhido',
      'Interesse inicial KRYA'
    )
  );

  useEffect(() => {
    if (!nicheOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (nicheBoxRef.current && !nicheBoxRef.current.contains(e.target as Node)) {
        setNicheOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNicheOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [nicheOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim()) {
      setNameError(true);
      inputRef.current?.focus();
      return;
    }
    setNameError(false);

    if (!draftCategoryId) {
      setNicheError(true);
      setNicheOpen(true);
      return;
    }
    setNicheError(false);
    onSelectCategory(draftCategoryId);
  };

  return (
    <div className="min-h-screen bg-[#070705] text-[#F5EFE3] flex flex-col relative overflow-x-clip">
      <ScrollProgressHorizon
        accentGradient="linear-gradient(90deg, #D98A2B, #E5C76B, #3B82F6)"
      />
      <AtmosphericBackdrop
        primaryGlow="rgba(217, 138, 43, 0.16)"
        secondaryGlow="rgba(212, 175, 55, 0.12)"
      />

      {/* Clean Single-Row Brand Header */}
      <header className="relative z-30 border-b border-white/[0.08] bg-[#070705]/85 backdrop-blur-xl sticky top-0">
        <div className="max-w-[1440px] mx-auto krya-safe-px h-14 sm:h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-gradient-to-br from-[#F0D57E] via-[#D4AF37] to-[#8F6C1A] text-[#070705] font-bold text-xs tracking-tighter shadow-md shadow-[#D4AF37]/20">
              K
            </span>
            <span
              className="text-base font-bold tracking-[0.18em] text-[#FAF5EB]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              KRYA
            </span>
          </div>

          <span className="text-[11px] sm:text-xs text-[#A89E89] whitespace-nowrap shrink-0">
            Simulador de Sites
          </span>
        </div>
      </header>

      {/* Single-Page Centered Hero + Setup Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center">
        <HeroDepthStage
          stageRef={heroRef}
          className="relative w-full max-w-[1440px] mx-auto krya-safe-px py-8 sm:py-12 lg:py-14 flex flex-col items-center"
        >
          {/* Plane 1 & 2: Subtle 5-plane ambient radial depth behind center stack */}
          <HeroParallaxLayer
            heroRef={heroRef}
            depthSpeed={-85}
            cursorFactor={-12}
            className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 w-[300px] sm:w-[540px] h-[320px] rounded-full opacity-30 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(229, 154, 56, 0.28) 0%, rgba(212, 175, 55, 0.14) 45%, transparent 72%)',
            }}
          />
          <HeroParallaxLayer
            heroRef={heroRef}
            depthSpeed={-45}
            xDepth={-10}
            cursorFactor={-18}
            className="hidden md:block pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full border border-[#D4AF37]/[0.08]"
          />

          {/* Plane 3: Centered Editorial Headline & Warm Amber Subtitle */}
          <HeroParallaxLayer
            heroRef={heroRef}
            depthSpeed={-18}
            cursorFactor={7}
            className="relative z-10 text-center max-w-xl mx-auto space-y-3 sm:space-y-3.5 mb-7 sm:mb-8"
          >
            <motion.div
              className="relative isolate"
              animate={reduceMotion ? undefined : {
                filter: ['drop-shadow(0 0 0px rgba(229,154,56,0))', 'drop-shadow(0 0 18px rgba(229,154,56,.18))', 'drop-shadow(0 0 0px rgba(229,154,56,0))'],
              }}
              transition={reduceMotion ? { duration: 0 } : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-8 top-1/2 -z-10 h-20 -translate-y-1/2 rounded-full blur-3xl"
                style={{ background: 'radial-gradient(ellipse, rgba(229,154,56,.18) 0%, rgba(212,175,55,.07) 42%, transparent 72%)' }}
                animate={reduceMotion ? undefined : { opacity: [.28, .72, .28], scale: [.92, 1.08, .92] }}
                transition={reduceMotion ? { duration: 0 } : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <KineticHeadline
                text="Seu próximo site começa aqui."
                as="h1"
                delay={0.04}
                className="relative font-semibold tracking-tight leading-[1.06] text-[#F5EFE3] max-w-md mx-auto"
                style={{
                  fontFamily: 'var(--font-serif-editorial)',
                  fontSize: 'clamp(2.15rem, 5vw, 3.65rem)',
                }}
              />
              <motion.span
                aria-hidden="true"
                className="mx-auto mt-3 block h-px w-24 sm:w-32"
                style={{ background: 'linear-gradient(90deg, transparent, #E5A044, #F7D98B, #E5A044, transparent)' }}
                initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={reduceMotion ? undefined : { scaleX: [0, 1, 1], opacity: [0, .9, .55] }}
                transition={reduceMotion ? { duration: 0 } : { duration: 1.25, delay: .55, ease: CINEMATIC_EASE }}
              />
            </motion.div>

            <HeroEntrance delay={0.14}>
              <p
                className="text-base sm:text-xl font-semibold leading-snug text-[#E59228] max-w-lg mx-auto"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Veja como sua empresa pode se apresentar na internet com três sites profissionais já prontos.
              </p>
            </HeroEntrance>
          </HeroParallaxLayer>

          {/* Plane 4 & 5: Centered Single-Page Interactive Setup Card */}
          <HeroParallaxLayer
            heroRef={heroRef}
            depthSpeed={16}
            cursorFactor={12}
            className="relative z-20 w-full max-w-[460px] sm:max-w-[500px] mx-auto"
          >
            <HeroEntrance delay={0.22} withBlur={false}>
              <Interactive3DStage intensity={2.2} glowColor="rgba(229, 199, 107, 0.14)">
                <form
                  onSubmit={handleSubmit}
                  className="relative rounded-[22px] bg-gradient-to-b from-[#131310]/95 to-[#0B0B09]/98 backdrop-blur-xl border border-[#C7B284]/25 p-5 sm:p-7 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] space-y-4"
                >
                  {/* Top Golden Rim Hairline */}
                  <div
                    className="pointer-events-none absolute inset-x-6 top-0 h-px"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(229, 199, 107, 0.72), transparent)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Card Kicker Row */}
                  <div className="flex items-center justify-between gap-2 pb-1 text-[11px] tracking-[0.16em] text-[#A89E89]">
                    <span className="font-medium uppercase">Comece por aqui</span>
                    <span className="font-mono tabular-nums">01 / 02</span>
                  </div>

                  {/* Field 1: Company Name */}
                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="krya-company-input"
                      className="block text-[13px] font-medium text-[#E5DEC9]"
                    >
                      Qual é o nome da sua empresa?
                    </label>
                    <input
                      ref={inputRef}
                      id="krya-company-input"
                      type="text"
                      value={companyName}
                      onChange={(e) => {
                        onCompanyNameChange(e.target.value);
                        if (e.target.value.trim()) setNameError(false);
                      }}
                      placeholder="Digite o nome da sua empresa."
                      maxLength={60}
                      autoFocus
                      className={`w-full min-h-[48px] px-3.5 sm:px-4 py-3 rounded-xl bg-[#070706] border text-base text-[#FAF5EB] placeholder:text-[#787163] outline-none transition-all ${
                        nameError
                          ? 'border-amber-400 ring-2 ring-amber-400/25'
                          : 'border-white/[0.12] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20'
                      }`}
                    />
                    {nameError && (
                      <p className="text-xs text-amber-300">
                        Informe o nome da sua empresa para visualizar os 3 sites.
                      </p>
                    )}
                  </div>

                  {/* Field 2: Optional Address (feeds Fictitious Map inside sites) */}
                  <div className="space-y-1.5 text-left">
                    <label
                      htmlFor="krya-address-input"
                      className="block text-[13px] font-medium text-[#E5DEC9]"
                    >
                      Endereço da empresa <span className="text-[#8E8573] font-normal">(opcional)</span>
                    </label>
                    <input
                      id="krya-address-input"
                      type="text"
                      value={companyAddress}
                      onChange={(e) => onCompanyAddressChange(e.target.value)}
                      placeholder="Ex.: Rua das Flores, 123"
                      maxLength={80}
                      className="w-full min-h-[48px] px-3.5 sm:px-4 py-3 rounded-xl bg-[#070706] border border-white/[0.12] text-base text-[#FAF5EB] placeholder:text-[#787163] outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 transition-all"
                    />
                  </div>

                  {/* Field 3: Interactive Niche Selector (opens list on click) */}
                  <div ref={nicheBoxRef} className="space-y-1.5 text-left relative">
                    <label className="block text-[13px] font-medium text-[#E5DEC9]">
                      Nicho do negócio
                    </label>

                    <button
                      type="button"
                      onClick={() => setNicheOpen((prev) => !prev)}
                      aria-haspopup="listbox"
                      aria-expanded={nicheOpen}
                      className={`w-full min-h-[48px] px-3.5 sm:px-4 py-3 rounded-xl bg-[#070706] border flex items-center justify-between gap-3 text-left transition-all ${
                        nicheError
                          ? 'border-amber-400 ring-2 ring-amber-400/25'
                          : nicheOpen
                          ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/20'
                          : 'border-white/[0.12] hover:border-white/25'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        {selectedEntry ? (
                          <>
                            <span className="text-[#E5C76B] shrink-0">
                              {CATEGORY_ICONS[selectedEntry.id]}
                            </span>
                            <span className="text-base text-[#FAF5EB] font-medium truncate">
                              {selectedEntry.name}
                            </span>
                          </>
                        ) : (
                          <span className="text-base text-[#787163] truncate">
                            Clique para escolher o nicho
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#C7B284] shrink-0 transition-transform duration-200 ${
                          nicheOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {nicheError && (
                      <p className="text-xs text-amber-300">
                        Escolha um dos 10 nichos abaixo para abrir os 3 sites prontos.
                      </p>
                    )}

                    {/* Expanding 10-Niche Selector Drawer */}
                    <AnimatePresence>
                      {nicheOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.985 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.985 }}
                          transition={{ duration: 0.18, ease: CINEMATIC_EASE }}
                          role="listbox"
                          aria-label="Escolher nicho do negócio"
                          className="mt-2 rounded-xl bg-[#0C0C0A] border border-[#C7B284]/30 shadow-2xl overflow-hidden max-h-[280px] overflow-y-auto krya-scrollbar divide-y divide-white/[0.06]"
                        >
                          {CATEGORY_REGISTRY.map((cat) => {
                            const active = draftCategoryId === cat.id;
                            return (
                              <button
                                key={cat.id}
                                type="button"
                                role="option"
                                aria-selected={active}
                                onClick={() => {
                                  setDraftCategoryId(cat.id);
                                  setNicheError(false);
                                  setNicheOpen(false);
                                }}
                                className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors min-h-[44px] ${
                                  active
                                    ? 'bg-[#D4AF37]/15 text-[#FAF5EB]'
                                    : 'hover:bg-white/[0.05] text-[#DED6C3]'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <span className="text-[#E5C76B] shrink-0">
                                    {CATEGORY_ICONS[cat.id]}
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-sm font-medium truncate">
                                      {cat.name}
                                    </span>
                                    <span className="block text-[11px] text-[#8E8573] truncate">
                                      {cat.shortDescriptor}
                                    </span>
                                  </span>
                                </span>
                                {active && <Check className="w-4 h-4 text-[#E5C76B] shrink-0" />}
                              </button>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Primary Deep Metallic Glossy CTA */}
                  <div className="pt-1 space-y-3">
                    <motion.button
                      type="submit"
                      disabled={isLoadingCategory}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.15, ease: CINEMATIC_EASE }}
                      className="krya-metallic-cta w-full min-h-[52px] px-5 py-3.5 rounded-2xl border border-[#6E97E0]/45 text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2.5 shadow-[0_14px_34px_-10px_rgba(37,99,235,0.45)]"
                      style={{
                        background:
                          'linear-gradient(180deg, #2B4C88 0%, #16305E 52%, #0D1E3F 100%)',
                      }}
                    >
                      <span>Ver 3 sites prontos</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </motion.button>

                    <div className="flex items-center justify-center gap-1.5 text-xs text-[#A89E89]">
                      <Check className="w-3.5 h-3.5 text-[#C7B284] shrink-0" />
                      <span>Grátis para experimentar · Sem cadastro</span>
                    </div>
                  </div>

                  {/* Secondary WhatsApp Shortcut */}
                  <div className="pt-2 space-y-3.5 text-center">
                    <div className="flex items-center gap-3 text-xs text-[#7D7566]">
                      <span className="flex-1 h-px bg-white/10" aria-hidden="true" />
                      <span>Prefere uma mãozinha?</span>
                      <span className="flex-1 h-px bg-white/10" aria-hidden="true" />
                    </div>

                    {directWhatsAppUrl ? (
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="krya-metallic-cta w-full sm:w-auto min-w-[210px] min-h-[46px] px-6 py-2.5 rounded-full bg-gradient-to-r from-[#34EA80] to-[#1EC860] text-[#051F0E] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_-8px_rgba(34,197,94,0.45)]"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Falar no WhatsApp</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onRequestWhatsApp}
                        className="krya-metallic-cta w-full sm:w-auto min-w-[210px] min-h-[46px] px-6 py-2.5 rounded-full bg-gradient-to-r from-[#34EA80] to-[#1EC860] text-[#051F0E] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_-8px_rgba(34,197,94,0.45)]"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" />
                        <span>Falar no WhatsApp</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    )}

                    <p className="text-[11px] text-[#7D7566] leading-relaxed">
                      Deixe seus dados e visualize seus modelos ou fale pelo WhatsApp.
                    </p>
                  </div>
                </form>
              </Interactive3DStage>
            </HeroEntrance>
          </HeroParallaxLayer>
        </HeroDepthStage>
      </main>

      <footer className="relative z-10 isolate overflow-hidden border-t border-white/[0.08] bg-[#070A10] py-8 krya-safe-px krya-safe-pb">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-px h-16 sm:h-20 overflow-hidden">
          <motion.svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-[110%]"
            animate={reduceMotion ? undefined : { x: ['-2%', '0%', '-2%'] }}
            transition={reduceMotion ? { duration: 0 } : { duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M0 48 C150 8 260 8 390 45 S640 94 790 46 S1080 4 1220 42 S1370 68 1440 38 L1440 120 L0 120Z" fill="#10213A" opacity=".9" />
          </motion.svg>
          <motion.svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-[112%]"
            animate={reduceMotion ? undefined : { x: ['0%', '-2.5%', '0%'] }}
            transition={reduceMotion ? { duration: 0 } : { duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M0 68 C170 110 270 12 430 50 S680 112 850 62 S1100 12 1260 58 S1390 82 1440 56 L1440 120 L0 120Z" fill="#070A10" />
          </motion.svg>
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 pt-8 text-xs text-[#7D7566] text-center sm:text-left">
          <span>KRYA Site Simulator · Demonstrações comerciais prontas</span>
          <span>10 nichos · 30 sites completos personalizados</span>
        </div>
      </footer>
    </div>
  );
};
