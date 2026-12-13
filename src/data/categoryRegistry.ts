import { CategoryRegistryEntry } from '../types/simulator';

export const CATEGORY_REGISTRY: CategoryRegistryEntry[] = [
  {
    id: 'fisioterapia',
    name: 'Fisioterapia',
    shortDescriptor: 'Reabilitação, ortopedia e movimento funcional',
    accentColor: '#3B82F6',
    load: () => import('./categories/fisioterapia').then((m) => m.default),
  },
  {
    id: 'psicologia',
    name: 'Psicologia',
    shortDescriptor: 'Acolhimento emocional, terapia individual e escuta',
    accentColor: '#6B9080',
    load: () => import('./categories/psicologia').then((m) => m.default),
  },
  {
    id: 'nutricao',
    name: 'Nutrição',
    shortDescriptor: 'Planejamento alimentar, saúde e reeducação',
    accentColor: '#22C55E',
    load: () => import('./categories/nutricao').then((m) => m.default),
  },
  {
    id: 'tatuagem',
    name: 'Estúdio de tatuagem',
    shortDescriptor: 'Arte autoral, fine line, blackwork e portfólio',
    accentColor: '#D4AF37',
    load: () => import('./categories/tatuagem').then((m) => m.default),
  },
  {
    id: 'fonoaudiologia',
    name: 'Fonoaudiologia',
    shortDescriptor: 'Linguagem, fala, voz e audição infantil e adulta',
    accentColor: '#38BDF8',
    load: () => import('./categories/fonoaudiologia').then((m) => m.default),
  },
  {
    id: 'advocacia',
    name: 'Advocacia',
    shortDescriptor: 'Consultoria jurídica, ética e áreas de atuação',
    accentColor: '#C5A059',
    load: () => import('./categories/advocacia').then((m) => m.default),
  },
  {
    id: 'hoteis',
    name: 'Hotéis e pousadas',
    shortDescriptor: 'Acomodações, lazer, hospitalidade e reservas',
    accentColor: '#10B981',
    load: () => import('./categories/hoteis').then((m) => m.default),
  },
  {
    id: 'turismo',
    name: 'Agências de turismo',
    shortDescriptor: 'Destinos, pacotes, roteiros e experiências',
    accentColor: '#0EA5E9',
    load: () => import('./categories/turismo').then((m) => m.default),
  },
  {
    id: 'odontologia',
    name: 'Odontologia',
    shortDescriptor: 'Prevenção, ortodontia, implantes e estética dental',
    accentColor: '#60A5FA',
    load: () => import('./categories/odontologia').then((m) => m.default),
  },
  {
    id: 'nail-designer',
    name: 'Nail designer',
    shortDescriptor: 'Alongamento, esmaltação em gel e nail art',
    accentColor: '#E2A9A1',
    load: () => import('./categories/nailDesigner').then((m) => m.default),
  },
];
