# Plan de contenu saisonnier — hiver 2026-2027

> OS SEO · état · créé 2026-11-04. Objectif : capter la demande saisonnière (Black
> Friday, Noël, fin d'année fiscale, édition 2027, résolutions janvier) avec des
> articles **neufs** (pas des refresh), publiés dans la bonne fenêtre, sur les 8
> marchés. Règle d'or : **honnêteté des chiffres** (leçon Bleap — jamais de cashback
> ou taux surévalué), CTA affiliés en `rel="sponsored"`, maillage vers `/compare`
> et les money pages.

## 0. Avant de générer — garde anti-doublon (OBLIGATOIRE)

On ne connaît l'inventaire réel du blog que via Supabase. Lancer d'abord :

```
set -a && source .env && set +a
SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/refresh-blog-articles.mjs --dry-run --bump-year
```

→ donne la liste des `topic_key` existants + les titres à année périmée. Pour chaque
sujet ci-dessous, vérifier qu'aucun `topic_key` proche n'existe déjà. S'il existe et
qu'il est evergreen → **refresh + bump-year** plutôt que créer. S'il est vraiment
saisonnier (Noël, Black Friday, millésime 2027) → **créer** (un cadeau de Noël 2025
ne se "rafraîchit" pas, il se remplace par l'édition 2026).

## 1. Calendrier (on est le 4 nov. — fenêtres critiques)

| # | Sujet | Fenêtre de publi | Marchés | Pourquoi maintenant |
|---|-------|------------------|---------|---------------------|
| S1 | **Black Friday / Cyber Monday cartes crypto 2026** | **immédiat → 24 nov.** | tous | Pic de recherche fin nov. ; promos d'inscription/cashback des émetteurs. Périssable. |
| S2 | **Offrir une carte crypto — guide cadeaux de Noël 2026** | **mi-nov. → 20 déc.** | tous | Intent "idée cadeau crypto" ; angle débutant, fort volume déc. |
| S3 | **Fin d'année fiscale crypto : quoi faire avant le 31 déc.** | **20 nov. → 28 déc.** | FR, BE, DE, AT, ES, IT, PT, UK (nuances par pays) | Optimisation avant clôture ; très fort intent, peu de concurrence localisée. |
| S4 | **Meilleures cartes crypto 2027 (édition)** | **26 déc. → 5 janv.** | tous | Les gens cherchent "… 2027" dès le passage d'année ; devance les concurrents. |
| S5 | **Débuter la crypto en 2027 / résolutions** | **1er → 15 janv.** | tous | Vague "nouvelle année, nouveau budget" ; capte le débutant via la carte. |

Priorité d'exécution : **S1 → S3 → S2 → S4 → S5** (S1 et S3 périment vite ; S4/S5 ont une
fenêtre fixe au nouvel an).

## 2. Sujets détaillés + slugs (6 langues de contenu, 1 `topic_key`)

Markets : `fr` sert FR+BE, `de` sert DE+AT, plus `es` `it` `en`(UK) `pt`.

### S1 — Black Friday  ·  `topic_key: seasonal-black-friday-2026`
- fr : `black-friday-cartes-crypto-2026`
- de : `black-friday-krypto-karten-2026`
- es : `black-friday-tarjetas-crypto-2026`
- it : `black-friday-carte-crypto-2026`
- en : `black-friday-crypto-cards-2026`
- pt : `black-friday-cartoes-crypto-2026`
- Angle : recenser les offres d'inscription/cashback réellement actives, tableau
  honnête (taux de base, pas promo gonflée), date de fin de promo, "vaut le coup / à éviter".

### S2 — Cadeau de Noël  ·  `topic_key: seasonal-gift-xmas-2026`
- fr : `offrir-carte-crypto-cadeau-noel-2026`
- de : `krypto-karte-verschenken-weihnachten-2026`
- es : `regalar-tarjeta-crypto-navidad-2026`
- it : `regalare-carta-crypto-natale-2026`
- en : `crypto-card-gift-guide-christmas-2026`
- pt : `oferecer-cartao-crypto-natal-2026`
- Angle : guide débutant "quelle carte offrir / comment", budget, cartes sans frais
  pour un proche non-crypto, prudence (ce n'est pas un conseil d'investissement).

