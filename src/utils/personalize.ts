import { CategoryBundle, SiteModelData } from '../types/simulator';

export function replaceCompanyToken(text: string, companyName: string): string {
  const cleanName = companyName.trim() || 'Sua Empresa';
  return text.replace(/\{\{EMPRESA\}\}/g, cleanName);
}

export function personalizeModel(
  model: SiteModelData,
  companyName: string,
  companyAddress?: string
): SiteModelData {
  const cleanName = companyName.trim() || 'Sua Empresa';
  const cleanAddress = companyAddress?.trim();
  const r = (s: string) => replaceCompanyToken(s, cleanName);

  return {
    ...model,
    shortDescription: r(model.shortDescription),
    highlights: [r(model.highlights[0]), r(model.highlights[1]), r(model.highlights[2])],
    previewVisual: {
      ...model.previewVisual,
      alt: r(model.previewVisual.alt),
      caption: model.previewVisual.caption ? r(model.previewVisual.caption) : undefined,
    },
    hero: {
      ...model.hero,
      kicker: r(model.hero.kicker),
      headline: r(model.hero.headline),
      subheadline: r(model.hero.subheadline),
      primaryCta: r(model.hero.primaryCta),
      secondaryCta: model.hero.secondaryCta ? r(model.hero.secondaryCta) : undefined,
      visual: {
        ...model.hero.visual,
        alt: r(model.hero.visual.alt),
        caption: model.hero.visual.caption ? r(model.hero.visual.caption) : undefined,
      },
    },
    about: {
      ...model.about,
      sectionTitle: r(model.about.sectionTitle),
      headline: r(model.about.headline),
      paragraphs: model.about.paragraphs.map(r),
      illustrativeNote: r(model.about.illustrativeNote),
      visual: {
        ...model.about.visual,
        alt: r(model.about.visual.alt),
        caption: model.about.visual.caption ? r(model.about.visual.caption) : undefined,
      },
    },
    servicesSection: {
      ...model.servicesSection,
      title: r(model.servicesSection.title),
      subtitle: r(model.servicesSection.subtitle),
      items: model.servicesSection.items.map((item) => ({
        ...item,
        name: r(item.name),
        description: r(item.description),
        highlight: item.highlight ? r(item.highlight) : undefined,
        ctaLabel: r(item.ctaLabel),
      })),
    },
    differentialsSection: {
      ...model.differentialsSection,
      title: r(model.differentialsSection.title),
      subtitle: r(model.differentialsSection.subtitle),
      items: model.differentialsSection.items.map((d) => ({
        ...d,
        title: r(d.title),
        description: r(d.description),
      })),
    },
    gallerySection: {
      ...model.gallerySection,
      title: r(model.gallerySection.title),
      subtitle: r(model.gallerySection.subtitle),
      items: model.gallerySection.items.map((g) => ({
        ...g,
        title: r(g.title),
        subtitle: r(g.subtitle),
        visual: {
          ...g.visual,
          alt: r(g.visual.alt),
          caption: g.visual.caption ? r(g.visual.caption) : undefined,
        },
      })),
    },
    processSection: {
      ...model.processSection,
      title: r(model.processSection.title),
      subtitle: r(model.processSection.subtitle),
      steps: model.processSection.steps.map((st) => ({
        ...st,
        title: r(st.title),
        description: r(st.description),
      })),
    },
    faqSection: {
      ...model.faqSection,
      title: r(model.faqSection.title),
      items: model.faqSection.items.map((f) => ({
        question: r(f.question),
        answer: r(f.answer),
      })),
    },
    closingSection: {
      ...model.closingSection,
      headline: r(model.closingSection.headline),
      description: r(model.closingSection.description),
      ctaLabel: r(model.closingSection.ctaLabel),
    },
    footer: {
      ...model.footer,
      tagline: r(model.footer.tagline),
      illustrativeContact: {
        ...model.footer.illustrativeContact,
        locationLabel: cleanAddress || model.footer.illustrativeContact.locationLabel,
      },
    },
  };
}

export function personalizeBundle(
  bundle: CategoryBundle,
  companyName: string,
  companyAddress?: string
): CategoryBundle {
  return {
    ...bundle,
    models: {
      moderno: personalizeModel(bundle.models.moderno, companyName, companyAddress),
      premium: personalizeModel(bundle.models.premium, companyName, companyAddress),
      minimalista: personalizeModel(bundle.models.minimalista, companyName, companyAddress),
    },
  };
}
