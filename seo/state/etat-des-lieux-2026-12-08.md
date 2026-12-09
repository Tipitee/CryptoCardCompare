# État des lieux SEO — agents, tâches, données (2026-12-08)

> Check complet des tâches planifiées, des agents seo/agents/ et de la fraîcheur de chaque source.
> Données GSC tirées en direct via Supermetrics (sc-domain:topcryptocards.eu) le 2026-12-08.

## 1. Le constat chiffré (GSC live)
- 28 j avant (12/10 → 08/11) : **13 813 impressions, 92 clics**. 29 j après (09/11 → 07/12) : **255 impressions, 0 clic** → **−98 %**.
- Plancher actuel : ~8 impressions/jour, stable depuis 4 semaines, **aucun signe de reprise**.
- **C'est la 2e falaise identique** :
  - 28/07 : ~400/j → ~12/j, le **jour même** du commit `83548ea cloudflare: Pages Function root 302 + nightly refresh`.
  - 25-26/09 : retour à ~400/j, **4 jours après** les fix du 21/09 (`26f03b5 neutralize root Pages Function`, `8c0283e SPA passthrough -> /app.html`).
  - 09/11 : nouvelle falaise vers le **même plancher** (~8/j). Coïncide avec le début du November 2026 Core Update (confirmé SER/SEJ). Aucun commit le 08-09/11 (dernier : auto-refresh contenu le 07/11).
- Lecture : la falaise de juillet était très probablement **technique** (Pages Function). Celle de novembre est attribuée au core update dans tous les docs, mais sa forme (−98 % en 1 jour, même plancher qu'un incident technique) est atypique pour un core update. **Il faut écarter la piste technique / action manuelle avant de tout miser sur le dégraissage.**
- Les pages encore vues ont parfois de bonnes positions (bleap-alternatives pos 1, fr/carte-crypto-voyage pos 4,8) → le site est indexé mais n'est servi que sur une toute petite fraction des requêtes (signal de déclassement à l'échelle du site).

## 2. Tâches planifiées (liées au site)
| Tâche | Agent | Statut | Dernière donnée réellement écrite | Problème |
|---|---|---|---|---|
| Lundi ranking check | A1 / weekly-report | ✅ actif | report 07/12 (bloqué) | CSV GSC figés au 14/09 → **débloqué aujourd'hui** (voir §4). Étape « sync session_info » : l'outil n'existe pas, échoue à chaque run |
| Mardi tech health | A3 | ⛔ **DÉSACTIVÉE** (suspendue `device_absent`, 08/12) | tech-health.md 01/12 | Ne tournera plus tant qu'elle n'est pas réactivée |
| Mercredi citations IA | A2 | ✅ actif | share-of-voice.csv **18/11** | Runs 25/11 et 02/12 n'ont rien écrit ; perception mensuelle nov./déc. absente |
| Jeudi SERP watch | A4 | ✅ actif | serp-watch.md **26/11** | Run 03/12 n'a rien écrit. WebSearch géolocalisé US → positions FR/DE/ES/IT « à confirmer » à chaque fois (donnée peu fiable) |
| Vendredi content gap | A8 | ✅ actif | content-gap-queue.md 04/12 | 11 runs sans nouveau brief ; la stratégie nov. demande de **geler** A8 pendant la récup |
| Samedi card freshness | A13 | ✅ actif | report 05/12 | 3 changements en attente d'application (§5) |
| Lundi digest | A12 | ✅ actif | digest 07/12 | Recycle des données vieilles de 2-12 semaines |
| Export cards data | — | sans planning (manuel) | — | Autres dossiers (CryptoCard Updater / Cards) |

Cause probable des runs « vides » A2/A4 : ordinateur en veille/éteint au moment du run (même cause que la suspension de A3). Les runs sont marqués « réussis » sans que les fichiers bougent.

