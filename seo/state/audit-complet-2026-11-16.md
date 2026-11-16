# Audit complet du site — 2026-11-16

Méthode : santé code (tsc/eslint/build), vérifs live (web), sitemaps/robots, données,
cohérence contenu. Priorisé par impact.

## 🟥 P0 — À corriger vite

### 1. Krak Card : « up to 100% crypto cashback » (incohérent + exagéré)
En live, la fiche `/en/cards/kraken-krak-card` a un **titre honnête** (« 1% cashback »)
mais une **meta-description et un contenu qui disent « up to 100% crypto cashback »**
(répété). Donc contradiction dans le même `<head>` (titre 1% vs description 100%) — et
c'est le travers d'exagération que le site reproche aux concurrents (ex. Bleap).
Source : l'article Supabase de la carte (meta_description + content), pas le template.
→ **Corriger l'article Krak en base** : cashback = 1% (base), retirer/encadrer « 100% »
(au mieux : mentionner une éventuelle promo de lancement avec dates, pas en headline).
→ **Vérifier les autres fiches** pour le même motif (meta_description/contenu Supabase
contenant « 100% », « up to X% » non encadré). Un script d'audit Supabase est conseillé.

### 2. Dernier lot on-page NON poussé
`src/data/brandConfig.ts` (dé-cannibalisation hubs Bybit+Coinbase), `scripts/indexnow.mjs`
(--from-sitemaps) et `seo/state/authority-priorities-2026-11.md` sont **modifiés mais pas
commités** → pas en ligne. À pousser (voir commandes en fin).

## 🟧 P1 — Technique (globalement sain)

### 3. Doublons trailing-slash — en voie de résolution
116 chemins ont des impressions sur `/x` ET `/x/` (héritage migration). Vérifié : `/x/`
**redirige bien** (308) vers `/x`, canonical sans slash. Google consolide tout seul.
→ Après push + déploiement : `node scripts/indexnow.mjs --from-sitemaps` (2 186 URL
canoniques) pour accélérer.

### 4. Autorité = le vrai plafond
La plupart des pages de marque/money rankent **page 3-6** → frein off-page, pas on-page.
→ Exécuter l'outreach déjà outillé (`seo/EMAILS-OUTREACH.md`, cibles dans
`seo/state/authority-priorities-2026-11.md`).

### 5. Indexabilité / robots / sitemaps : OK
robots.txt correct (Allow /, params & admin en Disallow, crawlers IA autorisés),
`sitemap-index.xml` → 18 sous-sitemaps référencés, canonicals sans slash. RAS.

## 🟨 P2 — Hygiène code (non bloquant)

### 6. 129 erreurs ESLint
Surtout `@typescript-eslint/no-explicit-any`, `prefer-const`, `no-unused-vars`,
`no-irregular-whitespace` (markdown.ts). tsc ✓ et build ✓ (le déploiement lance vite
build, pas eslint) → pas bloquant, mais dette de maintenabilité à résorber (`eslint --fix`
règle 2 cas ; les `any` demandent du typage).

### 7. Bundle lourd (perf / Core Web Vitals)
Chunks : `index` ~675 kB, `ThematicPage` ~533 kB, `cardReviewsI18n` ~430 kB,
`vendor-charts` ~357 kB. → code-splitting / import dynamique (charts en lazy, découper
cardReviewsI18n par langue) pour améliorer LCP/INP, surtout mobile.

### 8. Propreté repo : OK
`.fuse_hidden*` présents sur disque mais **non suivis + ignorés** par git. Aucun secret,
aucun console.log/TODO, aucun `http://` en dur, images Supabase servies optimisées (webp).

## 🟩 P3 — Contenu / CTR (déjà en cours)

### 9. CTR global très bas (~0,17% sur 5,5 mois)
On apparaît partout mais on ne convertit pas. Les titres honnêtes + schema Product/Review
sont déployés ; attendre le recrawl et **re-mesurer GSC dans ~2 semaines**.

### 10. « bleap alternatives » : 1 371 impr, pos 2.9, 0 clic
Page bien faite → quasi certainement une **AI Overview** (ou le site officiel) qui capte
le clic. À confirmer dans le navigateur ; sinon, hors de notre contrôle on-page.

### 11. Grappes de marque pos 3-6 (Krak, Bybit, Coinbase, Plutus, Gnosis)
Forte demande, mauvais rang. On-page fait (titres, dé-cannibalisation à pousser) ;
le reste = autorité (P1-4).

## Commandes (pousser le lot en attente)
```
git add src/data/brandConfig.ts scripts/indexnow.mjs seo/state/authority-priorities-2026-11.md seo/state/audit-complet-2026-11-16.md
git commit -m "SEO: de-cannibalisation hubs Bybit+Coinbase + IndexNow --from-sitemaps + audit complet nov."
git stash -u && git pull --rebase origin main && git push && git stash pop
# après déploiement :
node scripts/indexnow.mjs --from-sitemaps
```
