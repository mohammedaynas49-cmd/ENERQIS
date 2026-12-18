# ENERQIS — Site web institutionnel

Site vitrine professionnel du cabinet **ENERQIS** (conseil en énergie, santé-sécurité au travail, environnement et management de projet — Casablanca, Maroc).

> **Engineering Energy. Ensuring Safety. Driving Progress.**

---

## 🚀 Démarrage

```bash
npm install
npm run dev        # serveur de développement → http://localhost:5173
```

Build de production :

```bash
npm run build      # vérification TypeScript + bundle Vite dans dist/
npm run preview    # prévisualisation du build
```

## 🌐 Mise en ligne

Guide pas à pas (Supabase → GitHub → Vercel → domaine) : **[DEPLOIEMENT.md](DEPLOIEMENT.md)**.
L'API fonctionne en dev (fichiers JSON) et en production (Supabase) avec le
**même code** : `server/router.ts` est monté par `vite.config.ts` (dev) et par
`api/[[...slug]].ts` (Vercel).

## 🧭 Architecture

```
enerqis/
├── index.html              # SEO de base (titre, meta description, OG, favicon)
├── vite.config.ts          # Vite + React + Tailwind v4 + API intégrée (/api/*)
├── data/                   # Données persistées (messages, articles) — créées à la volée
├── public/images/          # Photographies et visuels du site
└── src/
    ├── index.css           # Design System : tokens @theme (couleurs, ombres, polices)
    ├── App.tsx             # Routage (React Router)
    ├── data/               # ★ Tout le contenu éditorial est modifiable ici
    │   ├── site.ts         #   coordonnées, slogan, chiffres clés, valeurs, navigation
    │   ├── expertises.ts   #   les 4 domaines d'expertise (contenus détaillés)
    │   ├── services.ts     #   catalogue des 7 services
    │   ├── formations.ts   #   catalogue des 8 formations (fiches complètes)
    │   ├── references.ts   #   réalisations (projets de démonstration identifiés)
    │   └── types.ts        #   typage TypeScript du contenu
    ├── components/
    │   ├── Logo.tsx        # wordmark ENERQIS
    │   ├── layout/         # Navbar (fixe + sous-menu), Footer, boutons flottants
    │   ├── ui/             # Button, Reveal/Stagger (animations), SectionHeading,
    │   │                   # PageHero, Counter (compteurs), CTABand
    │   └── forms/          # ContactForm (contact / devis / formation) — envoi réel
    └── pages/              # Accueil, À propos, Expertises (+4 détails), Services,
                            # Références, Formation, Actualités (+article), Contact,
                            # Administration,404
```

## ⚙️ Fonctionnalités techniques

