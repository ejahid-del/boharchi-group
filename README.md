# BOHARCHI GROUP · site vitrine

Site vitrine de BOHARCHI GROUP, cabinet d'architecture, d'ingénierie et de management de projet à Casablanca.
Site statique (Astro), hébergé gratuitement sur GitHub Pages.

- En ligne : https://ejahid-del.github.io/boharchi-group/
- Contenu : `src/data/content.ts` (textes de la plaquette) et `src/data/references.ts` (tableau des références)
- Visuels : `src/assets/`

## Travailler sur le site

```bash
npm install
npm run dev      # aperçu local
npm run build    # version de production dans dist/
```

## Publier une mise à jour

```bash
npm run build
cd dist && git init -b gh-pages && git add -A && git commit -m "Publication" \
  && git push -f https://github.com/ejahid-del/boharchi-group.git gh-pages
```

## Passer sur le domaine boharchi.group

1. Construire pour le domaine :
   ```bash
   SITE_URL=https://boharchi.group SITE_BASE=/ npm run build
   echo boharchi.group > dist/CNAME
   ```
   puis publier comme ci-dessus.
2. Chez GoDaddy (DNS de boharchi.group), remplacer les enregistrements du site par :
   - 4 enregistrements A pour `@` : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - 1 enregistrement CNAME pour `www` : ejahid-del.github.io
3. Dans GitHub, Settings > Pages : domaine personnalisé `boharchi.group`, puis cocher « Enforce HTTPS ».

Ne pas toucher aux enregistrements MX : ils servent aux emails @boharchi.group.

## Transférer le site à BOHARCHI GROUP

GitHub > Settings > Transfer ownership, vers le compte GitHub de la société. Le site reste en ligne.
