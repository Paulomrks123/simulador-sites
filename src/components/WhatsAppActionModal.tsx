import React, { useMemo, useState } from 'react';
import { X, MessageCircle, ExternalLink } from 'lucide-react';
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
  const message = [
    'Olá! Gostei do modelo de site apresentado na KRYA.',
    `Meu nome: ${contactName.trim() || 'Não informado'}`,
    `Nome da empresa: ${companyName.trim() || 'Minha Empresa'}`,
    `Nicho escolhido: ${categoryName || 'Ainda não escolhido'}`,
    `Modelo escolhido: ${modelLabel || 'Interesse inicial KRYA'}`,
    'Gostaria de solicitar a criação do meu site personalizado.',
  ].join('\n');
  const whatsappUrl = contactName.trim()
    ? buildWhatsAppUrl(activeNumber, message)
    : null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: .2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog" aria-modal="true" aria-label="Solicitar criação do site pelo WhatsApp"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: .96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: .96, y: 8 }}
            transition={{ duration: .24, ease: CINEMATIC_EASE }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#0D1322] text-slate-100 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#D4AF37]">QUERO MEU SITE · KRYA</p>
                <h3 className="mt-1 text-lg font-semibold">Vamos preparar sua mensagem</h3>
              </div>
              <button type="button" onClick={onClose} aria-label="Fechar" className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form
              className="space-y-5 p-5 sm:p-6"
              onSubmit={(event) => {
                event.preventDefault();
                if (whatsappUrl) window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
              }}
            >
              <div>
                <label htmlFor="krya-contact-name" className="mb-2 block text-sm font-medium text-slate-200">Seu nome</label>
                <input
                  id="krya-contact-name"
                  autoFocus
                  required
                  value={contactName}
                  onChange={(event) => setContactName(event.target.value)}
                  placeholder="Digite seu nome"
                  className="min-h-12 w-full rounded-xl border border-white/15 bg-[#070B14] px-4 py-3 text-base text-white outline-none placeholder:text-slate-500 focus:border-[#D4AF37]"
                />
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                Sua mensagem será preenchida automaticamente com a empresa, o nicho e o modelo que você escolheu.
              </p>
              {activeNumber ? (
                <button type="submit" disabled={!contactName.trim()} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#34EA80] to-[#1EC860] px-5 py-3 text-sm font-bold text-[#052313] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-40">
                  <MessageCircle className="h-5 w-5" />
                  <span>Continuar para o WhatsApp</span>
                  <ExternalLink className="h-4 w-4" />
                </button>
              ) : (
                <p className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-sm text-amber-100">
                  O WhatsApp oficial da KRYA ainda não está configurado.
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
