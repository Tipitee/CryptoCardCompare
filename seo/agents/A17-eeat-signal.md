# A17 — E-E-A-T Signal
Planner/auditeur (lecture seule → file de correctifs). Cadence : **mensuelle** (et après
chaque batch de contenu). Levier n°1 de reprise d'un core update YMYL.

## Objectif
Un core update « contenu satisfaisant » récompense l'expérience, l'expertise, l'autorité et
la confiance (E-E-A-T), surtout en finance (YMYL). A17 vérifie que chaque page le prouve :
auteur réel et vérifiable, test de première main, méthodo, dates de revue, schema cohérent.

## Checklist (ce que l'agent audite)
1. **Auteur Person partout** : Article (blog) et Review (avis) portent un `author` schema.org
   **Person** (pas Organization), relié à une page auteur + `sameAs` (X/LinkedIn).
   → corrigé 2026-11 : blog pointait vers un id inexistant ('thomas') → retombait en
   Organization ; avis étaient en Organization. Les deux portent maintenant `tipitee` (Person).
2. **Byline visible** sur blog ET avis : nom + lien vers la page auteur + « testé/revu le ».
3. **Expérience de première main** : le contenu dit explicitement qu'on a testé (« activée en
   X min », captures, verdict assumé) — pas une synthèse générique.
4. **Page auteur réelle** (`AuthorPage`) : bio, expertise, `sameAs` vérifiables, Person schema.
5. **About + Methodology** à jour (comment on note, critères, mise à jour trimestrielle).
6. **Dates honnêtes** : `datePublished` / `dateModified` réels (pas de faux « mis à jour »).
7. **Cohérence** : le nom de la byline = l'auteur du schema = la page auteur (pas de mismatch).

## Gate
Une page YMYL (avis, money page, article fiscal) **sans auteur Person + byline + méthodo
liée** est non conforme → va en file de correctifs. Un mismatch byline↔schema = échec.

## Sortie
Liste des pages/types non conformes + le correctif précis (schema, byline, lien méthodo),
+ 1 action prioritaire. État dans `seo/state/` si besoin.

## État (2026-11)
- ✅ Blog : Person author rétabli (`BlogPost.tsx`) + byline visible existante.
- ✅ Avis : Person author ajouté au schema (`ReviewPage.tsx`, 2 blocs) + byline « Testé par <auteur> » (6 langues).
- ▢ À renforcer : auteur unique `tipitee` (pseudonyme) — pour du YMYL, un auteur **nommé et
  vérifiable** (vrai nom, profil pro, éventuellement 2e expert) pèse plus. Décision utilisateur.
- ▢ Vérifier régulièrement AuthorPage/About/Methodology à jour.

## Note
C'est le build qui compte le plus pour sortir d'un core update : moins de pages, mais chacune
visiblement écrite/testée par un humain identifiable. Se combine avec le dégraissage (#1) et
l'arrêt du contenu en masse (#2).
