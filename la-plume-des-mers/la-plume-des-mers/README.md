# La Plume des Mers — Site vitrine premium

Site vitrine haut de gamme pour **La Plume des Mers**, situé au
152 Boulevard Fernand Moureaux, 14360 Trouville-sur-Mer.

Stack : **Next.js 15 (App Router) · TypeScript · Tailwind CSS ·
composants façon shadcn/ui · Framer Motion**, prêt pour un déploiement
sur **Vercel**.

## Sommaire

- [Démarrage local](#démarrage-local)
- [Variables d'environnement](#variables-denvironnement)
- [Structure du projet](#structure-du-projet)
- [Remplacer les images](#remplacer-les-images)
- [Avis Google (Google Places API)](#avis-google-google-places-api)
- [Formulaire de contact](#formulaire-de-contact)
- [SEO](#seo)
- [Déploiement sur Vercel](#déploiement-sur-vercel)
- [Qualité / Lighthouse](#qualité--lighthouse)

## Démarrage local

Prérequis : Node.js 18.18+ (idéalement 20 LTS) et npm.

```bash
npm install
cp .env.example .env.local   # puis complétez les variables (voir ci-dessous)
npm run dev
```

Le site est disponible sur http://localhost:3000.

## Variables d'environnement

Copiez `.env.example` vers `.env.local` et renseignez :

| Variable | Description |
|---|---|
| `GOOGLE_PLACES_API_KEY` | Clé API Google avec l'API **Places API** activée. |
| `GOOGLE_PLACE_ID` | Identifiant Google Place de l'établissement (voir ci-dessous). |
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com) pour l'envoi des e-mails du formulaire de contact (facultatif — sans clé, les messages sont journalisés côté serveur). |
| `CONTACT_TO_EMAIL` | Adresse e-mail qui recevra les messages du formulaire. |
| `NEXT_PUBLIC_SITE_URL` | URL publique définitive du site (utilisée pour le SEO, le sitemap et l'OpenGraph). |

Sans `GOOGLE_PLACES_API_KEY` / `GOOGLE_PLACE_ID`, la section « Avis
Google » affiche automatiquement des avis de démonstration
(`lib/google-places.ts → fallbackPlacesData`) afin que le site reste
toujours fonctionnel et présentable.

## Structure du projet

```
app/
  layout.tsx            → layout racine, polices, métadonnées, JSON-LD LocalBusiness
  page.tsx               → assemble toutes les sections de la page d'accueil
  globals.css             → styles globaux Tailwind
  sitemap.ts / robots.ts → génération automatique sitemap.xml / robots.txt
  api/contact/route.ts   → traitement sécurisé du formulaire de contact
  api/reviews/route.ts   → endpoint JSON des avis Google (rafraîchissement client)
  mentions-legales/      → page mentions légales
  confidentialite/       → page politique de confidentialité
components/
  site-header.tsx         → header sticky, menu mobile, mode sombre
  site-footer.tsx          → footer (coordonnées, réseaux, horaires)
  wave-divider.tsx          → élément signature (ligne de marée animée)
  theme-provider.tsx / theme-toggle.tsx → mode sombre (next-themes)
  back-to-top.tsx            → bouton retour en haut
  sections/                   → Hero, Présentation, Galerie, Avis, Localisation, Contact
  ui/                           → composants façon shadcn/ui (Button, Input, Dialog...)
lib/
  site-config.ts   → coordonnées, horaires, réseaux sociaux (source unique de vérité)
  google-places.ts → intégration Google Places API + secours (fallback)
  utils.ts          → fonction cn() (clsx + tailwind-merge)
```

## Remplacer les images

Toutes les photos actuelles sont des visuels de substitution
libres de droits (Unsplash). Voir `public/images/README-IMAGES.md`
pour la marche à suivre complète avant mise en production.

## Avis Google (Google Places API)

1. Créez un projet sur [Google Cloud Console](https://console.cloud.google.com/),
   activez **Places API** et générez une clé API (restreignez-la par
   domaine/référent en production).
2. Trouvez l'identifiant `place_id` de l'établissement avec le
   [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
3. Renseignez `GOOGLE_PLACES_API_KEY` et `GOOGLE_PLACE_ID` dans vos
   variables d'environnement (local et Vercel).

La note moyenne, le nombre d'avis et les avis récents s'affichent
alors automatiquement dans un slider, avec revalidation toutes les
heures (`next: { revalidate: 3600 }`).

## Formulaire de contact

Le formulaire (`components/sections/contact.tsx`) valide les champs
côté client avec **react-hook-form** + **zod**, puis envoie une
requête à `app/api/contact/route.ts`, qui :

- revalide les données côté serveur (zod),
- applique une limite de requêtes anti-abus basique,
- filtre les robots via un champ honeypot invisible,
- envoie l'e-mail via **Resend** si `RESEND_API_KEY` est configuré
  (sinon le message est journalisé côté serveur pour le développement).

Vous pouvez remplacer Resend par tout autre fournisseur (SendGrid,
Postmark, nodemailer + SMTP...) en adaptant `app/api/contact/route.ts`.

## SEO

- Métadonnées complètes (title, description, OpenGraph, Twitter Card)
  dans `app/layout.tsx`, centralisées via `lib/site-config.ts`.
- Schema.org `LocalBusiness` injecté en JSON-LD (adresse, géolocalisation,
  horaires, téléphone).
- `app/sitemap.ts` et `app/robots.ts` génèrent `/sitemap.xml` et
  `/robots.txt` automatiquement.
- Contenu localisé autour de « Trouville-sur-Mer » et de la Côte Fleurie.

Pensez à mettre à jour `NEXT_PUBLIC_SITE_URL` avec le nom de domaine
définitif avant la mise en ligne.

## Déploiement sur Vercel

### Option 1 — via l'interface Vercel

1. Poussez ce dossier vers un dépôt Git (GitHub, GitLab ou Bitbucket).
2. Sur [vercel.com/new](https://vercel.com/new), importez le dépôt.
3. Vercel détecte automatiquement Next.js — aucune configuration
   manuelle nécessaire.
4. Renseignez les variables d'environnement du fichier `.env.example`
   dans **Project Settings → Environment Variables**.
5. Déployez.

### Option 2 — via la CLI Vercel

```bash
npm install -g vercel
vercel        # déploiement de prévisualisation
vercel --prod # déploiement en production
```

## Qualité / Lighthouse

Le projet est construit pour viser un score **Lighthouse > 95** sur
Performance, Accessibilité, Bonnes pratiques et SEO :

- Images optimisées via `next/image` (AVIF/WebP, `sizes`, chargement
  différé sauf image hero en `priority`).
- Polices auto-hébergées et optimisées via `next/font` (Fraunces +
  Inter), sans requête bloquante vers Google Fonts.
- CSS minimal grâce à Tailwind (purge automatique du CSS inutilisé).
- Contraste des couleurs vérifié (bleu marine / blanc cassé / beige).
- Focus clavier visible, `prefers-reduced-motion` respecté.
- Balises sémantiques (`header`, `main`, `section`, `footer`) et
  attributs `alt` sur toutes les images.

Avant mise en production, lancez un audit local :

```bash
npm run build && npm run start
# puis, dans Chrome DevTools → onglet Lighthouse
```
