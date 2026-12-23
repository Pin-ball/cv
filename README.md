# CV

CV en ligne de Damien Herrero : profil, projets, expériences, compétences et formation, en français et en anglais.

## Démarrer

```bash
nvm use
npm i -g pnpm
pnpm install
pnpm dev
```

## Scripts

| Script           | Rôle                                        |
| ---------------- | ------------------------------------------- |
| `pnpm dev`       | Serveur de développement Next.js            |
| `pnpm build`     | Build de production (pages fr/en statiques) |
| `pnpm start`     | Sert le build de production                 |
| `pnpm typecheck` | Génère les types de routes puis typecheck   |
| `pnpm check`     | Biome (lint + format) et typecheck          |
| `pnpm format`    | Applique les corrections Biome              |

## Stack

Next.js (App Router, React Compiler), React, TypeScript (strict), next-intl, Tailwind CSS, Radix, Biome, Lucide.

## Contenu

- Données (projets, expériences, compétences, formation) : `src/data/cv.ts`, chaque entrée identifiée par un `id`.
- Textes : `messages/fr.json` (source, qui type les clés) et `messages/en.json`, rangés sous ce même `id`.
