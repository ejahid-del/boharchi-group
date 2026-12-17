// Liens internes compatibles avec un sous-dossier (GitHub Pages) comme avec un domaine propre.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

export const href = (path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`;

/** Chemin de la page sans le préfixe de base, pour marquer la page courante. */
export const stripBase = (pathname: string) => {
  const p = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return p.startsWith('/') ? p : `/${p}`;
};
