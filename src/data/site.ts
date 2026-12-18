// Identité du site et métadonnées de référencement (FR / EN).
import type { Lang } from '../i18n';

export const site = {
  name: 'BOHARCHI GROUP',
  tagline: { fr: 'La complexité est notre domaine', en: 'Complexity is our territory' },
  role: { fr: 'Architecture, ingénierie, AMO à Casablanca', en: 'Architecture, engineering & project management' },
  description: {
    fr: 'Cabinet pluridisciplinaire à Casablanca : architecture, ingénierie et management de projet (AMO, OPC) pour l’hôtellerie de luxe et les projets complexes.',
    en: 'Multidisciplinary firm in Casablanca, Morocco: architecture, engineering and project management for luxury hospitality and complex developments.',
  },
  locality: 'Casablanca',
  countryCode: 'MA',
  // Coordonnées données par Charif le 18/12/2026 ; adresse exacte à venir (la ville suffit en attendant).
  contact: {
    email: 'contact@boharchi.group',
    phones: [
      { country: { fr: 'Maroc', en: 'Morocco' }, display: '+212 7 03 20 23 25', tel: '+212703202325' },
      { country: { fr: 'Espagne', en: 'Spain' }, display: '+34 653 479 974', tel: '+34653479974' },
    ],
  },
  founder: { name: 'Charif Bouharaoui', jobTitle: { fr: 'Fondateur et directeur général', en: 'Founder & managing director' } },
};

export const pick = <T>(v: { fr: T; en: T }, lang: Lang) => v[lang];
