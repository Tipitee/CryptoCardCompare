# SOP éditoriale — « bon à publier » (anti scaled-content)

> Objectif : couvrir les 8 marchés **sans empreinte d'automatisation**. Google ne
> pénalise pas l'IA ; il pénalise le contenu produit en masse, interchangeable, sans
> valeur ni propriétaire humain. Chaque publication passe cette checklist. En cas de
> doute sur un critère → l'article reste en brouillon.

## Règle d'or
On publie **moins, mais mieux**. Mieux vaut 2 articles vraiment utiles/semaine que 10
traductions mécaniques. Un humain valide chaque mise en ligne (pas de cron → live).

## Checklist « bon à publier » (tout doit être coché)

### 1. Valeur & originalité
- [ ] Apporte **au moins un élément que l'IA seule ne produit pas** : un chiffre de notre
      étude (ex. 34 % du cashback promis), un test concret (« activée en X min »), un
      **verdict assumé**, une capture, une donnée à jour vérifiée.
- [ ] Répond à une **intention réelle** (vue dans GSC / mapping requêtes), pas « pour faire du volume ».
- [ ] N'est pas un quasi-doublon d'une page existante (sinon : enrichir l'existant, pas créer).

### 2. Localisation réelle (par marché, pas traduction clonée)
- [ ] **Fiscalité locale** si pertinent : PT 28 %/<365 j, DE exonération >1 an, BE 33 %
      spéculatif, FR flat tax 30 %, ES 19-28 %, IT 26 %, UK CGT.
- [ ] **Émetteurs/produits locaux** : Bit2Me (ES), Trade Republic (DE), etc.
- [ ] **Devise** correcte : £ pour UK (en), € ailleurs.
- [ ] La version de chaque langue **diffère** de l'anglais/du français (fond, exemples),
      pas seulement traduite mot à mot.

### 3. Honnêteté (ligne du site)
- [ ] **Taux de cashback = taux de base réel** (jamais le palier max/promo en titre).
- [ ] Token du cashback précisé (stable vs volatil).
- [ ] Frais annuels exacts, plafonds mentionnés. Aucune exagération type « 100 % ».

### 4. E-E-A-T
- [ ] **Auteur réel** (byline + bio, cf. `authors.ts`).
- [ ] Mention « Mis à jour / Vérifié le <date> ».
- [ ] CTA affiliés en `rel="sponsored"`, disclosure présente.

### 5. Technique
- [ ] Longueur ≥ ~700 mots de contenu utile (pas du remplissage).
- [ ] `meta_title` 55-60, `meta_description` 150-160, slug propre, `topic_key` partagé.
- [ ] Schema Article + FAQ ; maillage interne vers 1-2 pages pertinentes.

## Cadence
- Pas de créneaux fixes en masse. **1-2 pièces vraiment localisées / semaine max**, horaires variés.
- Génération auto = **brouillons uniquement** (`auto-article.yml` NEUF en pause ; dispatch manuel à la demande).
- Refresh de l'existant (freshness) : OK en continu.
- Ne jamais publier le backlog en lot : sélectionner les meilleurs, éditer, publier au compte-gouttes.

## Garde-fou automatique
`scripts/insert-draft-articles.mjs` applique un **quality-gate** : il refuse d'insérer un
article trop court, sans champs requis, ou quasi identique à une autre langue du même
`topic_key` (signale une traduction non faite). Voir `--help` du script.
