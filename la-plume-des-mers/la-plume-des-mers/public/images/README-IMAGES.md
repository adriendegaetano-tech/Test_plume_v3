# Images du site

Les visuels utilisés dans cette maquette (hero, présentation, galerie)
pointent temporairement vers des photos libres de droits d'Unsplash,
via `next/image` et le domaine autorisé `images.unsplash.com`
(voir `next.config.mjs`).

Avant la mise en production, remplacez-les par vos propres photographies :

1. Déposez vos images dans `public/images/` (formats recommandés :
   `.jpg` ou `.webp`, largeur ≥ 2000px pour le hero, ≥ 1200px pour la
   galerie).
2. Mettez à jour les chemins `src` dans :
   - `components/sections/hero.tsx`
   - `components/sections/presentation.tsx`
   - `components/sections/gallery.tsx`
3. Ajoutez une image `public/images/og-cover.jpg` (1200×630px) pour
   l'aperçu OpenGraph/réseaux sociaux, déjà référencée dans
   `lib/site-config.ts` (`ogImage`).
4. Ajoutez un favicon (`public/favicon.ico`) et des icônes pour
   `public/site.webmanifest`.

`next/image` optimise automatiquement vos fichiers locaux (AVIF/WebP,
tailles responsives) sans configuration supplémentaire.
