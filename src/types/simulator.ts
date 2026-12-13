export type CategoryId =
  | 'fisioterapia'
  | 'psicologia'
  | 'nutricao'
  | 'tatuagem'
  | 'fonoaudiologia'
  | 'advocacia'
  | 'hoteis'
  | 'turismo'
  | 'odontologia'
  | 'nail-designer';

export type ModelStyleId = 'moderno' | 'premium' | 'minimalista';

export type VisualPlateKind =
  | 'photo'
  | 'fisio-biomechanics'
  | 'fisio-studio'
  | 'fisio-recovery'
  | 'psico-sanctuary'
  | 'psico-horizon'
  | 'psico-balance'
  | 'nutri-botanical'
  | 'nutri-plan'
  | 'tattoo-flash'
  | 'tattoo-geometry'
  | 'fono-acoustics'
  | 'fono-dialogue'
  | 'adv-columns'
  | 'adv-lex'
  | 'hotel-suite'
  | 'hotel-terrace'
  | 'turismo-compass'
  | 'turismo-archipelago'
  | 'odonto-align'
  | 'odonto-smile'
  | 'nail-palette'
  | 'nail-sculpt';

export interface VisualPlateSpec {
  kind: VisualPlateKind;
  src?: string | undefined;
  alt: string;
  caption?: string | undefined;
  accentHex: string;
  secondaryHex: string;
  surfaceHex: string;
  tone: 'light' | 'dark';
  variant?: 1 | 2 | 3 | 4 | undefined;
  objectPosition?: string | undefined;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  highlight?: string | undefined;
  ctaLabel: string;
}

export interface DifferentialItem {
  id: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  visual: VisualPlateSpec;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ModelPalette {
  pageBg: string;
  surfaceBg: string;
  surfaceAltBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  accentSoftBg: string;
  borderSubtle: string;
  heroBg: string;
  heroText: string;
  heroSubtext: string;
  footerBg: string;
  footerText: string;
  isDarkHero: boolean;
  isDarkPage: boolean;
}

export interface SiteModelData {
  id: ModelStyleId;
  modelNumber: '01' | '02' | '03';
  styleLabel: string;
  shortDescription: string;
  highlights: [string, string, string];
  isFeatured?: boolean | undefined;
  palette: ModelPalette;
  previewVisual: VisualPlateSpec;
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta?: string | undefined;
    visual: VisualPlateSpec;
  };
  about: {
    sectionTitle: string;
    headline: string;
    paragraphs: string[];
    visual: VisualPlateSpec;
    illustrativeNote: string;
  };
  servicesSection: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  differentialsSection: {
    title: string;
    subtitle: string;
    items: DifferentialItem[];
  };
  gallerySection: {
    title: string;
    subtitle: string;
    items: GalleryItem[];
  };
  processSection: {
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  faqSection: {
    title: string;
    items: FaqItem[];
  };
  closingSection: {
    headline: string;
    description: string;
    ctaLabel: string;
  };
  footer: {
    tagline: string;
    illustrativeContact: {
      locationLabel: string;
      scheduleLabel: string;
      channelLabel: string;
    };
  };
}

export interface CategoryBundle {
  id: CategoryId;
  name: string;
  segmentTag: string;
  models: Record<ModelStyleId, SiteModelData>;
}

export interface CategoryRegistryEntry {
  id: CategoryId;
  name: string;
  shortDescriptor: string;
  accentColor: string;
  load: () => Promise<CategoryBundle>;
}

export interface SitePersonalization {
  companyName: string;
  customTagline?: string | undefined;
  customLogoText?: string | undefined;
  socialLinks?: {
    instagram?: string | undefined;
    linkedin?: string | undefined;
  };
}
