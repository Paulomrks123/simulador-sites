import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ChevronDown,
  ArrowUpRight,
  ZoomIn,
  MapPin,
  Clock,
  MessageSquare,
  Plus,
  Minus,
  LocateFixed,
  Navigation,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FaqItem, GalleryItem, ModelPalette, SiteModelData } from '../types/simulator';
import { VisualPlate } from '../components/VisualPlate';
import {
  CINEMATIC_EASE,
  CinematicReveal,
  Interactive3DStage,
} from '../components/CinematicMotion';

interface DemoInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyName: string;
  actionLabel: string;
  serviceName?: string | undefined;
  palette: ModelPalette;
  onRequestKryaSite: () => void;
}

export const DemoInquiryModal: React.FC<DemoInquiryModalProps> = ({
  isOpen,
  onClose,
  companyName,
  actionLabel,
  serviceName,
  palette,
  onRequestKryaSite,
}) => {
  const [visitorName, setVisitorName] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setVisitorName('');
    setContactInput('');
    setNotes('');
    onClose();
  };

  const btnTextOnAccent = palette.isDarkPage ? '#111215' : '#FFFFFF';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Simulação de contato para ${companyName}`}
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: CINEMATIC_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl p-5 sm:p-6 shadow-2xl border max-h-[90vh] overflow-y-auto"
            style={{
              backgroundColor: palette.surfaceBg,
              color: palette.textPrimary,
              borderColor: palette.borderSubtle,
            }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs font-medium tracking-wide" style={{ color: palette.accentText }}>
                  Atendimento demonstrativo · {companyName}
                </p>
                <h3 className="text-lg font-semibold mt-1">{actionLabel}</h3>
                {serviceName && (
                  <p className="text-sm mt-0.5" style={{ color: palette.textSecondary }}>
                    Interesse: {serviceName}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="p-2 rounded-lg transition-opacity hover:opacity-75 focus-visible:outline-2 min-h-[40px] min-w-[40px] flex items-center justify-center"
                style={{ color: palette.textMuted }}
                aria-label="Fechar janela"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-4 space-y-4">
                <div
                  className="p-4 rounded-xl border flex items-start gap-3"
                  style={{
                    backgroundColor: palette.accentSoftBg,
                    borderColor: palette.accentBorder,
                  }}
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: palette.accentText }} />
                  <div className="text-sm leading-relaxed">
                    <p className="font-semibold">Solicitação registrada na demonstração.</p>
                    <p className="mt-1" style={{ color: palette.textSecondary }}>
                      No site oficial da <strong>{companyName}</strong>, este contato será encaminhado diretamente para o canal oficial da empresa.
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      resetAndClose();
                      onRequestKryaSite();
                    }}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ backgroundColor: palette.accentBg, color: btnTextOnAccent }}
                  >
                    <span>QUERO MEU SITE</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium border transition-opacity hover:opacity-80"
                    style={{ borderColor: palette.borderSubtle, color: palette.textSecondary }}
                  >
                    Voltar ao site
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <p className="text-xs leading-relaxed" style={{ color: palette.textMuted }}>
                  Demonstração do formulário de atendimento para visitantes do site da {companyName}.
                </p>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: palette.textSecondary }}>
                    Seu nome
                  </label>
                  <input
                    type="text"
                    required
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="Ex.: Mariana Silva"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm outline-none focus:ring-2"
                    style={{
                      backgroundColor: palette.pageBg,
                      borderColor: palette.borderSubtle,
                      color: palette.textPrimary,
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: palette.textSecondary }}>
                    WhatsApp ou e-mail
                  </label>
                  <input
                    type="text"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder="Contato ilustrativo"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm outline-none focus:ring-2"
                    style={{
                      backgroundColor: palette.pageBg,
                      borderColor: palette.borderSubtle,
                      color: palette.textPrimary,
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: palette.textSecondary }}>
                    Mensagem
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Gostaria de consultar horários disponíveis."
                    className="w-full px-3.5 py-2 rounded-lg border text-sm outline-none resize-none focus:ring-2"
                    style={{
                      backgroundColor: palette.pageBg,
                      borderColor: palette.borderSubtle,
                      color: palette.textPrimary,
                    }}
                  />
                </div>
                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium border"
                    style={{ borderColor: palette.borderSubtle, color: palette.textSecondary }}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="min-h-[42px] px-5 py-2 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ backgroundColor: palette.accentBg, color: btnTextOnAccent }}
                  >
                    Enviar solicitação
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface IllustrativeMapModuleProps {
  companyName: string;
  locationLabel: string;
  scheduleLabel: string;
  palette: ModelPalette;
  variant: 'moderno' | 'premium' | 'minimalista';
}

export const IllustrativeMapModule: React.FC<IllustrativeMapModuleProps> = ({
  companyName,
  locationLabel,
  scheduleLabel,
  palette,
  variant,
}) => {
  const [zoom, setZoom] = useState(1);
  const [mapMode, setMapMode] = useState<'mapa' | 'rotas'>('mapa');
  const [routeOpened, setRouteOpened] = useState(false);

  const isDarkMap = palette.isDarkPage || variant === 'premium';
  const mapBg = isDarkMap ? '#0B1220' : '#EFF3F8';
  const roadMajor = isDarkMap ? 'rgba(255,255,255,0.16)' : 'rgba(15,23,42,0.16)';
  const roadMinor = isDarkMap ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.07)';
  const blockFill = isDarkMap ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.75)';
  const radiusClass =
    variant === 'moderno'
      ? 'rounded-2xl'
      : variant === 'minimalista'
      ? 'rounded-xl'
      : 'rounded-none';

  return (
    <Interactive3DStage intensity={2} glowColor={`${palette.accentBg}18`}>
      <div
        className={`relative overflow-hidden border ${radiusClass}`}
        style={{
          backgroundColor: mapBg,
          borderColor: palette.borderSubtle,
        }}
      >
        {/* Top Map Header Controls */}
        <div
          className="relative z-10 px-3.5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2"
          style={{
            backgroundColor: isDarkMap ? 'rgba(11,18,32,0.88)' : 'rgba(255,255,255,0.9)',
            borderColor: palette.borderSubtle,
          }}
        >
          <div className="flex items-center gap-1 p-0.5 rounded-lg border" style={{ borderColor: palette.borderSubtle }}>
            <button
              type="button"
              onClick={() => setMapMode('mapa')}
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors min-h-[30px]"
              style={{
                backgroundColor: mapMode === 'mapa' ? palette.accentBg : 'transparent',
                color:
                  mapMode === 'mapa'
                    ? palette.isDarkPage
                      ? '#111215'
                      : '#FFFFFF'
                    : isDarkMap
                    ? '#CBD5E1'
                    : '#475569',
              }}
            >
              Mapa
            </button>
            <button
              type="button"
              onClick={() => setMapMode('rotas')}
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors min-h-[30px]"
              style={{
                backgroundColor: mapMode === 'rotas' ? palette.accentBg : 'transparent',
                color:
                  mapMode === 'rotas'
                    ? palette.isDarkPage
                      ? '#111215'
                      : '#FFFFFF'
                    : isDarkMap
                    ? '#CBD5E1'
                    : '#475569',
              }}
            >
              Rotas
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              className="p-1.5 rounded-md border min-h-[30px] min-w-[30px] flex items-center justify-center transition-opacity hover:opacity-80"
              style={{
                borderColor: palette.borderSubtle,
                color: isDarkMap ? '#E2E8F0' : '#1E293B',
              }}
              aria-label="Reduzir zoom do mapa"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="p-1.5 rounded-md border min-h-[30px] min-w-[30px] flex items-center justify-center transition-opacity hover:opacity-80"
              style={{
                borderColor: palette.borderSubtle,
                color: isDarkMap ? '#E2E8F0' : '#1E293B',
              }}
              aria-label="Centralizar localização"
            >
              <LocateFixed className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
              className="p-1.5 rounded-md border min-h-[30px] min-w-[30px] flex items-center justify-center transition-opacity hover:opacity-80"
              style={{
                borderColor: palette.borderSubtle,
                color: isDarkMap ? '#E2E8F0' : '#1E293B',
              }}
              aria-label="Aumentar zoom do mapa"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Stylized Vector Architectural Map Surface */}
        <div className="relative h-48 @3xl:h-52 w-full overflow-hidden">
          <div
            className="w-full h-full transition-transform duration-300 ease-out origin-center"
            style={{ transform: `scale(${zoom})` }}
          >
            <svg
              viewBox="0 0 640 280"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full block"
              aria-hidden="true"
            >
              {/* Urban grid blocks */}
              <g fill={blockFill}>
                <rect x="28" y="24" width="118" height="72" rx="6" />
                <rect x="174" y="20" width="142" height="76" rx="6" />
                <rect x="348" y="26" width="128" height="70" rx="6" />
                <rect x="502" y="20" width="110" height="76" rx="6" />
                <rect x="32" y="128" width="112" height="68" rx="6" />
                <rect x="176" y="132" width="140" height="64" rx="6" />
                <rect x="350" y="126" width="126" height="72" rx="6" />
                <rect x="504" y="132" width="108" height="66" rx="6" />
                <rect x="44" y="218" width="210" height="44" rx="6" />
                <rect x="310" y="218" width="240" height="44" rx="6" />
              </g>

              {/* Secondary streets */}
              <g stroke={roadMinor} strokeWidth="2" fill="none">
                <line x1="0" y1="60" x2="640" y2="60" />
                <line x1="0" y1="164" x2="640" y2="164" />
                <line x1="88" y1="0" x2="88" y2="280" />
                <line x1="248" y1="0" x2="248" y2="280" />
                <line x1="412" y1="0" x2="412" y2="280" />
                <line x1="556" y1="0" x2="556" y2="280" />
              </g>

              {/* Major Avenues */}
              <g stroke={roadMajor} strokeWidth="6" fill="none" strokeLinecap="round">
                <path d="M-20 112 Q220 104 320 118 T660 108" />
                <path d="M-20 208 L660 202" />
                <path d="M158 -10 L166 290" />
                <path d="M332 -10 C338 95 326 175 336 290" />
                <path d="M488 -10 L482 290" />
              </g>

              {/* Active Simulated Access Route when Rotas mode selected */}
              {mapMode === 'rotas' && (
                <g>
                  <path
                    d="M44 206 L162 206 L162 114 L320 118"
                    fill="none"
                    stroke={palette.accentBg}
                    strokeWidth="4"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                  />
                  <circle cx="44" cy="206" r="6" fill={palette.accentBg} />
                </g>
              )}

              {/* Concentric coordinate halo around pin */}
              <circle
                cx="320"
                cy="118"
                r="42"
                fill={palette.accentBg}
                fillOpacity="0.14"
              />
              <circle
                cx="320"
                cy="118"
                r="22"
                fill={palette.accentBg}
                fillOpacity="0.24"
              />
            </svg>
          </div>

          {/* Center Company Pin Label */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="-translate-y-4 flex flex-col items-center">
              <div
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold shadow-lg border max-w-[190px] truncate"
                style={{
                  backgroundColor: isDarkMap ? '#070B14' : '#FFFFFF',
                  color: isDarkMap ? '#F8FAFC' : '#0F172A',
                  borderColor: palette.accentBg,
                }}
              >
                {companyName}
              </div>
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shadow-lg mt-1 border-2 border-white"
                style={{
                  backgroundColor: palette.accentBg,
                  color: palette.isDarkPage ? '#111215' : '#FFFFFF',
                }}
              >
                <MapPin className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Illustrative Address & Route Bar */}
        <div
          className="px-3.5 py-3 border-t flex flex-col min-[420px]:flex-row items-start min-[420px]:items-center justify-between gap-2.5 text-xs"
          style={{
            backgroundColor: isDarkMap ? 'rgba(11,18,32,0.92)' : 'rgba(255,255,255,0.94)',
            borderColor: palette.borderSubtle,
            color: isDarkMap ? '#CBD5E1' : '#334155',
          }}
        >
          <div className="min-w-0">
            <p className="font-semibold truncate" style={{ color: isDarkMap ? '#F8FAFC' : '#0F172A' }}>
              {locationLabel}
            </p>
            <p className="text-[11px] opacity-80 truncate mt-0.5">
              {mapMode === 'rotas'
                ? `Acesso ilustrativo · ${scheduleLabel}`
                : 'Mapa ilustrativo integrado · Demonstração'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setRouteOpened((v) => !v)}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border text-[11px] font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
            style={{
              borderColor: palette.accentBg,
              color: isDarkMap ? '#F8FAFC' : palette.accentText,
            }}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>{routeOpened ? 'Ocultar rota' : 'Ver rota ilustrativa'}</span>
          </button>
        </div>

        <AnimatePresence>
          {routeOpened && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
              className="px-3.5 py-2.5 border-t text-[11px] leading-relaxed"
              style={{
                backgroundColor: palette.accentSoftBg,
                borderColor: palette.accentBorder,
                color: isDarkMap ? '#E2E8F0' : '#1E293B',
              }}
            >
              No site oficial da <strong>{companyName}</strong>, este bloco se conecta diretamente ao endereço real no Google Maps para navegação em 1 clique.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Interactive3DStage>
  );
};

interface InlineContactSectionProps {
  id: string;
  companyName: string;
  model: SiteModelData;
  variant: 'moderno' | 'premium' | 'minimalista';
}

export const InlineContactSection: React.FC<InlineContactSectionProps> = ({
  id,
  companyName,
  model,
  variant,
}) => {
  const { palette } = model;
  const [name, setName] = useState('');
  const [channel, setChannel] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSent(true);
  };

  const btnTextOnAccent = palette.isDarkPage ? '#111215' : '#FFFFFF';
  const headingFont =
    variant === 'premium' ? 'var(--font-serif-editorial)' : 'var(--font-display)';

  return (
    <section
      id={id}
      className="py-12 @3xl:py-20 px-4 @3xl:px-8 border-t"
      style={{
        backgroundColor: variant === 'minimalista' ? palette.pageBg : palette.surfaceBg,
        borderColor: palette.borderSubtle,
      }}
    >
      <CinematicReveal className="max-w-6xl mx-auto grid grid-cols-1 @5xl:grid-cols-12 gap-8 @5xl:gap-12 items-start">
        <div className="@5xl:col-span-5 space-y-5">
          <div>
            <p className="text-xs font-semibold tracking-wide" style={{ color: palette.accentText }}>
              Contato & Localização · {companyName}
            </p>
            <h2
              className="font-bold tracking-tight mt-1.5 leading-snug"
              style={{
                fontFamily: headingFont,
                fontSize: 'clamp(1.35rem, 2.5cqw, 2rem)',
              }}
            >
              {model.closingSection.headline}
            </h2>
            <p className="text-sm @3xl:text-base mt-2.5 leading-relaxed" style={{ color: palette.textSecondary }}>
              {model.closingSection.description}
            </p>
          </div>

          <div
            className="pt-4 border-t space-y-3 text-xs @3xl:text-sm"
            style={{ borderColor: palette.borderSubtle, color: palette.textSecondary }}
          >
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: palette.accentText }} />
              <span>{model.footer.illustrativeContact.locationLabel}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: palette.accentText }} />
              <span>{model.footer.illustrativeContact.scheduleLabel}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <MessageSquare className="w-4 h-4 shrink-0 mt-0.5" style={{ color: palette.accentText }} />
              <span>{model.footer.illustrativeContact.channelLabel}</span>
            </div>
          </div>

          <IllustrativeMapModule
            companyName={companyName}
            locationLabel={model.footer.illustrativeContact.locationLabel}
            scheduleLabel={model.footer.illustrativeContact.scheduleLabel}
            palette={palette}
            variant={variant}
          />
        </div>

        <div
          className={`@5xl:col-span-7 p-4 @3xl:p-8 border shadow-sm ${
            variant === 'moderno'
              ? 'rounded-2xl'
              : variant === 'minimalista'
              ? 'rounded-xl'
              : 'rounded-none'
          }`}
          style={{
            backgroundColor: palette.pageBg,
            borderColor: palette.borderSubtle,
          }}
        >
          {sent ? (
            <div className="py-6 space-y-4">
              <div
                className="p-4 border rounded-xl flex items-start gap-3"
                style={{
                  backgroundColor: palette.accentSoftBg,
                  borderColor: palette.accentBorder,
                }}
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: palette.accentText }} />
                <div className="text-sm leading-relaxed">
                  <p className="font-semibold">Mensagem enviada na demonstração</p>
                  <p className="mt-1" style={{ color: palette.textSecondary }}>
                    Obrigado, {name}. No site oficial da <strong>{companyName}</strong>, esta solicitação chega diretamente ao atendimento da empresa.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setChannel('');
                  setMessage('');
                }}
                className="text-xs font-semibold underline underline-offset-4 min-h-[40px]"
                style={{ color: palette.accentText }}
              >
                Enviar outra mensagem demonstrativa
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: palette.textSecondary }}>
                    Nome completo
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm outline-none focus:ring-2"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderSubtle,
                      color: palette.textPrimary,
                    }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: palette.textSecondary }}>
                    WhatsApp ou E-mail
                  </label>
                  <input
                    type="text"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    placeholder="Contato ilustrativo"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border text-sm outline-none focus:ring-2"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      borderColor: palette.borderSubtle,
                      color: palette.textPrimary,
                    }}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5" style={{ color: palette.textSecondary }}>
                  Como a {companyName} pode ajudar?
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escreva sua dúvida ou solicitação..."
                  className="w-full px-3.5 py-2.5 rounded-lg border text-sm outline-none resize-none focus:ring-2"
                  style={{
                    backgroundColor: palette.surfaceBg,
                    borderColor: palette.borderSubtle,
                    color: palette.textPrimary,
                  }}
                />
              </div>
              <button
                type="submit"
                className={`krya-metallic-cta w-full @3xl:w-auto max-w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 @3xl:px-6 py-3 text-[13px] @3xl:text-sm font-semibold text-center whitespace-normal min-[360px]:whitespace-nowrap transition-all hover:opacity-90 active:scale-[0.985] ${
                  variant === 'minimalista'
                    ? 'rounded-full'
                    : variant === 'moderno'
                    ? 'rounded-xl'
                    : 'rounded-none'
                }`}
                style={{ backgroundColor: palette.accentBg, color: btnTextOnAccent }}
              >
                <span>{model.closingSection.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </form>
          )}
        </div>
      </CinematicReveal>
    </section>
  );
};

interface GalleryLightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  companyName: string;
  palette: ModelPalette;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  item,
  onClose,
  companyName,
  palette,
}) => {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/82 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.26, ease: CINEMATIC_EASE }}
            className="w-full max-w-2xl rounded-2xl overflow-hidden border shadow-2xl"
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.borderSubtle,
              color: palette.textPrimary,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <VisualPlate
              spec={item.visual}
              aspectClassName="aspect-[16/10]"
              companyName={companyName}
              priority
            />
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h4 className="text-base font-semibold truncate">{item.title}</h4>
                <p className="text-xs sm:text-sm mt-0.5" style={{ color: palette.textSecondary }}>
                  {item.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium border shrink-0"
                style={{ borderColor: palette.borderSubtle, color: palette.textSecondary }}
              >
                Fechar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface InteractiveFaqProps {
  items: FaqItem[];
  palette: ModelPalette;
  variant?: 'boxed' | 'hairline' | undefined;
}

export const InteractiveFaq: React.FC<InteractiveFaqProps> = ({
  items,
  palette,
  variant = 'boxed',
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className={variant === 'boxed' ? 'space-y-3' : 'divide-y'} style={{ borderColor: palette.borderSubtle }}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={variant === 'boxed' ? 'rounded-xl border transition-colors' : 'py-1'}
            style={{
              backgroundColor: variant === 'boxed' ? palette.surfaceBg : 'transparent',
              borderColor: palette.borderSubtle,
            }}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full min-h-[48px] flex items-center justify-between gap-4 px-4 py-3.5 text-left font-medium text-sm @3xl:text-base transition-colors"
              style={{ color: palette.textPrimary }}
              aria-expanded={isOpen}
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                style={{ color: palette.accentText }}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
                  className="px-4 pb-4 text-sm leading-relaxed"
                  style={{ color: palette.textSecondary }}
                >
                  {item.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};

export const GalleryHoverHint: React.FC = () => (
  <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-black/60 text-white backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200">
    <ZoomIn className="w-3.5 h-3.5" />
    <span>Ampliar</span>
  </span>
);


/** Camada atmosférica de nuvens animadas para a chamada final dos sites. */
export const CloudAtmosphere: React.FC<{ palette: ModelPalette }> = ({ palette }) => (
  <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden" aria-hidden="true">
    <motion.div
      className="absolute -bottom-24 -left-[12%] h-56 w-[72%] rounded-full blur-3xl"
      style={{ background: `radial-gradient(ellipse, ${palette.accentBg}55 0%, ${palette.accentBg}18 48%, transparent 74%)` }}
      animate={{ x: [0, 34, 0], y: [0, -12, 0], scale: [1, 1.08, 1] }}
      transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute -bottom-28 -right-[10%] h-64 w-[68%] rounded-full blur-3xl"
      style={{ background: `radial-gradient(ellipse, ${palette.accentBg}48 0%, ${palette.accentBg}14 52%, transparent 76%)` }}
      animate={{ x: [0, -30, 0], y: [0, -16, 0], scale: [1.06, 1, 1.06] }}
      transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.svg
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 h-36 w-full opacity-35 sm:h-48"
      animate={{ x: [0, -22, 0] }}
      transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id="krya-cloud-gradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={palette.accentBg} stopOpacity="0.10" />
          <stop offset="100%" stopColor={palette.accentBg} stopOpacity="0.42" />
        </linearGradient>
      </defs>
      <path d="M0 180 C90 125 145 160 220 125 C300 88 365 142 430 118 C510 78 570 120 640 142 C720 168 790 104 870 124 C960 148 1005 92 1080 118 C1170 150 1240 98 1320 132 C1370 150 1405 145 1440 120 L1440 300 L0 300 Z" fill="url(#krya-cloud-gradient)" />
      <path d="M0 220 C110 175 180 205 270 174 C360 142 430 196 520 180 C620 150 700 200 790 184 C890 160 970 208 1060 184 C1160 158 1260 206 1350 178 C1390 166 1420 172 1440 164 L1440 300 L0 300 Z" fill="url(#krya-cloud-gradient)" opacity="0.7" />
    </motion.svg>
  </div>
);


/** CTA final de conversão inspirado na referência enviada: ondas, título cinético e botão WhatsApp. */
export const FinalConversionSection: React.FC<{
  onClick: () => void;
  layoutLabel: string;
}> = ({ onClick, layoutLabel }) => (
  <section className="krya-final-cta relative isolate overflow-hidden text-center px-4 sm:px-6 py-20 sm:py-24 lg:py-28" style={{ background: 'linear-gradient(180deg, #0A162B 0%, #081225 48%, #070D1B 100%)', color: '#F8FAFC' }}>
    <div className="pointer-events-none absolute inset-x-0 top-0 h-36 sm:h-48 overflow-hidden" aria-hidden="true">
      <motion.svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-[112%] opacity-95" animate={{ x: ['-2%', '0%', '-2%'] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M0 86 C125 18 210 28 330 76 S535 142 660 78 S875 22 1000 78 S1210 130 1320 72 S1400 48 1440 58 L1440 260 L0 260Z" fill="#102A50" />
      </motion.svg>
      <motion.svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-[115%] opacity-90" animate={{ x: ['0%', '-2.5%', '0%'] }} transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M0 126 C110 82 205 164 330 130 S520 70 650 126 S850 180 980 126 S1160 82 1290 130 S1390 142 1440 112 L1440 260 L0 260Z" fill="#09162B" />
      </motion.svg>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-300/20 to-transparent" />
    </div>

    <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
      <motion.p
        className="mb-8 text-base font-semibold tracking-wide text-blue-200 sm:mb-9 sm:text-xl lg:text-2xl"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.65 }}
      >
        Layout selecionado: {layoutLabel}
      </motion.p>

      <motion.h2
        className="krya-final-title mb-7 max-w-5xl text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        style={{ fontFamily: 'var(--font-serif-editorial, var(--font-display, Georgia, serif))', textWrap: 'balance', textShadow: '0 0 28px rgba(147,197,253,.10)' }}
        initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.45 }}
        animate={{ textShadow: ['0 0 18px rgba(147,197,253,.08)', '0 0 34px rgba(147,197,253,.24)', '0 0 18px rgba(147,197,253,.08)'] }}
        transition={{ opacity: { duration: 0.8 }, y: { duration: 0.8 }, filter: { duration: 0.8 }, textShadow: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } }}
      >
        Gostou desse catálogo?
      </motion.h2>

      <motion.p
        className="mb-5 max-w-4xl text-xl font-medium leading-relaxed text-orange-400 sm:text-2xl md:text-3xl lg:text-4xl"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ delay: 0.12, duration: 0.7 }}
      >
        <span className="mr-2 inline-block" aria-hidden="true">😀</span>
        Tenha um catálogo digital exclusivo, feito para valorizar sua marca, por apenas R$ 450,00.
      </motion.p>

      <motion.div
        className="mb-8 space-y-2 text-base leading-relaxed text-slate-200 sm:text-xl md:text-2xl"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ delay: 0.22, duration: 0.7 }}
      >
        <p>Sem mensalidades e sem custos extras.</p>
        <p>Seu negócio merece uma vitrine só dele!</p>
      </motion.div>

      <motion.span className="mb-8 text-4xl" aria-hidden="true" animate={{ y: [0, -9, 0], rotate: [0, -7, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>🚀</motion.span>

      <motion.button
        type="button"
        onClick={onClick}
        className="krya-final-cta-button inline-flex min-h-[76px] w-full max-w-[620px] items-center justify-center gap-4 rounded-full px-7 py-5 text-xl font-bold text-[#052014] shadow-[0_14px_38px_rgba(34,197,94,.22)] transition-all duration-300 hover:-translate-y-1 hover:brightness-105 active:scale-[.98] sm:min-h-[92px] sm:text-2xl"
        style={{ background: 'linear-gradient(110deg, #24D66B 0%, #18C964 100%)' }}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ delay: 0.3, duration: 0.65 }}
      >
        <MessageSquare className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" strokeWidth={2.2} />
        <span>Construa minha loja</span>
      </motion.button>
    </div>
  </section>
);
