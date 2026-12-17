// Identité du site et métadonnées de référencement (FR / EN).
import type { Lang } from '../i18n';

export const site = {
  name: 'BOHARCHI GROUP',
  tagline: { fr: 'La complexité est notre domaine', en: 'Complexity is our field' },
  role: { fr: 'Architecture, ingénierie, AMO à Casablanca', en: 'Architecture, engineering & project management' },
  description: {
    fr: 'Cabinet pluridisciplinaire à Casablanca : architecture, ingénierie et management de projet (AMO, OPC) pour l’hôtellerie de luxe et les projets complexes.',
    en: 'Multidisciplinary firm in Casablanca, Morocco: architecture, engineering and project management for luxury hospitality and complex developments.',
  },
  locality: 'Casablanca',
  countryCode: 'MA',
  founder: { name: 'Charif Bouharaoui', jobTitle: { fr: 'Fondateur et directeur général', en: 'Founder and Managing Director' } },
};

export const pick = <T>(v: { fr: T; en: T }, lang: Lang) => v[lang];