### S3 — Fin d'année fiscale  ·  `topic_key: seasonal-year-end-tax-2026`
- fr : `fiscalite-crypto-fin-annee-2026-que-faire`
- de : `krypto-steuer-jahresende-2026`
- es : `fiscalidad-crypto-fin-de-ano-2026`
- it : `fiscalita-crypto-fine-anno-2026`
- en : `crypto-tax-year-end-2026-uk`
- pt : `fiscalidade-crypto-fim-de-ano-2026`
- Nuances par marché (à intégrer dans chaque variante, pas de copier-coller) :
  - FR/BE : flat tax 30 %, abattement, déclaration ; BE pas d'impôt plus-value si "bon père de famille".
  - DE/AT : exonération après **1 an** de détention → arbitrage de date de vente avant/après.
  - ES : tranches 19-28 %, Modelo 100/721.
  - IT : 26 %, seuil/soglia.
  - PT : 28 % si détention **< 365 jours** → décision de timing fin d'année.
  - UK : CGT allowance, année fiscale avril mais planification calendaire utile.
  - Disclaimer "pas un conseil fiscal, consultez un professionnel".

### S4 — Édition 2027  ·  `topic_key: seasonal-best-cards-2027`
- fr : `meilleures-cartes-crypto-2027`
- de : `beste-krypto-karten-2027`
- es : `mejores-tarjetas-crypto-2027`
- it : `migliori-carte-crypto-2027`
- en : `best-crypto-cards-2027-uk`
- pt : `melhores-cartoes-crypto-2027`
- Angle : classement millésimé, tableau, "ce qui change vs 2026". ⚠️ **ne pas**
  cannibaliser la money page evergreen `/best` — article = édition datée qui pointe
  vers la money page ; lien réciproque.

### S5 — Débuter en 2027  ·  `topic_key: seasonal-start-2027`
- fr : `debuter-crypto-carte-2027-guide`
- de : `krypto-einsteigen-karte-2027`
- es : `empezar-crypto-tarjeta-2027`
- it : `iniziare-crypto-carta-2027`
- en : `getting-started-crypto-card-2027`
- pt : `comecar-crypto-cartao-2027`
- Angle : résolutions, choisir une 1re carte sans frais, étapes concrètes, prudence.

## 3. Brief de génération (à coller dans le générateur / prompt)

Pour **chaque** sujet, produire la version FR puis traduire vers de/es/it/en/pt
(mêmes faits, localisés — devise, fiscalité, marché — jamais une trad mot-à-mot).

Contraintes de rédaction :
- Structure : intro accrocheuse, ≥ 4 H2, tableau comparatif Markdown, listes, conclusion
  avec CTA naturel vers `[CryptoCardCompare](/compare)` + 1-2 money pages pertinentes.
- **Honnêteté chiffrée** : taux de cashback = taux de **base réel** (jamais le palier
  staking/promo comme titre) ; frais annuels exacts ; devise locale (£ pour UK, € sinon).
- E-E-A-T : ton d'expert, source/méthodo, date de revue, disclaimer fiscal/non-conseil.
- Affiliation : tout CTA sortant émetteur en `rel="sponsored"` (composant `AffiliateButton`).
- SEO : `meta_title` 55-60 car. avec l'année ; `meta_description` 150-160 ; tags en
  minuscules sans accents ; slug = celui du §2.
- Schema : Article + FAQPage (3-5 Q/R) ; BreadcrumbList géré par le gabarit.
- Fraîcheur : laisser le script poser le marqueur `data-freshness` (ne pas l'écrire à la main).
- Longueur cible : 1 000-1 400 mots.

## 4. Pipeline d'exécution (par sujet)

1. `--dry-run --bump-year` → confirmer qu'aucun `topic_key` ne doublonne (garde §0).
2. Générer FR (generate-article / AdminBlog) → relire les chiffres (anti-Bleap).
3. Traduire → de/es/it/en/pt, localiser fiscalité + devise.
4. Insérer les 6 lignes avec le **même `topic_key`** (§2) + `category` saisonnière si utile.
5. Hero image (edge function) → propagée par `topic_key`.
6. Quality-gate blog + `node scripts/gen-blog-sitemap.mjs`.
7. Commit + push → le déploiement nightly régénère sitemaps + `llms-full.txt`.
8. (option) IndexNow ping sur les nouvelles URLs.

## 5. Récurrence

- Caler un rappel annuel : **1er nov.** → lancer S1-S3 ; **26 déc.** → S4-S5.
- Au tournant d'année : `refresh-blog-articles.mjs --bump-year --year=2027` sur les
  evergreen (money pages), + créer les éditions millésimées (S4).
