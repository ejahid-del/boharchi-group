// Photo associée à chaque page : rideau de transition, aperçus du sommaire et des listes.
import { getImage } from 'astro:assets';
import { img } from '../lib/images';
import { href } from '../lib/url';
import { langs, route, routes, type RouteKey } from './index';

export const routeImage: Record<Exclude<RouteKey, 'notFound'>, string> = {
  home: 'photos/tour-chantier',
  identity: 'photos/facade',
  expertise: 'photos/tour-chantier',
  experience: 'photos/interieur-restaurant',
  pm: 'photos/tour-chantier',
  arch: 'photos/royal-hideaway',
  eng: 'photos/reseaux-techniques',
  method: 'photos/chantier-ouvrier',
  gov: 'photos/equipe-chantier-barcelo',
  refs: 'photos/interieur-restaurant',
  tech: 'photos/revue-des-plans',
  why: 'photos/chantier-casque',
  contact: 'photos/afrique-panorama',
};

let cache: Record<string, string> | null = null;

/** Adresse publique (avec base) → URL de l'image optimisée (webp 1280 px). */
export async function routeMedia() {
  if (cache) return cache;
  const out: Record<string, string> = {};
  for (const key of Object.keys(routeImage) as (keyof typeof routeImage)[]) {
    const pic = await getImage({ src: img(routeImage[key]), width: 1280, format: 'webp', quality: 60 });
    for (const lang of langs) out[href(route(key, lang))] = pic.src;
  }
  cache = out;
  return out;
}
export { routes };
