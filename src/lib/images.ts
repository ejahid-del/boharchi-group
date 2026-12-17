// Accès aux visuels de la plaquette par leur nom (« photos/tour-chantier »).
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,png}', { eager: true });

export function img(name: string): ImageMetadata {
  const hit = Object.entries(files).find(([path]) => path.replace(/\.(jpg|png)$/, '').endsWith(`/${name}`));
  if (!hit) throw new Error(`Visuel introuvable : ${name}`);
  return hit[1].default;
}
