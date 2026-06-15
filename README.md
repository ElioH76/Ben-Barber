# Ben Barber — Site vitrine

Site vitrine pour **Ben Barber**, jeune barbier indépendant.
Identité brute et énergique : noir profond, blanc cassé, **accent bleu ciel (#80C9F2)**,
typographie poster, vraies photos, mobile-first, animations au scroll, SEO optimisé.

## Stack

- **Next.js 15** (App Router)
- **Tailwind CSS v4**
- **TypeScript**
- Polices optimisées via `next/font` (**Anton** pour les titres + **Inter** pour le texte)
- Données structurées JSON-LD (`HairSalon`), `sitemap.xml`, `robots.txt`

## Démarrage

```bash
npm install
npm run dev        # http://localhost:3000
```

Build de production :

```bash
npm run build
npm run start
```

## Personnalisation

Tout le contenu éditable se trouve dans **`lib/site.ts`** :

| Élément | Champ |
| --- | --- |
| Coordonnées | `phone`, `email`, `instagram`, `address` |
| Lien de réservation (Calendly / Planity) | `bookingUrl` |
| Carte Google Maps | `mapEmbed` |
| Prestations (durée + prix) | `services` |
| Avis clients | `testimonials` |
| Horaires | `openingHours` |
| URL du site (SEO) | `url` |

### Remplacer les photos

Les photos actuelles sont des images libres de droits (Pexels) servant de
placeholders cohérents. Pour mettre **tes propres photos**, écrase simplement
les fichiers dans `public/images/` en gardant les mêmes noms :

| Fichier | Emplacement | Conseil de cadrage |
| --- | --- | --- |
| `hero.jpg` | Fond du Hero (plein écran) | Format paysage, ambiance shop |
| `cta.jpg` | Fond de la section Réservation | Format paysage sombre |
| `portrait.jpg` | Section À propos | Format portrait 4:5 |
| `gallery-1.jpg` … `gallery-6.jpg` | Galerie | Coupes/fades/barbes, carré ou 4:5 |

Le logo est l'emblème `public/images/logo.png` (affiché via le composant
`components/Logo.tsx`, dans l'en-tête et le pied de page). Il sert aussi de
favicon (`app/icon.png`). Remplace simplement `images/logo.png` puis recopie-le
dans `public/images/` et `app/icon.png` pour le mettre à jour.

> L'accent du site (`--color-ember` dans `app/globals.css`) reprend le bleu ciel
> du logo — change cette seule variable pour faire varier tout l'accent.

## Performance & SEO

- Rendu statique, JS minimal, polices `display: swap`.
- `next/image` (formats modernes, lazy-loading) pour le logo.
- Carte Google Maps en `loading="lazy"`.
- Respect de `prefers-reduced-motion`.
- Métadonnées Open Graph / Twitter, balises canoniques, JSON-LD.
