# A14 — Traffic-Drop Detective
Watcher (lecture seule). **Cadence : quotidienne.** Le garde du corps du site.
Raccourci suggéré : `/drop`.

## Objectif
Détecter une chute de trafic organique **le jour où elle commence**, pas 2 semaines après.
Le crash du 9 nov 2026 (core update, −95 %) est resté invisible 2 semaines faute de
surveillance quotidienne. A14 corrige ça : il lit GSC en direct chaque jour et alerte au
moindre décrochage, avec une cause probable.

## Source de données (LIVE — Supermetrics, plus d'export manuel)
Connecteur **Supermetrics**, data source **Google Search Console** :
- `ds_id = GW`
- `ds_accounts = ["sc-domain:topcryptocards.eu"]`
- champs : `date, clicks, impressions` (+ `page`, `query`, `country` pour le triage de cause)

## Procédure (chaque matin)
1. Tirer la série quotidienne des **14 derniers jours** (date, clicks, impressions).
2. Comparer **les 7 derniers jours vs les 7 précédents** (clics ET impressions).
3. **Gate d'alerte** : déclencher si impressions OU clics 7j chutent de **> 30 %** vs les 7j
   d'avant, OU si une journée tombe à **< 30 % de la médiane des 14 jours** (chute en falaise).
4. Si alerte, isoler la cause (passes de triage) :
   - par **page** : quelles URLs ont perdu le plus (requête `page,clicks,impressions`) → technique/contenu localisé.
   - par **requête** : chute large sur toutes les requêtes → signal site (algo/manuel/technique).
   - par **pays/marché** : un seul marché ou tous → périmètre.
   - croiser avec un **update Google** connu (déléguer à A15 Algorithm Watch) et le **change-log** (déploiements récents).
5. Si chute en falaise ET globale (toutes pages/marchés) → **vérifier d'urgence** : robots.txt live,
   `meta-robots` d'une page clé, statut HTTP, Cloudflare/WAF, et GSC Actions manuelles/Sécurité.

## Format de sortie (fixe, comparable jour/jour)
```
🟢/🟠/🔴 A14 Traffic-Drop — <date>
7j : clics X (Δ% vs 7j-1) · impressions Y (Δ% vs 7j-1)
Statut : RAS / SURVEILLANCE / ALERTE
[si alerte] Cause probable : <pages | requêtes | marché | algo | technique>
[si alerte] Top pages en chute : ...
Action n°1 (< 4 h) : ...
```
Toujours finir par UNE action. En l'absence d'alerte : « RAS, rien à faire ».

## État / mémoire
Logguer chaque run (1 ligne) dans `seo/state/traffic-drop-log.md` pour garder l'historique
hors conversation (l'agent oublie entre deux runs, pas le fichier).

## Comment le lancer
- **Manuel** : « lance A14 » (je tire la donnée live et je sors le rapport).
- **Automatique** : créer une **tâche planifiée Claude** (section Scheduled) **quotidienne**
  (ex. 7 h), prompt = cette procédure. C'est le battement de cœur qui manquait.

## Note contexte (nov. 2026)
Le site est en récupération post-core-update : plancher ~3-23 impressions/jour, 0 clic.
Tant que c'est le plancher, A14 confirme « toujours bas » ; son vrai rôle commence quand
la courbe bouge — reprise (bonne nouvelle) ou nouvelle chute (à attraper en 24 h).
