# ENERQIS — Design System

Fondation visuelle unique, appliquée à l'ensemble du site. Tokens déclarés dans `src/index.css` (`@theme` Tailwind v4) — toute modification ici se propage partout.

---

##1. Palette

| Rôle | Nom | Hex | Usage |
|---|---|---|---|
| **Bleu nuit** | `navy` | `#102B46` | Texte principal, en-têtes, bandeaux, boutons primaires, pied de page |
| Bleu nuit clair | `navy-light` | `#1A3D5F` | Survol du primaire, dégradés |
| Bleu nuit profond | `navy-deep` | `#0A1D30` | Ombres profondes |
| **Vert énergie** | `vert` | `#20A67A` | Accent « performance/durabilité », liens actifs, icônes, boutons secondaires |
| Vert énergie foncé | `vert-dark` | `#178A64` | Survol, textes d'accents sur fond clair |
| **Bleu turquoise** | `turquoise` | `#26A6B8` | Eyebrows, catégories, focus, détails technologiques |
| Turquoise foncé | `turquoise-dark` | `#1E8A99` | Texte des eyebrows lisibles sur blanc |
| **Orange subtil** | `soleil` | `#F2A541` | CTA de conversion (« Demander un devis »), numéros, marqueurs |
| Orange foncé | `soleil-dark` | `#DD8D24` | Survol des CTA |
| Gris clair | `mist` | `#F3F6F8` | Fonds de section alternés, cartes d'attente |
| Blanc | `white` | `#FFFFFF` | Fonds principaux, textes sur fond sombre |

**Règles d'usage**
- Un écran = **un accent dominant** (vert *ou* orange *ou* turquoise), jamais les trois en concurrence.
- L'orange est réservé aux **actions de conversion** — pas de décor orange.
- Sur fond sombre : texte `white/80`, accents `turquoise` et `soleil`.

##2. Typographie — **Lato** (300/400/700/900, auto-hébergée)

| Niveau | Réglage |
|---|---|
| H1 page | `font-black` (900), `clamp` équivalent mobile `text-4xl` → desktop `text-[3.5rem]`, `leading-[1.1]` |
| H2 section | `font-black`, `text-3xl sm:text-4xl lg:text-[2.75rem]` |
| H3 carte | `font-black`, `text-base → text-lg` |
| Eyebrow | `900`, `uppercase`, `tracking-[0.22em]`, `text-turquoise-dark`, précédé d'un trait `—` de32 px |
| Corps | `400`, `leading-relaxed`, `text-navy/70` sur blanc |
| Bouton | `900`, `uppercase`, `tracking-[0.12em]`, `text-xs/sm` |

##3. Boutons (composant `Button`)

| Variante | Style | Usage |
|---|---|---|
| `primary` | Fond `navy`, texte blanc, pill | Actions neutres (« En savoir plus », « Voir les références ») |
| `accent` | Fond `soleil`, texte `navy`, pill | **Conversion** : devis, contact experts |
| `green` | Fond `vert`, texte blanc, pill | Découverte (« Découvrir nos expertises ») |
| `outline` | Bordure `navy/25`, hover rempli `navy` | Actions secondaires |
| `light` | Bordure `white/60`, hover blanc | Sur fond sombre |

Tailles `sm | md | lg` — coins **pill** (`rounded-full`) partout, ombre `shadow-soft`, transition `300 ms`.

##4. Grilles & espacement

- Conteneur : `max-w-7xl` (1280 px), padding `px-4 sm:px-6 lg:px-8` → classe `.container-site`.
- Sections : `py-20 sm:py-24/28`, alternance **blanc → mist → navy** pour rythmer la page.
- Cartes : `rounded-3xl` (24 px), bordure `border-navy/10`, `shadow-card` → hover `shadow-lift` + `translate-y(-1)`.
- Espacement interne des cartes : `p-6 / p-7`.

##5. Composants récurrents

| Composant | Rôle |
|---|---|
| `Logo` | Pastille navy (éclair orange + anneau vert) + wordmark **ENER**(vert) **Q**(orange) **IS**(navy/blanc) |
| `Navbar` | Fixe, verre (`bg-white/90 backdrop-blur`), ombre au scroll, sous-menu Expertises (survol), CTA devis toujours visible, burger < 1280 px |
| `PageHero` | Bannière intérieure : image + voile dégradé `navy`, eyebrow, H1 blanc, CTA optionnels |
| `SectionHeading` | Eyebrow + H2 + chapô, centré ou aligné |
| `Reveal / Stagger` | Apparition au défilement (fade-up, cascade `0,09 s`), désactivée si `prefers-reduced-motion` |
| `Counter` | Compteur animé (ease-out cubic) déclenché à l'entrée dans le viewport |
| `CTABand` | Bandeau de conversion navy réutilisé en fin de page |
| `ContactForm` | Formulaire unique décliné `contact | devis | formation` |
| `Card` expertise/service/formation/actualité | Image + badge + titre + extrait + lien « En savoir plus » |

##6. Icônes & data-viz

- **Lucide React**, graisse `2` à `2.5`, toujours dans une pastille (`rounded-xl bg-mist` ou cercle blanc).
- Palettes de graphiques : `navy` (référence) → `vert` (après amélioration), séries turquoise/orange pour compléments.
- Tout graphique est légendé **« Visualisation illustrative »**.

##7. Motion

- Durée : `0,55 –0,7 s`, courbe `[0.22, 1, 0.36, 1]` (sortie douce).
- Hover cartes : `-translate-y-1` + changement d'ombre + zoom image `scale-105` (`500 ms`).
- Modales : backdrop `blur` + panneau `y+60 →0`.
- Respect strict de `prefers-reduced-motion: reduce`.

##8. Accessibilité

- Focus : anneau `2 px turquoise` visible au clavier.
- Contrastes : navy sur blanc ≈ `14:1`, blanc sur navy ≈ `13:1`, navy sur orange ≈ `9:1`.
- Lien d'évitement « Aller au contenu principal », `aria-label` sur tous les boutons icônes, `aria-pressed` sur les filtres, `role="dialog"` + `aria-modal` sur les fenêtres.
