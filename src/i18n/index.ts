// Bilingue FR / EN : contenus (côté serveur) et réexport des adresses (routes.ts, léger côté client).
import * as fr from '../data/content';
import * as en from '../data/content.en';
import * as refFr from '../data/references';
import * as refEn from '../data/references.en';
import type { Lang } from './routes';
export * from './routes';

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
