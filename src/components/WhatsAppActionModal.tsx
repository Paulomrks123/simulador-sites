import React, { useState } from 'react';
import { X, MessageCircle, Copy, Check, ExternalLink, AlertCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  KRYA_CONFIG,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getActiveWhatsAppNumber,
  saveSessionWhatsAppOverride,
} from '../config/krya';
import { CINEMATIC_EASE } from './CinematicMotion';

interface WhatsAppActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyName: string;
  categoryName: string;
  modelLabel: string;
}

export const WhatsAppActionModal: React.FC<WhatsAppActionModalProps> = ({
  isOpen,
  onClose,
  companyName,
  categoryName,
  modelLabel,
}) => {
  const [activeNumber, setActiveNumber] = useState(() => getActiveWhatsAppNumber());
  const [inputNumber, setInputNumber] = useState(() => getActiveWhatsAppNumber());
  const [showTester, setShowTester] = useState(false);
  const [copied, setCopied] = useState(false);
  const [configError, setConfigError] = useState('');

  const message = buildWhatsAppMessage(companyName, categoryName, modelLabel);
  const whatsappUrl = buildWhatsAppUrl(activeNumber, message);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSaveNumber = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = saveSessionWhatsAppOverride(inputNumber);
    if (cleaned.length < 10) {
      setConfigError('Informe DDI + DDD + número com pelo menos 10 dígitos (ex.: 5511999999999).');
      return;
    }
    setConfigError('');
    setActiveNumber(cleaned);
    setShowTester(false);
  };

  const handleClearNumber = () => {
    saveSessionWhatsAppOverride('');
    setActiveNumber('');
    setInputNumber('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Solicitar criação do site via WhatsApp"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#0D1322] border border-white/15 text-slate-100 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="px-5 sm:px-6 py-5 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#D4AF37]">
                  QUERO MEU SITE · KRYA
                </p>
                <h3 className="text-lg font-semibold mt-1" style={{ fontFamily: 'var(--font-display)' }}>
                  {whatsappUrl ? 'Enviar solicitação pelo WhatsApp' : 'WhatsApp da KRYA não configurado'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {!whatsappUrl ? (
                <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <div className="text-xs leading-relaxed text-amber-100/90 space-y-1.5">
                    <p className="font-semibold text-amber-200">
                      O número oficial de WhatsApp da KRYA ainda precisa ser configurado.
                    </p>
                    <p>
                      O atendimento direto ficará disponível quando a KRYA informar seu número oficial.
                    </p>
                    {KRYA_CONFIG.allowSessionOverride && <button
                      type="button"
                      onClick={() => setShowTester((v) => !v)}
                      className="text-amber-200 underline underline-offset-2 font-medium"
                    >
                      {showTester ? 'Ocultar teste de número' : 'Informar número para testar agora'}
                    </button>}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/20 p-4 flex items-center justify-between gap-3">
                  <div className="text-xs text-emerald-100">
                    <p className="font-semibold text-emerald-200">WhatsApp configurado</p>
                    <p className="mt-0.5 font-mono text-emerald-100/80">+{activeNumber}</p>
                  </div>
                  {KRYA_CONFIG.allowSessionOverride && <button
                    type="button"
                    onClick={handleClearNumber}
                    className="text-[11px] text-slate-300 hover:text-white underline underline-offset-2"
                  >
                    Remover número de teste
                  </button>}
                </div>
              )}

              {KRYA_CONFIG.allowSessionOverride && !whatsappUrl && showTester && (
                <form onSubmit={handleSaveNumber} className="space-y-2.5 p-4 rounded-xl bg-[#070B14] border border-white/10">
                  <label className="block text-xs font-medium text-slate-300">
                    Número de WhatsApp para teste (somente dígitos com DDI e DDD)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="tel"
                      value={inputNumber}
                      onChange={(e) => setInputNumber(e.target.value)}
                      placeholder="Ex.: 5511999999999"
                      className="flex-1 min-h-[44px] px-3.5 py-2 rounded-lg bg-[#0D1322] border border-white/15 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#D4AF37]"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white whitespace-nowrap"
                    >
                      Aplicar
                    </button>
                  </div>
                  {configError && <p className="text-xs text-rose-400">{configError}</p>}
                </form>
              )}

              {/* Pre-filled message preview */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-medium text-slate-300">Mensagem preenchida para o WhatsApp</span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1.5 text-xs text-[#E5C76B] hover:underline"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiada' : 'Copiar mensagem'}</span>
                  </button>
                </div>
                <pre className="w-full rounded-xl bg-[#070B14] border border-white/10 p-3.5 text-xs text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                  {message}
                </pre>
              </div>

              <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-white/12 text-xs font-medium text-slate-300 hover:bg-white/5 transition-colors"
                >
                  Fechar
                </button>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B99228] text-[#070B14] text-xs font-bold hover:brightness-105 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Abrir no WhatsApp</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

