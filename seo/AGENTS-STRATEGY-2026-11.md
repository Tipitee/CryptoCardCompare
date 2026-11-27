# Stratégie d'agents SEO — TopCryptoCards (nov. 2026)

> Deep-dive après le crash du core update + lecture du cadre Ryze « 50 AI SEO agents ».
> **Verdict : tu n'as pas besoin de nouveaux agents — tu as déjà une armée (A1→A13),
> calquée sur le même Ryze.** Le problème est ailleurs : elle ne tourne pas en continu,
> elle est aveuglée par l'export GSC manuel, et elle n'est pas orientée récupération.
> Cette stratégie corrige ces 3 points et ajoute les 4 agents qui manquent vraiment.

---

## 1. Ce que tu as déjà (ne pas refaire)

Ton `seo/agents/` couvre l'essentiel des 6 agents « cœur » de Ryze :

| Ryze (cœur) | Chez toi | État |
|-------------|----------|------|
| Striking distance | **A6** striking-distance-miner (`/striking`) | ✅ |
| Internal link / orphan | **A7** internal-link-finder (`/links`) | ✅ |
| Content decay | **A5** decay-detector (`/decay`) | ✅ |
| Technical audit | **A3** tech-health-sentinel (`/audit`) | ✅ |
| GSC query miner | **A8** content-gap-brief (`/gap`) | ✅ (partiel) |
| Reporting (Monday) | **A12** weekly-digest (`/report`,`/digest`) | ✅ |
| + extras | A4 SERP/competitor, A9 refresh-writer, A10 localisation, A11 quality-gate, A13 card-freshness | ✅ |

Plus : `settings.json` (seuils + shortcuts), state files, maker/checker split, et la
**règle d'or anti scaled-content** (rien ne se publie sans toi). C'est plus mûr que les 50 de Ryze.

## 2. Pourquoi ça n'a pas protégé du crash (les 3 vrais trous)

1. **Pas de battement de cœur.** Les `seo/automations/*.sh` (monday/wednesday/friday) ne
   tournent pas en continu → la chute du 9 nov (−95 %) est restée invisible **2 semaines**.
   Un agent qui ne tourne pas = un fichier mort.
2. **Donnée en différé.** Les agents rank lisent un **export GSC manuel** (`seo/gsc-data/`).
   Sans export frais, aucun agent ne « voit » rien. C'est l'angle mort n°1.
3. **Pas orientée crise.** L'armée est pensée « croissance » (striking, gap, briefs), pas
   « survie core update » (détecter une chute, dégraisser, geler la production).

## 3. Les 4 agents à AJOUTER (vrais manques vs Ryze + vs ta situation)

| Nouvel agent | Job | Pourquoi (leçon du crash) | Source | Cadence |
|--------------|-----|---------------------------|--------|---------|
| **A14 — Traffic-Drop Detective** | Chaque jour : clics/impressions J vs 7j avant ; si chute > 30 % → alerte immédiate + cause probable (pages/requêtes/SERP/technique) | Aurait vu le crash le **10 nov**, pas le 24 | GSC (idéal live) | **quotidien** |
| **A15 — Algorithm Watch** | Croise la volatilité du site avec les updates Google confirmés | Aurait nommé « core update » tout de suite | WebSearch + Chart GSC | hebdo |
| **A16 — Thin/Index-Bloat Sentinel** | Liste les fiches/pages minces (trust < seuil, contenu court, no-review) encore indexées → file de noindex | Le stock mince = ce que le core update a puni | `scripts/audit-thin-cards.mjs` + Supabase | mensuel |
| **A17 — E-E-A-T Signal** | Audite auteurs, « vérifié le », méthodo, citations vs sites qui rankent | Le levier n°1 de reprise d'un core update | Repo + pages live | mensuel |

(Les autres agents Ryze — toxic link, GBP/local, video, pagination… — ne s'appliquent pas
ou peu à ton site. On ne les crée pas pour faire nombre.)

## 4. Le vrai upgrade : donnée GSC en direct (supprime l'angle mort)

Tant que la donnée vient d'un export manuel, aucun agent n'est fiable en continu. Options
(via le registre MCP de Claude) :
- **Supermetrics** ou **Adspirer** — couvrent **Search Console** (+ GA4) en lecture → les
  agents rank/decay/striking/drop tournent sur données live, sans export.
- **Ahrefs** — backlinks + AI search visibility (pour A-autorité / A15).

→ **Action :** connecter un connecteur GSC. Ça transforme A1/A5/A6/A14 de « hebdo manuel »
en « quotidien automatique » — et c'est précisément ce qui aurait évité 2 semaines d'aveugle.
(À défaut : discipline d'export GSC **hebdomadaire** dans `seo/gsc-data/`, non négociable.)

## 5. Le battement de cœur (rendre la cadence réelle)

Chaque agent devient une **tâche planifiée Claude** (section « Scheduled » de l'app ; elles
tournent dans le cloud). Le rythme :

**Mode RÉCUPÉRATION (maintenant → reprise confirmée)**
- **Quotidien** : A14 Traffic-Drop Detective (le garde du corps).
- **Hebdo (lundi)** : A1 Rank Watcher + A12 digest → 1 action < 4 h.
- **Hebdo (jeudi)** : A15 Algorithm Watch (suivre la fin du rollout + prochains updates).
- **Gelé pendant la récup** : A8/A9 (production de contenu neuf) — déjà en pause côté script.
- **1×** : A16 (finir le dégraissage), A17 (plan E-E-A-T).

**Mode CROISSANCE (une fois la courbe repartie)**
- Lundi : A1 + A5 (decay) + A12. Mardi : A3 (tech). Mercredi : A2 (IA visibility).
  Jeudi : A4 (competitor). Vendredi : A6 (striking) + A8 (gap) → briefs.
- Mensuel : A16 (thin), A17 (E-E-A-T), A13 (freshness rotation).
- Production de contenu **réactivée au compte-gouttes**, sous SOP + quality-gate (A11).

## 6. Anatomie d'un agent (rappel Ryze, déjà ton standard)
Rôle (job écrit, pas une question) · Source (connexion live > export) · Format de sortie
(table fixe, comparable semaine/semaine) · Cadence (planning) · **Gate** (un test objectif
qui peut FAIRE ÉCHOUER) · State file (mémoire hors conversation). Tes agents ont déjà les 6.

## 7. Plan d'action (ordre)
1. **Connecter GSC en direct** (Supermetrics/Adspirer) — supprime l'angle mort. *(toi, ~15 min)*
2. **Créer A14 Traffic-Drop Detective** + le planifier **quotidien**. *(le garde du corps n°1)*
3. **Planifier A1 + A12 (lundi) et A15 (jeudi)** comme tâches Claude récurrentes.
4. **Finir A16** (noindex thin déjà déployé ; vérifier qu'il ne reste rien) et **A17** (E-E-A-T).
5. Garder A8/A9 **gelés** jusqu'à reprise ; puis réactiver la croissance (section 5).

> Règle d'or maintenue : **aucun agent ne publie sans toi.** Les watchers (lecture seule)
> et les planners (écrivent dans une file) peuvent tourner seuls ; les makers, jamais.
