# Journal de passation inter-sessions (handoff)

But : les différents chats Claude (ex. « Cowork » et « Monday SEO ranking check ») ne se voient PAS en direct.
Le seul point de synchro est **ce dépôt**. Chaque session lit ce fichier au démarrage et y ajoute une entrée à la fin.

## Protocole de coordination (à respecter par CHAQUE session)
1. **Avant de commencer** : `git pull --rebase origin main`, puis lire ce fichier (dernières entrées) + `git log --oneline -15`.
2. **Un seul chat pousse à la fois.** Toujours `git pull --rebase` avant `git push` (le déploiement se déclenche à chaque push sur `main`).
3. **Scripts Supabase idempotents** : vérifier qu'une correction n'a pas déjà été appliquée (relancer en `--dry-run`/`--show` d'abord). Ne pas ré-appliquer un ÷100 ou un strip déjà fait.
4. **Ajouter une entrée ci-dessous** à la fin de chaque session : date, ce qui a été fait, ce qui reste, pièges.

---

## 2026-12 — Session Cowork (données / SEO / sécurité)

**Fait (committé + poussé sur main, déployé) :**
- **Krak** : cashback réel « jusqu'à 2 % par paliers » (fin promo 1 % au 31/03/2026) sur review 6 langues + hub + fiche Supabase + FAQ ; HTML DE réparé.
- **Trust-score /100 figé** retiré de la prose (`strip-prose-scores.mjs`) ET des 114 metas (`strip-meta-scores.mjs`, qualitatif localisé, EN/DE grammaticaux). Badge = source unique (computeTrustScore). Garde-fou : `quality-gate.mjs` refuse tout `NN/100` en prose.
- **Cashback ×100** : corrigé à l'affichage (`CryptoPage.tsx:259`, retrait du `*100`) ET dans ~25 metas (`fix-meta-cashback-x100.mjs`, ÷100 en contexte cashback ≥50 %, lookbehind décimales, xPortal base DE alignée).
- **Cartes arrêtées** : `coinbase-card, binance-standard, wirex-elite, wirex-standard` → fiches « arrêtée + alternatives » indexables (bandeau + meta + sitemap). Source : `curated-cards.json` → `discontinuedIndexable`. Autres cartes arrêtées = noindex. Logique dans `CardDetail.tsx` + `gen-card-sitemaps.mjs`.
- **Trade Republic** : meta EN corrigée (« 1 % ETF Saveback », plus « crypto »).
- **GSC “Duplicate, Google chose different canonical”** : cause = URLs noindex (be/at) listées dans les sitemaps. Fix : `prune-noindex-from-sitemaps.mjs` branché en fin de `prerender.mjs` (retire au build toute URL noindex des sitemaps). → relancer la validation GSC après re-crawl.
- **Sécurité** : `.gitignore` durci ; `scripts/secret-scan.mjs` + hook pre-commit (`.git/hooks/pre-commit`) ; retrait du piège `VITE_ADMIN_SECRET` ; `SECURITY.md` (cartographie secrets + checklist rotation). Aucun secret dans le dépôt/bundle (vérifié).

**Scripts utiles créés (tous lecture-seule par défaut, `--apply`/`--dry-run`) :**
`audit-card-data.mjs` (audit données cards), `show-card-meta.mjs <id>` (inspecteur meta), `show-meta-100.mjs`, `show-cards-no-markets.mjs`, `strip-meta-scores.mjs`, `fix-meta-cashback-x100.mjs`, `fix-trade-republic-meta.mjs`, `indexnow.mjs --filter=<substr>` / `--from-sitemaps`.

**RESTE À FAIRE (hors code, côté Thomas / console) :**
- 🔴 **Roter la clé Supabase `service_role`** (fuitée en clair dans l'historique git — dépôt public). + clé Anthropic (fuite signalée) + **plafond de dépense** Anthropic. Cf. `SECURITY.md`.
- Après déploiement : `node scripts/indexnow.mjs --from-sitemaps`, puis **relancer la validation GSC** de l'issue Duplicate canonical.
- Optionnel : rafraîchir le CORPS des articles des 4 cartes arrêtées (encore rédigé comme si actives) ; nettoyer `available_france/eu=true` sur les 8 cartes discontinuées (cosmétique).

**Pièges connus :**
- `fix-meta-cashback-x100.mjs` : ne touche QUE les % ≥ 50 en contexte cashback (évite de casser 2 %, 1,75 %). Les artefacts < 50 nécessitent un correctif explicite (voir bloc `EXPLICIT`, ex. xPortal).
- Le site est **prérendu au build** : une correction Supabase n'est visible en prod qu'après un déploiement (déclenché par un push, ou nightly 03:17 UTC).
- `web_fetch` de l'environnement a été instable (timeouts) en fin de session — vérif live à refaire.

---

## 2026-12-09 — Tâche planifiée « Visibilité IA hebdo » (citations.md)

**Fait :**
- Scan des 25 buyer queries (1 recherche web/requête, langue native). Proxy « websearch » : ChatGPT/Perplexity/Gemini non interrogeables directement → sources que ces IA citent probablement.
- **Score visibilité IA : 0 % (0/25)** — FR+BE 0/8 · DE+AT 0/5 · EN 0/8 · ES 0/2 · IT 0/2. Identique au 2026-11-18 (0 %) → pas d'alerte (seuil −5 pts). 0 % sur tous les relevés depuis le 28/10.
- 25 lignes ajoutées à `seo/competitors/share-of-voice.csv` (+ les 75 lignes des 04/11, 11/11, 18/11 qui n'avaient jamais été committées).

**Constat pour les autres sessions :**
- **penchan.co** monte (7/25 requêtes) avec des URLs programmatiques par pays × cas d'usage (`/cards/{pays}/streaming|atm|fx`). **defillama.com/crypto-cards/{pays}** tient l'angle « par pays ». **bleap.finance** = un article par langue sur chaque requête.
- Pattern gagnant : 1 URL par pays/cas d'usage, pays + année dans le H1/title, réponse directe en haut. C'est exactement notre base (80+ cartes × dispo pays) — non exploitée.

**Action recommandée (< 4 h, non commencée — à prendre par une session contenu) :**
- Créer `/{marché}/streaming` (cashback Netflix/Spotify) FR/DE/UK depuis Supabase : tableau cartes dispo + % streaming, « vérifié décembre 2026 », FAQ, schema ItemList. Penchan est seul sur cette requête et n'a pas FR/DE.

**Pièges :**
- Relevés manquants le 25/11 et le 02/12 (la tâche n'a pas tourné ou n'a rien écrit).
- Perception mensuelle (`perception.md`) : prochaine exécution le 1er mercredi de janvier (06/01/2027).

**Ajout 2026-12-09 — relevé GSC des requêtes « carte » (Supermetrics, 28 j) → `seo/ai-visibility/gsc-buyer-queries.csv` :**
- Diagnostic : on est **invisibles sur Google aussi**, pas seulement dans les IA. 41 requêtes « card/carte/karte/tarjeta/carta », ~80 impressions, **0 clic**. Requêtes génériques en page 4-9 : « carte crypto france » pos 76, « migliori carte crypto » 73, « tarjeta crypto españa » 78. Seules positions top 10 : « fiat24 card » (3-5,5). Les IA citent le top Google → le 0 % IA en découle.
- ⚠️ **L'essai Supermetrics expire le 2026-12-11.** Relais prévu : `.github/workflows/gsc-pull.yml` + `scripts/pull-gsc.mjs` — mais le workflow n'est **PAS committé** et le secret `GSC_SA_JSON` est à créer (setup ~10 min décrit en tête du yml). Tant que ce n'est pas fait, la tâche hebdo retombera sur `seo/gsc-data/queries.csv` (export du 08/12, sans pays).

---

## 2026-12-08 → 09 — Session « Website SEO report » (bilan complet + plan d'action)

**Documents de référence (à lire avant toute action SEO) :**
- `seo/BILAN-ET-PLAN-2026-12.md` — bilan complet + plan en 4 phases + section « Suivi d'exécution ».
- `seo/state/etat-des-lieux-2026-12-08.md` — constats bruts : agents/tâches, GSC (indexation par sitemap, exploration, inspection), Cloudflare.

**Diagnostic (vérifié GSC + Cloudflare le 08/12) :** chute du 09/11 = déclassement qualité site entier (core update de novembre), PAS technique : 0 action manuelle, 813 pages indexées stables, exploration normale, Googlebot autorisé par Cloudflare (573/0). Causes : index gonflé (37 % indexé, 529 « explorées non indexées », blog 27 %, cartes AT 3 %, BE 6 %), doublons marchés (`/de` remplacée par `/at` comme canonical), 82 % des impressions en EN, cannibalisation hub marque / fiche / avis, ~11 liens externes.

**Fait (commits sur main) :**
- `00d18c5` AT/BE : bug ThematicPage (toutes les thématiques be/at étaient indexables à cause de la propagation fr→be/de→at) ; homes `/at` `/be` en noindex ; hreflang de-AT/fr-BE → URL DE/FR quand la variante est noindex (`useHreflang` option `indexableMarkets` + `prune-noindex-from-sitemaps.mjs`) ; `MarketSuggestBanner` (pays via `/cdn-cgi/trace`, propose /at ou /be, mémorise le choix, pas de redirection IP forcée).
- `af3133a` Blog : non-EN indexable seulement si impressions GSC (`src/data/blogIndexKeep.json`) ou sujet fiscal/régulation du marché lui-même (~520 → ~195 articles indexables).
- `3d6cf34` `pull-gsc.mjs` : sc-domain, clé via `GSC_SA_JSON`, en-têtes format export, + `daily.csv`, `query-page-28d.csv`, `countries-28d.csv`.
- `seo/gsc-data/queries.csv` + `pages.csv` rafraîchis le 08/12 via Supermetrics (90 j) ; anciens dans `history/*-2026-09-14.csv` ; `history/pages-normalized-2026-09-26_2026-11-08.csv` = meilleure période, par marché/type.
- Tâche planifiée « Monday seo ranking check » réécrite : lit les CSV via `git show origin/main:seo/gsc-data/...`, synchro via `git log` (l'étape `session_info` est supprimée).
- Cloudflare : GPTBot / PerplexityBot étaient bloqués par la règle managée « Block AI training crawlers » → Thomas a passé AI Crawl Control en Allow le 08/12.

**EN COURS (attend validation de Thomas) :**
- **Phase 1.5 — une seule URL par marque.** Page test Kraken publiée en artifact (« Krak page test ») : la fiche `/en/cards/kraken-krak-card` devient la référence, 301 depuis `/en/reviews/kraken-card` et `/en/brands/kraken` (tous marchés). Ensuite : Revolut, Trade Republic, Bybit, OKX. Rien n'est codé tant que Thomas n'a pas validé la page test.
- Erreurs trouvées sur les 3 pages Krak (à corriger à la fusion) : **réseau affiché Visa alors que c'est une Mastercard** (donnée Supabase `card_network` probablement fausse) ; title « 1 % cashback » obsolète ; FAQ rendue deux fois sur la fiche ; « FCA = protection UE » ; « point faible : trust score élevé » ; jetons « KRA/KRAK ». Paliers réels (support Krak, maj 31/07/2026) : Starter 0 % / Lite 200 € 0,5 % / Pro 1 000 € 1 % / Elite 10 000 € 1,5 % / Max 50 000 € 2 %, payé EUR/GBP/BTC, sans plafond, hors DAB et < 0,49 €.

**RESTE (côté Thomas) :**
- `.github/workflows/gsc-pull.yml` est sur le Mac mais **non committé** : le token de push n'a pas le scope `workflow`. L'ajouter via l'interface web GitHub ou avec un token qui a ce scope, puis créer le secret `GSC_SA_JSON`. Urgent : l'essai Supermetrics expire le 11/12.
- Tâches planifiées (je n'ai pas pu les modifier, permission refusée) : mettre en pause « Friday content gap brief » (gel de la production), réactiver « Tuesday tech health sentinel » ; A14 Traffic-Drop quotidien à créer une fois `GSC_SA_JSON` en place.
- Gnosis Pay → `discontinued` avant le 20/12 (`seo/state/card-freshness-changes.json`, `node scripts/apply-card-updates.mjs` puis `--confirm`).
- Fournir pour les fiches fusionnées : photos et captures du test réel + quelques phrases sur ce qui a vraiment été testé (sinon on retire la section) ; idéalement un vrai nom d'auteur.

**Pièges :**
- Depuis l'environnement Claude : `git push` est bloqué (403) et Supabase est injoignable → c'est Thomas qui pousse et applique les scripts Supabase.
- Aucune modification Supabase faite par cette session.
- `/de` devrait revenir dans l'index sous 2 à 4 semaines après le déploiement de `00d18c5` : à suivre dans GSC (inspection de `/de`).
- Ne pas recommander de fusionner AT/BE en 301 : décision du 08/12 = on garde les marchés pour les visiteurs, seules les pages avec un vrai contenu local sont indexées.

---

## 2026-12-09 (11h) — Audit de synchro multi-agents

**Fait :**
- Tâches planifiées mises en conformité CLAUDE.md (sync au démarrage + entrée handoff + commit de LEURS fichiers uniquement à la fin, push tenté) : Wednesday AI citation, Thursday SERP (A4), Friday content gap (A8, + respecte un éventuel gel de production du BILAN), Saturday fraîcheur (A13, + recopie les changements non appliqués au lieu de les écraser), Monday ranking check, Monday digest (A12).
- Conflit réglé : le « Focus de la semaine » du dashboard est désormais écrit par A12 seul (09:00) ; le ranking check (08:00) ne met à jour que la table.

**RESTE (Thomas) :**
- **Tuesday tech health (A3)** : modification refusée par le garde-fou → elle ne commit toujours pas et n'écrit pas au handoff. À ajouter à la main (même bloc FIN que les autres, fichier `seo/state/tech-health.md`).
- **Backlog non committé** (sorties d'agents accumulées depuis le 09/11 : state A3/A4/A8/A13, report/digest 09/11→07/12, perception 04/11, GSC 08/12) : commit refusé depuis ici car fichiers d'autres sessions → à committer par Thomas (`git add seo/ && git commit && git push`, vérifier d'abord `git status`).
- `seo/gsc-data/daily.csv` absent d'origin → le workflow GSC pull n'a pas encore tourné avec succès (secret `GSC_SA_JSON`). Le ranking check de lundi s'arrêtera sur « données non rafraîchies » tant que ce n'est pas fait.
- Tâche « Export cards data » : sans planning, prompt vague, autres dossiers (`Documents/Claude/...`) → inoffensive mais à supprimer ou préciser.

---

## 2026-12-09 (12h) — Câblage métriques GSC pour tous les agents

**Fait :**
- Les 2 « RESTE » de l'audit de 11h sont réglés : Tuesday tech health (A3) passé au protocole sync, backlog des sorties d'agents committé (`7d3c358`).
- Nouveau `seo/agents/_METRIQUES-GSC.md` = source GSC UNIQUE pour tous les agents (cascade : dépôt origin/main `seo/gsc-data/*` → Supermetrics GW → fichiers locaux → alerte). Changer de source = éditer CE fichier, pas les prompts.
- Câblé dans les 7 tâches : A3 (check 7 : chute impressions/clics 7j > 30 % = 🔴), A4 (position GSC réelle + page qui rank + cannibalisation, au lieu de la position WebSearch), A8 (demande prouvée par impressions ; page qui a déjà des impressions = « à améliorer », pas « nouvelle »), A12 (tendance 7v7 si le rapport de 08:00 n'a pas de données), A13 (tri par trafic + priorité aux cartes du top 10 trafic), Monday ranking (ne s'arrête plus si le dépôt est vide : bascule Supermetrics), Wednesday visibilité IA.
- « Annulé » sur GitHub = run de déploiement de `d9efe5d` annulé (concurrency) car remplacé 2 min après par `2194094`, déployé avec succès. Aucun commit perdu ni reverté.

**RESTE (Thomas) :**
- Push des commits locaux.
- Secret GitHub `GSC_SA_JSON` (le workflow GSC pull n'a encore jamais tourné : aucune exécution dans Actions). Sans lui, après la fin de l'essai Supermetrics (11/12), les agents tomberont sur les fichiers locaux du 08/12 puis sur l'alerte.
- À noter : le workflow « Auto-article (hybride) » publie toujours (dernier run 07/12) alors que le BILAN évoque un gel de production — à trancher.

---

## 2026-12-09 (16h) — Secret GSC_SA_JSON : presque bouclé

**Fait :** compte de service `gsc-pull@topcryptocards.iam.gserviceaccount.com` (projet GCP `topcryptocards`, actif, clé JSON du 09/12) ; API Search Console activée ; secret GitHub `GSC_SA_JSON` créé et valide (le workflow s'authentifie). `pull-gsc.mjs` affiche maintenant le compte utilisé et les propriétés visibles (`736cea7`).
**Bloquant :** Search Console refuse d'ajouter le compte (« email not found », reproduit le 09/12 à 15h20 UTC) → retard Google sur les comptes de service tout neufs. Le workflow échoue donc en 403 (« Propriétés visibles : AUCUNE »).
**Suite :** rappel programmé le 10/12 vers 11h UTC pour réessayer l'ajout (Restreint). Si toujours refusé : option propriétaire délégué (décision Thomas). D'ici là, les agents utilisent Supermetrics (essai jusqu'au 11/12) via `seo/agents/_METRIQUES-GSC.md`.

---

## 2026-12-09 — Session Cowork : SÉCURITÉ bouclée ✅

**Fait (par Thomas, guidé) :**
- **Supabase** : clés **legacy désactivées** (anon + service_role JWT) → la `service_role` fuitée dans l'historique git est **morte**. L'app tourne déjà sur les nouvelles clés (`sb_secret_` / `sb_publishable_`), aucun downtime. ⚠️ Ne PAS « re-enable » les legacy.
- **Anthropic** : ancienne clé (fuite `…zgAA`) révoquée, nouvelle clé créée, **plafond de dépense** posé, crédits rechargés. MAJ dans `.env` local + secret Edge Function `ANTHROPIC_API_KEY`.
- Garde-fous repo déjà en place (sessions précédentes) : scanner secrets + hook pre-commit, `.gitignore` durci, `SECURITY.md`.

**Reste (mineur, optionnel) :** supprimer les 2 lignes `OLD_SUPABASE_URL/KEY` du `.env` (restes inutiles) ; rotation préventive `TOGETHER_API_KEY` (non urgente, non fuitée) ; vérifier que la nouvelle clé Anthropic est bien une clé **API** (préfixe `sk-ant-api03-` attendu) via un essai de génération d'article.

**→ Toute la checklist sécurité de `SECURITY.md` est traitée** sauf la rotation préventive Together (optionnelle).

---

## 2026-12-10 — Tâche planifiée « SERP watch (A4) »
**Mouvements matériels : aucun.** Absents du top 10 sur les 12 mots-clés prioritaires ; GSC (Supermetrics, 28 j) : 0 impression sur les 12 → rien à perdre, pas de cannibalisation. Liste priority modifiée (es/it/be/at retirés ; 4 nouveaux en baseline : sans frais, avec iban, nexo card avis, bitpanda card test).
**Concurrents qui montent :** kucoin reprend #1 FR « meilleure carte crypto » (guru99 #1 → #13, variance à confirmer) ; moneyradar sort du top 10 (#12) ; cryptonews.fr entre #6. Top 5 stables ailleurs (cryptoslate EU, coingecko UK, journalducoin crypto.com avis 10 runs).
**Source GSC :** dépôt indisponible (query-page-28d.csv absent d'origin/main) → Supermetrics, qui expire le 11/12 : le prochain run A4 n'aura plus de position GSC si GSC_SA_JSON n'est pas débloqué.
**Action recommandée (non commencée) :** optimiser /fr/carte-crypto-avec-iban (title/H1 exacts, tableau Deblock/Krak/Bitpanda/Trade Republic avec IBAN FR vs étranger, liens internes depuis /fr/meilleure-carte-crypto et /fr/cartes-crypto-france) puis demander l'indexation GSC — SERP faible et hors intention.

---

## 2026-12-14 — Tâche planifiée « Weekly digest (A12) »
- **Aucune donnée GSC fraîche** : pas de `report-2026-12-14.md` (A1 de 08:00 absent), `daily.csv` absent d'origin/main, Supermetrics TRIAL_EXPIRED (11/12). Digest fait sur l'export local du 08/12 (90 j) → tendance 7v7 par marché inconnue.
- **LA action de la semaine (Thomas, ~10 min)** : débloquer la source GSC (BILAN 0.3) — ajouter `gsc-pull@topcryptocards.iam.gserviceaccount.com` (Restreint) à `sc-domain:topcryptocards.eu`, sinon propriétaire délégué ; relancer le workflow « GSC pull ».
- Rappels : Gnosis Pay → discontinued avant le 20/12 ; main local avait 2 commits non poussés (c45ac82, 54b47cc) avant celui-ci.
- Digest : `seo/reporting/digest-2026-12-14.md` ; Focus du dashboard mis à jour.

## 2026-12-14 — Tâche planifiée « SEO ranking check (lundi) »
- **Source GSC :** fichiers locaux `seo/gsc-data/*.csv` (export 08/12, 90 j agrégé). Dépôt vide (daily.csv absent d'origin/main), Supermetrics expiré (TRIAL_EXPIRED 11/12) → pas de 7v7 / 28v28 / pays / cannibalisation.
- **Tendance clics :** non mesurable. Agrégat 90 j : 150 clics / 24 104 impr. ; EN 82,2 % ; home /de absente (/at la remplace) ; money pages 9/10 hors top 20.
- **Baisses :** aucune confirmable faute de données datées. 4 prisonniers de page 2 (avalanche, tria, ruby steel, Krak ES) avec titles/meta dans `seo/reporting/report-2026-12-14.md`.
- **Action recommandée (non commencée) :** phase 0.3 — faire accepter `gsc-pull@topcryptocards.iam.gserviceaccount.com` dans Search Console (sinon propriétaire délégué), relancer « GSC pull », vérifier daily.csv sur origin/main.

## 2026-12-15 — Tâche planifiée « Tech health (A3) »
- **Statut : 🟡** 5/6 checks OK (navigateur intégré, vrais statuts HTTP). Aucune régression vs 08/12.
- ❌ Soft-404 (8e semaine) : /de/xxx-page-inexistante-404 → 200. Fix (Thomas/dev) : `/* /404.html 404` en fallback de `public/_redirects`.
- **Tendance GSC 7 j : non mesurable** — daily.csv absent d'origin/main, Supermetrics TRIAL_EXPIRED. Fix (Thomas) : BILAN 0.3, ajouter `gsc-pull@topcryptocards.iam.gserviceaccount.com` à la propriété GSC puis relancer « GSC pull ».

## 2026-12-15 — Ranking check du 14/12 relancé avec données GSC réelles (demande de Thomas)
- **Source GSC :** dépôt origin/main (GSC pull opérationnel : compte de service ajouté par Thomas, 1er run OK 15/12 08:33 UTC `39c95df`). Données au 12/12. Supermetrics n'est plus nécessaire.
- **Tendance :** 28 j 0 clic (vs 73) / 233 impr. (vs 8 752, −97 %), pos 46,6 (vs 24,2) ; 7 j stable au plancher (60 vs 51 impr.). Home /de toujours absente alors que DEU = 1er pays.
- **Baisses :** toutes > 20 % sur 28 j, toutes les money pages (0 clic). Cannibalisation mineure : es mejor tarjeta, de krypto karte deutschland, it senza kyc.
- **Action recommandée (non commencée) :** phase 1.7 — re-soumettre sitemaps, « Valider la correction » (explorée non indexée / canonical), inspecter et demander l'indexation de /de.

## 2026-12-17 — Tâche planifiée « SERP watch (A4) »
- **Source GSC :** dépôt origin/main (query-page-28d pull 16/12, données au 14/12) : 142 impr./0 clic sur 28 j ; aucun mot-clé prioritaire dans le top 10 (meilleure carte crypto pos 61, mejor tarjeta cripto pos 78) → aucune perte top 10 possible.
- **Mouvements matériels :** aucun confirmé. À confirmer : cryptorank entre top 5 ES (mejor tarjeta cripto), impresaitalia top 5 IT (miglior carta crypto, guru99 #2 → #8). Concurrents suivis stables (moneyradar #11 FR, journalducoin #4 cashback FR, koinly absent). 4 baselines : crypto cashback card, tarjeta crypto cashback, carta crypto cashback, crypto.com vs nexo.
- **Git :** pull --rebase impossible (suppression interdite) → rebase avorté à la main, résidus déplacés dans .git/_to_delete/a4-2026-12-17/ (à supprimer par Thomas) ; local toujours divergé (1 en avance, 2 en retard) : `git pull --rebase origin main` à faire par Thomas.
- **Action recommandée (non commencée) :** inchangée vs 15/12 — phase 1.7 indexation (sitemaps, « Valider la correction », demander l'indexation de /de et /fr/meilleure-carte-crypto) ; la SERP n'est pas le goulot tant qu'on est hors top 50.
