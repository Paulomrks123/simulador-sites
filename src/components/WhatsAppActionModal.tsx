import React, { useMemo, useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getActiveWhatsAppNumber, buildWhatsAppUrl } from '../config/krya';
import { CINEMATIC_EASE } from './CinematicMotion';

interface WhatsAppActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  companyName: string;
  categoryName: string;
  modelLabel: string;
}

export const WhatsAppActionModal: React.FC<WhatsAppActionModalProps> = ({
  isOpen, onClose, companyName, categoryName, modelLabel,
}) => {
  const [contactName, setContactName] = useState('');
  const activeNumber = useMemo(() => getActiveWhatsAppNumber(), []);
  const hasRequiredBusinessData = Boolean(companyName.trim() && categoryName.trim());
  const message = [
    'Olá! Gostei do modelo de site apresentado na KRYA.',
    `Nome do cliente: ${contactName.trim()}`,
    `Nome da empresa: ${companyName.trim()}`,
    `Nicho escolhido: ${categoryName.trim()}`,
    `Modelo escolhido: ${modelLabel.trim()}`,
    'Gostaria de solicitar a criação do meu site personalizado.',
  ].join('\n');
  const whatsappUrl = contactName.trim() && hasRequiredBusinessData
    ? buildWhatsAppUrl(activeNumber, message)
    : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: .2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog" aria-modal="true" aria-label="Enviar mensagem para a KRYA"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: .96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: .96, y: 8 }}
            transition={{ duration: .24, ease: CINEMATIC_EASE }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-600/60 bg-[#1e293b] text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,.55)]"
          >
            <div className="flex items-center justify-between px-5 pb-2 pt-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#a9c5f2]">KRYA · PERSONALIZAÇÃO DE SITE</p>
                <h3 className="mt-1 text-lg font-semibold text-white">Qual é o seu nome?</h3>
              </div>
              <button type="button" onClick={onClose} aria-label="Fechar" className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form
              className="space-y-4 px-5 pb-5 pt-3"
              onSubmit={(event) => {
                event.preventDefault();
                if (whatsappUrl) window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
              }}
            >
              <div className="space-y-2">
                <label htmlFor="krya-contact-name" className="block text-sm font-medium text-slate-100">Seu nome</label>
                <input
                  id="krya-contact-name"
                  autoFocus
                  required
                  value={contactName}
                  onChange={(event) => setContactName(event.target.value)}
                  placeholder="Digite somente seu nome"
                  aria-label="Seu nome"
                  maxLength={80}
                  className="min-h-12 w-full rounded-xl border border-slate-500/50 bg-[#111c2e] px-4 py-3 text-base text-white outline-none placeholder:text-slate-400 focus:border-[#8fb5ef] focus:ring-2 focus:ring-[#8fb5ef]/20"
                />
                <p className="text-xs text-slate-300">Empresa, nicho e modelo serão incluídos automaticamente na mensagem.</p>
                {!hasRequiredBusinessData && (
                  <p className="text-xs text-amber-300">Volte e informe o nome da empresa e escolha um nicho antes de enviar.</p>
                )}
              </div>
              {activeNumber ? (
                <button
                  type="submit"
                  disabled={!contactName.trim() || !hasRequiredBusinessData}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#34e879] to-[#19c964] px-5 py-3 text-sm font-bold text-[#052313] shadow-[0_10px_28px_-8px_rgba(34,197,94,.35)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Enviar direto para o WhatsApp</span>
                </button>
              ) : (
                <p className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-sm text-amber-100">
                  O WhatsApp da KRYA ainda não está configurado.
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
