# 🚀 Mise en ligne du site ENERQIS (Vercel + Supabase)

Ce guide mène du code actuel à un site en ligne, avec l'administration
(`/admin`) entièrement fonctionnelle : messages, articles, textes, **pages**
(expertises / services / formations / références) et **téléversement d'images**.

> Durée estimée : **30 à45 minutes**, sans ligne de code à écrire.

---

## 0. Ce qu'il faut avoir sous la main

| Compte | Usage | Lien |
|---|---|---|
| **GitHub** | stocker le code | https://github.com |
| **Vercel** | héberger le site (gratuit) | https://vercel.com |
| **Supabase** | base de données + images (gratuit pour démarrer) | https://supabase.com |
| **Nom de domaine** *(optionnel)* | ex. `enerqis.ma` | votre registrar |

---

## 1. Étape 1 — Créer la base Supabase (10 min)

1. Créez un compte sur https://supabase.com puis **New project** :
   - *Name* : `enerqis` (ou au choix)
   - *Database password* : notez-le dans un gestionnaire de mots de passe
   - *Region* : choose **EU (Frankfurt)** — le plus proche du Maroc
2. Attendez que le projet soit « Ready ».
3. Dans le menu de gauche : **SQL Editor** → **New query** → collez
   l'intégralité du fichier [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
   *(Crée la table de contenu `site_data` et le bucket d'images `site-images`.)*
4. Allez dans **Project Settings → API** et copiez :
   - `Project URL` → valeur de `SUPABASE_URL`
   - `service_role` `secret` → valeur de `SUPABASE_SERVICE_ROLE_KEY`
   *(Ne jamais publier ces valeurs — elles vont dans Vercel, pas dans le code.)*

---

## 2. Étape 2 — Publier le code sur GitHub (10 min)

Sur votre machine, dans le dossier du projet :

```bash
git init                      # déjà fait si .git/ existe
git add .
git commit -m "Site ENERQIS — version initiale"
```

Puis créez un dépôt sur https://github.com (bouton *New repository*,
nom `enerqis`, vide) et publiez :

```bash
git remote add origin https://github.com/VOTRE-COMPTE/enerqis.git
git branch -M main
git push -u origin main
```

*(Les données locales `data/*.json` et les images téléversées sont ignorées
par `.gitignore` : seul le contenu du code part sur GitHub.)*

---

## 3. Étape 3 — Déployer sur Vercel (10 min)

1. Connectez-vous à https://vercel.com → **Add New → Project**.
2. Importez le dépôt GitHub `enerqis` (autorisez l'accès GitHub si demandé).
   Vercel détecte **Vite** automatiquement :
   - *Framework Preset* : Vite
   - *Build Command* : `npm run build`
   - *Output Directory* : `dist`
3. Avant de déployer, ouvrez **Environment Variables** et ajoutez :

   | Nom | Valeur |
   |---|---|
   | `SUPABASE_URL` | *(URL de l'étape 1)* |
   | `SUPABASE_SERVICE_ROLE_KEY` | *(clé `service_role` de l'étape 1)* |
   | `ADMIN_PASSWORD` | *(le mot de passe que vous choisissez pour /admin)* |
   | `VITE_ADMIN_PASSWORD` | *(la même valeur que `ADMIN_PASSWORD`)* |

4. Cliquez **Deploy**. Attendez la fin : vous obtenez une URL du type
   `enerqis.vercel.app` 🎉

---

## 4. Étape 4 — Vérifier le site en ligne

| Vérification | Où | Résultat attendu |
|---|---|---|
| Page d'accueil | URL racine | Carrousel d'actualités en premier écran |
| Formulaire | `/contact` | Envoyer un test → visible dans `/admin` → **Messages** |
| Connexion admin | `/admin` | Votre `ADMIN_PASSWORD` (plus `enerqis2026`) |
| Édition d'un texte | `/admin` → Textes | Modifier, enregistrer, recharger : le changement est là |
| Téléversement | `/admin` → Articles → Nouvel article → *Téléverser une image* | Aperçu + image visible sur le site (stockée dans Supabase) |
| Édition d'une page | `/admin` → Pages | Modifier un service → visible sur `/services` |

---

## 5. Étape 5 — Mettre son nom de domaine *(optionnel)*

1. Dans Vercel : **Project → Settings → Domains** → ajoutez `www.votre-domaine.ma`.
2. Chez votre registrar, créez les enregistrements DNS indiqués par Vercel
   (généralement un `A` vers `76.76.21.21` et un `CNAME www`).
3. HTTPS est provisionné automatiquement (Let's Encrypt).

---

## 6. Le quotidien : mettre le site à jour sans toucher au code

Tout se fait depuis **`votre-domaine/admin`** :

| Onglet | Ce qu'on y fait |
|---|---|
| **Messages** | Consulter / marquer lu / supprimer les demandes reçues |
| **Articles** | Créer, modifier, supprimer une publication ; case « Afficher dans le carrousel » ; **téléverser son image** |
| **Textes** | Modifier les titres, paragraphes, CTA, pied de page, bannières… (~34 textes) + « Tout réinitialiser » |
| **Pages** | Modifier les **expertises, services, formations et références** (titres, listes, livrables, programme, résultats…) ; badge « modifié » + « Réinitialiser » par section |

**Bon à savoir**
- Les modifications sont enregistrées immédiatement (base Supabase) et
  visibles après rechargement de la page.
- Les images téléversées sont stockées dans le bucket `site-images` de
  Supabase (5 Mo maximum, JPEG/PNG/WebP/GIF/AVIF).
- En cas d'erreur « Stockage d'images non configuré » : les variables
  `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` manquent dans Vercel.
- En cas de «401 Non autorisé » sur un enregistrement : le mot de passe
  tapé dans `/admin` ne correspond plus à `ADMIN_PASSWORD` — reconnectez-vous.

---

## 7. Dépannage

| Symptôme | Cause probable | Solution |
|---|---|---|
| Page blanche après déploiement | Mauvais *Output Directory* | `dist` dans les settings Vercel |
| `/api/…` renvoie404 sur le domaine | Rewrite manquant | Vérifier que `vercel.json` est bien présent à la racine |
| Les textes/pages régressent après un deploy | Variable `SUPABASE_*` absente | Ajouter les variables puis *Redeploy* |
| Images non affichées en ligne | Bucket non créé | Relancer `supabase/schema.sql` |
| Le dev local ne montre plus les modifs | — | Le dev local utilise `data/*.json` : normal, la prod lit Supabase |

---

## 8. Architecture technique (résumé)

```
src/…                  → application React (Vite)
server/router.ts       → API partagée (dev + production)
vite.config.ts         → monte ce routeur en middleware en développement
api/[[...slug]].ts     → même routeur exposé en fonction Vercel
supabase/schema.sql    → table site_data + bucket site-images
data/*.json            → stockage local en développement uniquement
```

Le basculement dev/production est automatique : sans variables
d'environnement, tout fonctionne en local avec les fichiers JSON ;
avec `SUPABASE_*`, les mêmes routes lisent/écrivent dans Supabase.
