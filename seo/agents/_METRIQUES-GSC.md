# Source des métriques Google Search Console — référence UNIQUE pour tous les agents

Tous les agents et tâches planifiées lisent ce fichier pour savoir OÙ prendre les chiffres GSC.
Si la source change (secret, abonnement, nouveau connecteur), on modifie CE fichier, pas les 7 prompts.
Propriété : `sc-domain:topcryptocards.eu`. Toujours dater les chiffres (date de fraîcheur de la source).

## Cascade (prendre la PREMIÈRE source disponible, dire laquelle dans la sortie)

### 1. Dépôt — workflow GitHub « GSC pull » (source durable, gratuite)
Écrit chaque jour vers 05:23 UTC sur `origin/main` (dossier local parfois en retard → toujours lire via git) :

| Fichier | Contenu | Dimensions |
|---|---|---|
| `seo/gsc-data/daily.csv` | clics/impressions/CTR/position par jour | Date |
| `seo/gsc-data/queries.csv` | requêtes, 90 j | Top queries |
| `seo/gsc-data/pages.csv` | pages, 90 j | Top pages |
| `seo/gsc-data/query-page-28d.csv` | requête × page, 28 j (25 000 lignes) | Query, Page |
| `seo/gsc-data/countries-28d.csv` | pays, 28 j | Country |

- Lecture : `git fetch -q origin main && git show origin/main:seo/gsc-data/<fichier>`
- Fraîcheur : `git log -1 --format=%cd --date=short origin/main -- seo/gsc-data/daily.csv`
- Utilisable si `daily.csv` existe ET date de ≤ 4 jours. Marché = préfixe d'URL de la page (/fr/ /be/ /de/ /at/ /es/ /it/ /en/ /pt/).

### 2. Supermetrics (connecteur MCP) — tant que l'abonnement est actif
Essai qui expire le 2026-12-11 sauf achat. `data_query` avec `ds_id=GW`, `ds_accounts=sc-domain:topcryptocards.eu`,
`date_range_type=last_28_days` (ou custom), `compress=true`. IDs de champs vérifiés :
- dimensions : `Date`, `query`, `page`, `pagepath`, `pathlevel1` (= marché), `country` (code ISO-3), `yearweekiso_daterange`
- métriques : `clicks`, `impressions`, `ctr`, `position`
- Exemple tendance : `fields=Date,clicks,impressions,position`. Par marché : `fields=pathlevel1,clicks,impressions,position`.
- UN appel par run en général (deux au maximum). Si l'appel renvoie une erreur d'abonnement/expiration → passer à 3.

### 3. Dernier recours — fichiers locaux
`seo/gsc-data/queries.csv` / `pages.csv` du dossier local (export manuel). Indiquer leur date (`git log -1 --format=%cd -- <fichier>`).
Plus de 10 jours → écrire « DONNÉES GSC PÉRIMÉES (date) » en tête de sortie.

### Aucune source
Écrire en tête : « ⚠️ Données GSC indisponibles : configurer le secret GitHub GSC_SA_JSON (voir .github/workflows/gsc-pull.yml) ». Ne jamais inventer un chiffre.

## Règles communes
- Ne jamais lisser une baisse ; segmenter par marché ; money pages : toute baisse est signalée.
- GSC a 2-3 jours de latence : comparer des périodes complètes (7 j vs 7 j précédents, 28 vs 28).
- Les impressions « (unknown) » / requêtes anonymisées existent : ne pas les traiter comme une requête.
