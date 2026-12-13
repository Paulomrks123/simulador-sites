import { describe, expect, it } from 'vitest';
import { CATEGORY_REGISTRY } from '../data/categoryRegistry';
import { personalizeBundle, replaceCompanyToken } from '../utils/personalize';
import { KRYA_CONFIG, buildWhatsAppMessage, buildWhatsAppUrl, saveSessionWhatsAppOverride, getActiveWhatsAppNumber } from '../config/krya';

describe('Imported KRYA simulator rules', () => {
  it('provides ten categories with three distinct complete site styles each', async () => {
    expect(CATEGORY_REGISTRY).toHaveLength(10);
    for (const entry of CATEGORY_REGISTRY) {
      const bundle = await entry.load();
      expect(bundle.id).toBe(entry.id);
      expect(Object.keys(bundle.models).sort()).toEqual(['minimalista', 'moderno', 'premium']);
      for (const style of ['moderno', 'premium', 'minimalista'] as const) {
        const model = bundle.models[style];
        expect(model.id).toBe(style);
        expect(model.servicesSection.items.length).toBeGreaterThan(0);
        expect(model.faqSection.items.length).toBeGreaterThan(0);
      }
    }
  });
  it('personalizes every company token and uses the supplied address without changing source models', async () => {
    const entry = CATEGORY_REGISTRY.find((c) => c.id === 'fisioterapia');
    if (!entry) throw new Error('Fisioterapia is required');
    const original = await entry.load();
    const snapshot = JSON.stringify(original);
    const bundle = personalizeBundle(original, ' Clínica Aurora ', ' Avenida Brasil, 120 ');
    expect(JSON.stringify(bundle)).not.toContain('{{EMPRESA}}');
    expect(bundle.models.premium.hero.kicker).toContain('Clínica Aurora');
    for (const style of ['moderno', 'premium', 'minimalista'] as const) {
      expect(bundle.models[style].footer.illustrativeContact.locationLabel).toBe('Avenida Brasil, 120');
    }
    expect(JSON.stringify(original)).toBe(snapshot);
  });
  it('keeps the source fallback when a company name is blank', () => {
    expect(replaceCompanyToken('Conheça a {{EMPRESA}}.', '  ')).toBe('Conheça a Sua Empresa.');
  });
  it('creates a WhatsApp request containing the company, category and chosen model', () => {
    const message = buildWhatsAppMessage('Clínica Aurora', 'Fisioterapia', 'Modelo 2: Premium');
    expect(message).toContain('Nome da empresa: Clínica Aurora');
    expect(message).toContain('Nicho escolhido: Fisioterapia');
    expect(message).toContain('Modelo escolhido: Modelo 2: Premium');
    expect(buildWhatsAppUrl('+55 (11) 99999-0000', message)).toBe(`https://wa.me/5511999990000?text=${encodeURIComponent(message)}`);
    expect(buildWhatsAppUrl('', message)).toBeNull();
  });
  it('uses the official KRYA number for requests', () => {
    expect(getActiveWhatsAppNumber()).toBe('5561993086986');
    const message = buildWhatsAppMessage('Clínica Aurora', 'Fisioterapia', 'Modelo 2: Premium');
    expect(buildWhatsAppUrl(getActiveWhatsAppNumber(), message)).toBe(`https://wa.me/5561993086986?text=${encodeURIComponent(message)}`);
  });
  it('does not replace or remove the official number with a temporary override', () => {
    expect(KRYA_CONFIG.allowSessionOverride).toBe(false);
    saveSessionWhatsAppOverride('+55 11 99999-0000');
    expect(getActiveWhatsAppNumber()).toBe('5561993086986');
    saveSessionWhatsAppOverride('');
    expect(getActiveWhatsAppNumber()).toBe('5561993086986');
  });
});
