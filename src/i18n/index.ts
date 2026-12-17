// Bilingue FR / EN : contenus, adresses et petits libellés d'interface.
import * as fr from '../data/content';
import * as en from '../data/content.en';
import * as refFr from '../data/references';
import * as refEn from '../data/references.en';

export type Lang = 'fr' | 'en';
export const langs: Lang[] = ['fr', 'en'];

// Organigramme : Kawtar ARDOUNI rattachée à Architecture & design (plaquette p. 11), quelle que soit la langue.
function normalise(c: typeof fr): typeof fr {
  const chart = c.equipe.chart as typeof fr.equipe.chart;
  if (!chart.shared) {
    const col = chart.columns[3];
    const i = col?.people.findIndex((p) => p.name.startsWith('Kawtar')) ?? -1;
    if (i >= 0) {
      const [k] = col.people.splice(i, 1);
      chart.shared = { label: chart.columns[1].label, name: k.name, role: k.role };
      col.sub = '';
    }
  }
  const martin = c.equipe.people.find((p) => p.slug === 'martin-noguera');
  if (martin?.focus) martin.focus = martin.focus.replace(/\s*·\s*BIM Manager$/, '');
  return c;
}
const contentEn = normalise(en as unknown as typeof fr);
export const content = (lang: Lang) => (lang === 'en' ? contentEn : fr);
export const refs = (lang: Lang) => (lang === 'en' ? refEn : refFr) as unknown as typeof refFr;

/** Choisit le libellé de la langue courante : tr(lang)('Accueil', 'Home'). */
export const tr = (lang: Lang) => (frText: string, enText: string) => (lang === 'en' ? enText : frText);

// Adresses de chaque page dans les deux langues (slugs traduits pour le référencement).
export const routes = {
  home: { fr: '/', en: '/en/' },
  identity: { fr: '/identite/', en: '/en/identity/' },
  expertise: { fr: '/expertise/', en: '/en/expertise/' },
  experience: { fr: '/experience/', en: '/en/experience/' },
  pm: { fr: '/expertise/management-de-projet/', en: '/en/expertise/project-management/' },
  arch: { fr: '/expertise/architecture-design/', en: '/en/expertise/architecture-design/' },
  eng: { fr: '/expertise/ingenierie/', en: '/en/expertise/engineering/' },
  method: { fr: '/expertise/methodologie/', en: '/en/expertise/methodology/' },
  gov: { fr: '/expertise/gouvernance-reporting/', en: '/en/expertise/governance-reporting/' },
  refs: { fr: '/experience/references/', en: '/en/experience/references/' },
  tech: { fr: '/experience/expertise-technique/', en: '/en/experience/technical-expertise/' },
  why: { fr: '/pourquoi-boharchi/', en: '/en/why-boharchi/' },
  contact: { fr: '/contact/', en: '/en/contact/' },
  notFound: { fr: '/404/', en: '/404/' },
} as const;
export type RouteKey = keyof typeof routes;
export const route = (key: RouteKey, lang: Lang) => routes[key][lang];

export type NavItem = { code: string; label: string; href: string };
export type Chapter = { letter: 'A' | 'B' | 'C'; title: string; items: NavItem[] };

// Le sommaire de la plaquette, devenu la navigation du site.
export function chapters(lang: Lang): Chapter[] {
  const t = tr(lang);
  const r = (k: RouteKey) => route(k, lang);
  return [
    {
      letter: 'A', title: t('Identité', 'Identity'),
      items: [
        { code: '01', label: t('Qui sommes-nous', 'Who we are'), href: `${r('identity')}#qui-sommes-nous` },
        { code: '02', label: t('Vision & philosophie', 'Vision & philosophy'), href: `${r('identity')}#vision` },
        { code: '03', label: t('Organisation', 'Organisation'), href: `${r('identity')}#organisation` },
        { code: '04', label: t('Direction & équipe', 'Leadership & team'), href: `${r('identity')}#equipe` },
      ],
    },
    {
      letter: 'B', title: t('Expertise', 'Expertise'),
      items: [
        { code: '01', label: t('Management de projet', 'Project management'), href: r('pm') },
        { code: '02', label: t('Architecture & design', 'Architecture & design'), href: r('arch') },
        { code: '03', label: t('Ingénierie', 'Engineering'), href: r('eng') },
        { code: '04', label: t('Méthodologie de projet', 'Project methodology'), href: r('method') },
        { code: '05', label: t('Gouvernance & reporting', 'Governance & reporting'), href: r('gov') },
      ],
    },
    {
      letter: 'C', title: t('Expérience', 'Experience'),
      items: [
        { code: '01', label: t('Références', 'References'), href: r('refs') },
        { code: '02', label: t('Projets sélectionnés', 'Selected projects'), href: `${r('refs')}#projets` },
        { code: '03', label: t('Expertise technique', 'Technical expertise'), href: r('tech') },
        { code: '04', label: t('Suivi de chantier', 'Site supervision'), href: `${r('tech')}#chantier` },
        { code: '05', label: t('Pourquoi BOHARCHI GROUP', 'Why BOHARCHI GROUP'), href: r('why') },
      ],
    },
  ];
}

export function primaryNav(lang: Lang) {
  const t = tr(lang);
  const pre = lang === 'en' ? '/en' : '';
  return [
    { label: t('Identité', 'Identity'), href: route('identity', lang), match: route('identity', lang) },
    { label: t('Expertise', 'Expertise'), href: route('expertise', lang), match: `${pre}/expertise/` },
    { label: t('Expérience', 'Experience'), href: route('experience', lang), match: `${pre}/experience/` },
    { label: t('Pourquoi nous', 'Why us'), href: route('why', lang), match: route('why', lang) },
    { label: t('Contact', 'Contact'), href: route('contact', lang), match: route('contact', lang) },
  ];
}

/** Titres affichés sur le rideau de transition, pour chaque adresse (les deux langues). */
export function curtainLabels() {
  const map: Record<string, { code: string; title: string }> = {};
  for (const lang of langs) {
    map[route('home', lang)] = { code: 'BOHARCHI GROUP', title: lang === 'en' ? 'Home' : 'Accueil' };
    map[route('contact', lang)] = { code: 'C.06', title: 'Contact' };
    map[route('identity', lang)] = { code: 'A', title: lang === 'en' ? 'Identity' : 'Identité' };
    map[route('expertise', lang)] = { code: 'B', title: 'Expertise' };
    map[route('experience', lang)] = { code: 'C', title: lang === 'en' ? 'Experience' : 'Expérience' };
    for (const ch of chapters(lang)) for (const it of ch.items) {
      const path = it.href.split('#')[0];
      if (!map[path]) map[path] = { code: `${ch.letter}.${it.code}`, title: it.label };
    }
  }
  return map;
}
