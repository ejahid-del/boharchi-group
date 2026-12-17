// Identité du site, navigation et métadonnées de référencement.
export const site = {
  name: 'BOHARCHI GROUP',
  legalName: 'BOHARCHI GROUP',
  tagline: 'La complexité est notre domaine',
  role: 'Architecture, ingénierie, AMO à Casablanca',
  description:
    'Cabinet pluridisciplinaire à Casablanca : architecture, ingénierie et management de projet (AMO, OPC) pour l’hôtellerie de luxe et les projets complexes.',
  locality: 'Casablanca',
  country: 'Maroc',
  countryCode: 'MA',
  founder: { name: 'Charif Bouharaoui', jobTitle: 'Fondateur et directeur général' },
  keywords: [
    'architecte Casablanca', 'cabinet d’architecture Casablanca', 'management de projet Maroc', 'AMO Maroc',
    'assistance à maîtrise d’ouvrage', 'OPC', 'ingénierie génie civil Maroc', 'architecture d’intérieur Casablanca',
    'BIM Maroc', 'hôtellerie de luxe Maroc', 'maîtrise d’ouvrage hôtelière',
  ],
};

export type NavItem = { code: string; label: string; href: string };
export type Chapter = { letter: 'A' | 'B' | 'C'; title: string; items: NavItem[] };

// Le sommaire de la plaquette, tel quel, devenu la navigation du site.
export const chapters: Chapter[] = [
  {
    letter: 'A', title: 'Identité',
    items: [
      { code: '01', label: 'Qui sommes-nous', href: '/identite/#qui-sommes-nous' },
      { code: '02', label: 'Vision & philosophie', href: '/identite/#vision' },
      { code: '03', label: 'Organisation', href: '/identite/#organisation' },
      { code: '04', label: 'Direction & équipe', href: '/identite/#equipe' },
    ],
  },
  {
    letter: 'B', title: 'Expertise',
    items: [
      { code: '01', label: 'Management de projet', href: '/expertise/management-de-projet/' },
      { code: '02', label: 'Architecture & design', href: '/expertise/architecture-design/' },
      { code: '03', label: 'Ingénierie', href: '/expertise/ingenierie/' },
      { code: '04', label: 'Méthodologie de projet', href: '/expertise/methodologie/' },
      { code: '05', label: 'Gouvernance & reporting', href: '/expertise/gouvernance-reporting/' },
    ],
  },
  {
    letter: 'C', title: 'Expérience',
    items: [
      { code: '01', label: 'Références', href: '/experience/references/' },
      { code: '02', label: 'Projets sélectionnés', href: '/experience/references/#projets' },
      { code: '03', label: 'Expertise technique', href: '/experience/expertise-technique/' },
      { code: '04', label: 'Suivi de chantier', href: '/experience/expertise-technique/#chantier' },
      { code: '05', label: 'Pourquoi BOHARCHI GROUP', href: '/pourquoi-boharchi/' },
    ],
  },
];

export const primaryNav = [
  { label: 'Identité', href: '/identite/', match: '/identite/' },
  { label: 'Expertise', href: '/expertise/management-de-projet/', match: '/expertise/' },
  { label: 'Expérience', href: '/experience/references/', match: '/experience/' },
  { label: 'Pourquoi nous', href: '/pourquoi-boharchi/', match: '/pourquoi-boharchi/' },
  { label: 'Contact', href: '/contact/', match: '/contact/' },
];