| Fonctionnalité | Implémentation |
|---|---|
| **Carrousel d'actualités** | Grand bloc central de la page d'accueil — articles **sélectionnés par l'admin**, bascule **uniquement manuelle** (flèches, pastilles, clavier ←/→, balayage tactile), sans défilement automatique. |
| **Textes éditables** | Onglet **Textes** de l'administration : titres, paragraphes et CTA modifiables sans toucher au code (stockés dans `data/texts.json`, réinitialisables). |
| **Pages éditables** | Onglet **Pages** : expertises, services, formations et références modifiables sans toucher au code (badges « modifié », réinitialisation par section). |
| **Téléversement d'images** | Champ image avec aperçu + bouton « Téléverser une image » (dev : `public/uploads/` ; production : bucket Supabase `site-images`,5 Mo max). |
| **Formulaires réels** | `POST /api/messages` — contact, devis, formation, newsletter. Stockage JSON côté serveur. |
| **Antispam** | Champ honeypot caché + délai minimum de saisie (2,5 s) + validation serveur. |
| **Administration** | `/admin` — messages (lecture/suppression), articles (création/édition/**sélection pour le carrousel** + image téléversable), **textes du site**, **pages** (expertises/services/formations/références). Mot de passe : `enerqis2026` en dev ; en production, protégé côté serveur par `ADMIN_PASSWORD` (en-tête `x-admin-password`). |
| **Articles administrables** | API CRUD `/api/articles` — modifiables depuis l'admin sans toucher au code. |
| **Animations** | Framer Motion (apparitions au défilement, cascade, compteurs, modales) — respect de `prefers-reduced-motion`. |
| **Graphiques** | Recharts — visualisations illustratives sur les pages Énergie et Environnement. |
| **Responsive** | Mobile (burger + panneau), tablette, desktop — testé de390 px à1440 px sans débordement. |
| **SEO** | Titre + meta description uniques, `lang="fr"`, un seul `<h1>`/page, images avec `alt`, balises OG. |
| **Accessibilité** | Lien d'évitement, `aria-*` (menu, filtres, modales, formulaires), focus visible, contrastes soignés. |
| **WhatsApp** | Bouton flottant → `wa.me/212661658302` + CTA dans le pied de page. |

## 📝 Contenus à personnaliser avant mise en ligne

1. **Chiffres clés** — `src/data/site.ts` → `STATS` : valeurs de démonstration, à remplacer par les indicateurs réels *(aucun chiffre inventé n'est présenté comme réel)*.
2. **Références clients** — `src/data/references.ts` : projets **explicitement identifiés « Démonstration »** ; à remplacer par les missions autorisées.
3. **Réseaux sociaux** — `src/data/site.ts` → `CONTACT.social` : renseigner les URLs LinkedIn/Facebook (les icônes s'affichent automatiquement dès qu'elles sont renseignées).
4. **Coordonnées** — `src/data/site.ts` → `CONTACT`.
5. **Articles** — gérables depuis `/admin` (6 publications de départ) ; la case « Afficher dans le carrousel » (ou l'icône 📰 en liste) choisit celles mises en avant sur l'accueil, et le champ « Image » personnalise leur visuel (repli selon la catégorie).
6. **Textes des pages** — éditables depuis `/admin` → onglet **Textes** (hero, sections, CTA, pied de page, bannières intérieures) avec bouton « Tout réinitialiser ». Coloration possible via `{vert}…{/vert}`, `{soleil}…{/soleil}`, `{turquoise}…{/turquoise}` dans les titres.
7. **Images** — `public/images/` (remplaçables une à une, même nom de fichier) **ou** téléversées depuis l'admin.
8. **Expertises / Services / Formations / Références** — éditables depuis `/admin` → onglet **Pages** (sans toucher au code).

## 🧪 Qualité

- `npx tsc --noEmit` — TypeScript strict sans erreur.
- `qa-func.mjs` — **53 tests automatisés** (Playwright) : responsive, navigation, filtres, modales, formulaires réels, administration, SEO, accessibilité.
- `qa-news.mjs` — **25 tests** : carrousel d'actualités (bascule manuelle, absence d'autoplay, sélection admin) et édition des textes.
- `qa-admin2.mjs` — **17 tests** : téléversement d'images, API/pages (enregistrement, réaffichage, réinitialisation), onglet Pages.
- `qa-auth.mjs` — **12 tests** : protection de l'API par `ADMIN_PASSWORD` (401 sans/mauvais mot de passe).
- `qa-shots.mjs` — captures d'écran de contrôle avec déclenchement des animations.

```bash
node qa-func.mjs     # suite principale (site en fonctionnement requis)
node qa-news.mjs     # carrousel + textes éditables
node qa-admin2.mjs   # pages éditables + téléversement
node qa-auth.mjs     # lancement temporaire d'un serveur protégé (port5199)
```

## 🗄️ API (intégrée au serveur Vite)

| Méthode | Route | Rôle |
|---|---|---|
| POST | `/api/messages` | Enregistrer un message (contact/devis/formation/newsletter) |
| GET | `/api/messages` | Lister les messages (admin) |
| PATCH | `/api/messages/:id` | Basculer lu/non-lu |
| DELETE | `/api/messages/:id` | Supprimer un message |
| GET | `/api/articles` | Lister les articles (drapeau `ticker` = sélection carrousel, `image` optionnelle) |
| GET | `/api/texts` | Récupérer les textes modifiés par l'admin |
| PUT | `/api/texts` | Enregistrer tous les textes du site |
| DELETE | `/api/texts` | Réinitialiser tous les textes aux valeurs d'origine |
| POST | `/api/articles` | Créer un article |
| PUT | `/api/articles/:id` | Modifier un article |
| DELETE | `/api/articles/:id` | Supprimer un article |
| GET | `/api/pages` | Contenu éditable des pages (expertises/services/formations/références) |
| PUT | `/api/pages/:section` | Enregistrer une section (`value` = tableau) |
| DELETE | `/api/pages/:section` | Réinitialiser une section aux valeurs d'origine |
| POST | `/api/upload` | Téléverser une image (`{name, type, data(base64)}`) → `{url}` |

> **Production** : si `ADMIN_PASSWORD` est défini, toutes les écritures (et la
> lecture des messages) exigent l'en-tête `x-admin-password` envoyé par
> l'interface d'administration ; les GET publics et `POST /api/messages`
> (formulaire) restent ouverts. En dev local, la variable est absente et
> l'API se comporte comme avant.

## 📄 Licence / contenus

Photographies et illustrations générées pour ce projet. Textes rédigés pour ENERQIS — les normes citées (ISO 9001/14001/45001/50001, PMI/PMP, lois marocaines47-09 et28-00, décret2-03-374) le sont à titre informatif.
