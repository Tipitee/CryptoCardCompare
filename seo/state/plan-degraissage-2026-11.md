# Plan #1 — Dégraissage contenu mince (récup. core update nov. 2026)

> Contexte : le November 2026 Core Update (début 9-10 nov.) a fait chuter les
> impressions de ~186/j à ~7/j. Cause probable : stock trop important de pages
> minces/programmatiques sur un site jeune à faible autorité. Objectif : concentrer
> l'autorité et le budget de crawl sur les pages à vraie valeur, en retirant de
> l'index la longue traîne de fiches obscures.

## Décision à inverser
Aujourd'hui, **toutes** les fiches disponibles (non-discontinuées) sont indexées —
y compris ~50 cartes d'émetteurs obscurs (Trust 26-35, contenu généré, aucune revue
éditoriale). Une décision passée les gardait pour le trafic longue-traîne (pos 8-15).
Post-update, ce trafic a disparu ET ces pages tirent la qualité globale vers le bas.
→ On les **noindex** (sans les supprimer : contenu conservé, juste hors index).

## Critères « page mince » → noindex + retrait sitemap
Une fiche carte est mince si **toutes** ces conditions sont vraies :
1. `trust_score < 40` (émetteur obscur / peu fiable), ET
2. pas de **revue dédiée** (absente de `cardReviews.ts`), ET
3. pas la carte principale d'une **marque hub** (`brandConfig.ts`).

On **garde indexé** : les ~26 cartes revues, les cartes des marques hub, et toute
carte `trust_score ≥ 40`. (Seuil ajustable après avoir vu la liste réelle.)

## Étapes
1. **Lister les candidats** (read-only) :
   ```
   set -a && source .env && set +a
   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/audit-thin-cards.mjs
   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/audit-thin-cards.mjs --threshold=50   # tester un autre seuil
   ```
   → donne le nombre + la liste (id, nom, trust, marchés) à noindex. On valide le seuil.
2. **Appliquer le noindex (code)** :
   - `src/pages/CardDetail.tsx` : ajouter `thin = trustScore < SEUIL && !CURATED.has(id)` au calcul `noindex`.
   - `scripts/gen-card-sitemaps.mjs` (+ brand/review) : exclure les fiches minces (filtre `trust_score`).
   - Le `CURATED` (ids à garder) = export unique partagé code + scripts, dérivé de cardReviews + brandConfig.
3. **Réduire le maillage interne** vers ces fiches (optionnel, 2e temps) : les listes
   thématiques peuvent continuer à les afficher (UX), mais on peut `rel=nofollow` ou
   les déprioriser plus tard si besoin.
4. **Déployer + IndexNow** (`--from-sitemaps`) → Google recrawle, sort les minces de l'index.
5. **Mesurer** : les pages indexées baissent (voulu), la qualité moyenne monte. Revue
   après le prochain cycle Google.

## Garde-fou
Certaines fiches minces avaient un peu de trafic de marque (ex. kardpay 468 impr avant
l'update). Ce trafic est déjà perdu post-update ; la concentration qualité prime
désormais. Si une carte obscure reprend de la demande réelle plus tard, on la fera
remonter en lui donnant une **vraie revue** (→ elle rejoint le CURATED), pas en gardant
une page mince indexée.

## Lié
- #2 (fait) : génération auto de nouveaux articles mise en pause (`auto-article.yml`),
  refresh hebdo conservé → on arrête d'ajouter du contenu mince pendant qu'on dégraisse.
- #3/4/5 : E-E-A-T, autorité/outreach, patience rollout (après #1/#2).