## 3. Agents jamais planifiés / à l'arrêt
- **A14 Traffic-Drop Detective** : conçu en **quotidien** (playbook prêt, Supermetrics GW) — **jamais planifié**. C'est l'agent qui aurait vu la chute le 10/11.
- **A15 Algorithm Watch** : prévu dans AGENTS-STRATEGY, playbook inexistant.
- **A5 decay / A6 striking-distance** : files vides depuis le 04/08 (pas de données GSC). Peuvent tourner dès maintenant sur les CSV frais.
- **A7 internal-link-finder** : jamais lancé (nécessite Supabase depuis ta machine).
- **A16 thin sentinel / A17 E-E-A-T** : dégraissage déployé le 21/11 (noindex fiches minces) ; impact non vérifié dans GSC.
- A9 refresh-writer, A10 localisation, A11 quality-gate : à la demande, OK de rester ainsi.

## 4. Données : ce qu'on a / ce qui manque
| Source | État | Action |
|---|---|---|
| GSC requêtes/pages (90 j) | ✅ **rafraîchi 08/12** via Supermetrics (1 783 requêtes, 751 pages). Anciens CSV → gsc-data/history/*-2026-09-14.csv | — |
| GSC séries jour × page / requête / pays | ✅ disponible via Supermetrics (GW authentifié) | Faire pointer A1/A5/A6/A14 dessus au lieu des CSV |
| Pérennité Supermetrics | ❓ docs = « essai » | Confirmer l'abonnement, sinon configurer `scripts/pull-gsc.mjs` (compte de service, gratuit) |
| GSC **Actions manuelles + Sécurité** | ❌ jamais vérifié (pas d'API) | **Toi, 2 min** — priorité n°1 |
| GSC **Indexation des pages** (nb indexées, tendance, motifs d'exclusion) | ❌ | Toi : capture/export du rapport |
| GSC **Statistiques d'exploration** (statut hôte, codes réponse, 08-10/11) | ❌ | Toi : Paramètres → Statistiques d'exploration |
| GSC **Inspection d'URL live** (3 money pages) | ❌ | Toi : vérifier « page indexée » + rendu Googlebot |
| Cloudflare **événements sécurité** (Googlebot bloqué/challengé ?) + historique déploiements 07-09/11 | ❌ | Toi : Security → Events, filtre bots vérifiés |
| Clics affiliés /go/ (revenu) / GA4 | ❌ aucune donnée nulle part | Brancher une source (GA4 ou logs /go/) |
| Backlinks / domaines référents | ❌ ≈ 0, aucun outil | Export GSC Liens (gratuit) au minimum |
| Bing Webmaster Tools | ❓ inscription jamais confirmée (TODO 08/2026) | Toi |
| Positions par pays | ⚠️ WebSearch US non fiable | Utiliser GSC position × pays |
| Visibilité IA | ⚠️ trou 25/11 + 02/12 | Relancer A2 |

## 5. À traiter indépendamment de l'analyse
- **Gnosis Pay** : cartes grand public coupées le **20/12/2026** → passer en `discontinued` avant cette date (card-freshness-changes.json, `node scripts/apply-card-updates.mjs`).
- Young Platform marquée à tort « dismessa » ; Revolut Metal 203,88 € ne correspond à aucun marché.
- **Soft-404** (`/de/xxx` → 200) depuis le 27/10 : le fix suggéré chaque semaine (`/* /404.html 404` dans `_redirects`) est **risqué sur Cloudflare Pages** (une règle `_redirects` passe devant les fichiers physiques — cf. leçon du 21/09) → à tester en preview, pas à coller en prod.

## 6. Séquence pour refaire une analyse complète
1. **Toi (≈15 min)** : actions manuelles + indexation + stats d'exploration + inspection 3 URLs dans GSC ; événements sécurité Cloudflare 08-10/11. → tranche « technique vs core update ».
2. **Claude** : pull Supermetrics 16 mois jour × page × pays → comparer les 3 périodes (juil., sept.-nov., post-09/11), quelles pages/marchés ont survécu, effet du noindex du 21/11.
3. **Claude** : lancer A5/A6 sur les CSV frais, puis le weekly report complet.
4. **Tâches** : réactiver A3 ; planifier A14 quotidien ; faire tirer A1 directement depuis Supermetrics ; retirer l'étape `session_info` ; geler A8.

## 7. Vérifications faites le 08/12 (GSC via Chrome)
**Verdict : piste technique / sanction écartée → déclassement qualité à l'échelle du site (core update de novembre).**
- Actions manuelles : **aucune**. Problèmes de sécurité : **aucun**.
- Indexation : **813 pages indexées**, stable depuis septembre (pas de désindexation le 09/11). Non indexées 2 320 : noindex 555 (voulu), redirections 256, **explorées non indexées 529**, **découvertes non indexées 398**, 404 313, **Google a choisi un autre canonical 200**, erreurs de redirection 36, soft 404 12.
- Statistiques d'exploration (90 j) : 9 920 requêtes, **aucune rupture le 09/11**, hôte « No problems », 86 % en 200, temps de réponse 170 ms → Googlebot n'est ni bloqué ni ralenti (Cloudflare non en cause).
- Inspection `/fr/meilleure-carte-crypto` : indexée, exploration 06/12 OK, canonical respecté.
- Exemples « explorée – non indexée » (Google les a lues et refusées) : **`/fr/cartes/kraken-krak-card`** (alors que Krak est la plus grosse demande GSC), `/de/blog/kryptokarten-steuern-in-frankreich-cashback` (article allemand sur la fiscalité française = traduction hors sujet), **`/de/blog/unsere-methodik-...`** (page méthodologie, signal E-E-A-T), `/it/alternative-kraken`, `/it/carte/wirex-elite`, `/de/physische-krypto-karte`.
- Liens externes : **11 au total** (g2 3, vibeheatmap 2, bitcointalk, gaxonline, reddit…), 10 pointent vers `/fr`.
- Données structurées vues par Google : Breadcrumbs 1, Review snippets 0, Product 0 (le schema Product+Review déployé le 10/11 n'est pas encore reconnu).
- Non vérifiable : Cloudflare et Bing Webmaster Tools (non connectés dans Chrome). Cloudflare n'est plus prioritaire vu les stats d'exploration.
- Supermetrics = **essai** → la source GSC durable reste à mettre en place (`scripts/pull-gsc.mjs` + compte de service Google Cloud).

## 8. Cloudflare (vérifié le 08/12)
- **Googlebot : 573 requêtes autorisées, 0 bloquée** (7 j, AI Crawl Control). BingBot 1,5k autorisées. → Cloudflare n'est pas la cause de la chute de novembre (confirme les stats d'exploration GSC).
- **Mais Cloudflare bloque des robots IA que robots.txt autorise** : règle managée « Block AI training crawlers for Bot Preference Sync disallow » (Cloudflare Bot Management rules for all plans).
  - Bloqués (7 j) : **GPTBot 134**, **PerplexityBot 35** (crawler de recherche Perplexity, celui que A2 mesure), Meta-ExternalAgent 786, Bytespider 199, Amazonbot 68, PetalBot 36.
  - Autorisés : OAI-SearchBot 208, ChatGPT-User 50, Applebot 27, Claude-User 3. ClaudeBot / Claude-SearchBot : 0 requête.
  - Contradiction avec la stratégie GEO (commit a5185f7 « robots.txt autorise les crawlers IA ») et avec le check A3 qui ne lit que robots.txt → **A3 affiche ✅ alors que GPTBot et PerplexityBot prennent un blocage**. Cohérent avec 0/25 en visibilité IA.
  - Fix (toi, Cloudflare → topcryptocards.eu → AI Crawl Control → Security) : passer au minimum **PerplexityBot** et **GPTBot** en Allow (ou désactiver le blocage des crawlers d'entraînement IA). Garder Bytespider/Meta bloqués si tu veux.
- Déploiements Pages : redéploiement nocturne du même commit (318 déploiements) ; rien d'anormal visible fin novembre/décembre.
- Les 1,5k erreurs Workers du tableau de bord viennent de `polished-moon-3915` (thomaspetit.me), **pas** de topcryptocards.
- Bing Webmaster Tools : toujours non vérifié (non connecté dans Chrome).
