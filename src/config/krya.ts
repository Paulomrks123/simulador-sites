export interface KryaConfig {
  brandName: string;
  platformName: string;
  /**
   * Número oficial de WhatsApp da KRYA em formato internacional (somente dígitos, ex: 5511999999999).
   * Deixe vazio ("") até configurar o número real. Nunca inventar número fictício.
   */
  whatsappNumber: string;
  allowSessionOverride: boolean;
}

export const KRYA_CONFIG: KryaConfig = {
  brandName: 'KRYA',
  platformName: 'KRYA Site Simulator',
  whatsappNumber: '5561993086986',
  allowSessionOverride: false,
};

let temporaryWhatsAppNumber = '';

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function getActiveWhatsAppNumber(): string {
  const configured = sanitizePhoneDigits(KRYA_CONFIG.whatsappNumber);
  if (configured.length >= 10) return configured;
  return KRYA_CONFIG.allowSessionOverride ? temporaryWhatsAppNumber : '';
}

export function saveSessionWhatsAppOverride(raw: string): string {
  const clean = sanitizePhoneDigits(raw);
  temporaryWhatsAppNumber = clean.length >= 10 ? clean : '';
  return clean;
}

export function buildWhatsAppMessage(
  companyName: string,
  categoryName: string,
  modelLabel: string
): string {
  const cleanCompany = companyName.trim() || 'Minha Empresa';
  return [
    'Olá! Gostei do modelo de site apresentado na KRYA.',
    `Nome da empresa: ${cleanCompany}`,
    `Nicho escolhido: ${categoryName}`,
    `Modelo escolhido: ${modelLabel}`,
    'Gostaria de solicitar a criação do meu site personalizado.',
  ].join('\n');
}

export function buildWhatsAppUrl(
  phoneDigits: string,
  message: string
): string | null {
  const clean = sanitizePhoneDigits(phoneDigits);
  if (clean.length < 10) {
    return null;
  }
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
