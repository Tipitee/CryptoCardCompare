# Bilan SEO complet + plan d'action — TopCryptoCards (2026-12-08)

> Sources : GSC live (Supermetrics, juin→déc. 2026), GSC UI (indexation par sitemap, exploration, inspection), Cloudflare (sécurité, AI Crawl Control, déploiements), repo (git log, sitemaps), state files des agents.
> Détail des constats bruts : `seo/state/etat-des-lieux-2026-12-08.md`. Données pages : `seo/gsc-data/history/pages-normalized-2026-09-26_2026-11-08.csv`.

---

## PARTIE 1 — BILAN

### 1.1 La courbe (le site n'a que 6 mois de données)
| Mois | Impressions | Clics | Pos. moy. |
|---|---|---|---|
| juin 26 | 2 608 | 8 | 56,7 |
| juil. 26 | 12 170 | 40 | 46,7 |
| août 26 | 497 | 2 | 44,7 |
| sept. 26 | 2 403 | 10 | 29,9 |
| oct. 26 | **14 695** | **112** | 28,4 |
| nov. 26 | 4 739 (tout avant le 9) | 23 | 28,4 |
| déc. 26 (1-7) | 55 | 0 | 52,5 |

- Pic réel : ~110 clics/mois en octobre. Le site n'a jamais eu un gros trafic : il était en phase de démarrage.
- **Falaise n°1 (28/07 → 25/09)** : technique (Pages Function racine Cloudflare), réparée le 21/09, reprise en 4 jours.
- **Falaise n°2 (09/11 → aujourd'hui)** : −98 % en un jour, plancher ~8 impressions/j. **Pas technique** : aucune action manuelle, aucun problème de sécurité, 813 pages toujours indexées, exploration Googlebot normale (pas de rupture, 86 % de 200, 170 ms), Cloudflare laisse passer Googlebot (573/0). → **Déclassement qualité de tout le site par le November 2026 Core Update.** Le site est indexé mais Google ne le sert presque plus.

### 1.2 Diagnostic : pourquoi Google déclasse le site (5 causes, par poids)

**① Gonflement de l'index (cause n°1).** ~2 200 URLs soumises pour ~90 cartes, **813 indexées (37 %)**. Google a lu et refusé 529 pages (« explorée – non indexée ») et en ignore 398 autres. Taux d'indexation par sitemap :

| Sitemap | Indexées / soumises | % |
|---|---|---|
| cards-en | 24 / 32 | 75 % |
| thematic | 94 / 144 | 65 % |
| pages | 147 / 278 | 53 % |
| cards-es | 18 / 36 | 50 % |
| cards-fr | 32 / 84 | 38 % |
| compare | 67 / 182 | 37 % |
| reviews | 36 / 97 | 37 % |
| cards-de | 13 / 36 | 36 % |
| cards-it | 11 / 36 | 31 % |
| brands | 53 / 175 | 30 % |
| **blog** | **140 / 519** | **27 %** |
| **cards-be** | **2 / 35** | **6 %** |
| **cards-at** | **1 / 36** | **3 %** |

Un site jeune et sans autorité dont 63 % des pages sont jugées inutiles par Google = signal « contenu à l'échelle » → c'est précisément ce que les core updates punissent.

**② Marchés en doublon.** Google considère AT = DE et BE = FR : **la home `/de` n'est même plus indexée** (« Google a choisi un autre canonical » → `/at`), `/de/methodik` et `/de/ueber-uns` aussi. Parmi les 500 exemples « explorée – non indexée » : DE 142, ES 89, IT 79, AT 77, BE 47, FR 38, **EN 24**. Exemple parlant : `/de/blog/kryptokarten-steuern-in-frankreich-cashback` (article allemand sur la fiscalité française). La règle « DE≠AT, fr≠be » existe dans settings.json mais **n'est pas appliquée dans les faits**.

**③ Le trafic réel est anglophone, l'effort est réparti sur 8 marchés.** Sur la meilleure période (26/09–08/11) :

| Marché | Impressions | Part | Clics |
|---|---|---|---|
| **EN** | **19 488** | **82 %** | 86 |
| ES | 1 466 | 6 % | 20 |
| FR (déclaré « principal ») | 942 | 4 % | 18 |
| DE | 747 | 3 % | 2 |
| IT | 481 | 2 % | 12 |
| PT | 200 | 1 % | 2 |
| BE | 168 | <1 % | 4 |
| AT | 118 | <1 % | 4 |

**④ Cannibalisation par l'architecture.** Chaque marque a jusqu'à 3 pages qui visent la même intention (hub marque + fiche carte + avis) × 8 marchés. 76 requêtes se partagent entre plusieurs de nos pages : `krak card` → 4 URLs (hub kraken, avis, fiche DE, fiche EN) ; `trade republic card` → hub 230 / fiche 90 ; `revolut metal card` → fiche 140 / hub 81 ; `bybit cashback` → hub 84 / fiche 56 ; `crypto card with cashback` → 4 pages. Impressions par type et par marque (EN surtout) : Revolut fiche 800 / hub 1 228 ; Kraken fiche 945 / avis 481 / hub 641 ; Trade Republic fiche 316 / hub 559 ; Bybit fiche 211 / hub 314.
Pages à très faible valeur : **compare** (46 pages vues, 252 impressions au total), **cryptos** (28 pages, 244 impressions, 0 clic).

**⑤ Autorité ≈ 0 et confiance faible.** 11 liens externes (g2 ×3, vibeheatmap ×2, bitcointalk, gaxonline, reddit…), dont 10 vers `/fr`. Page méthodologie DE non indexée. Données structurées Avis/Produit déployées le 10/11 : 0 reconnue par Google (Breadcrumbs 1 seul élément valide). Sur un sujet financier (YMYL), c'est le facteur qui limite tout le reste.

### 1.3 Ce qui marchait (à protéger)
- La demande est **à 39 % sur des requêtes de marque** : Krak/Kraken, Revolut Metal, Bybit, Kardpay (477 impr., pos 7,8), Trade Republic, Crypto.com, OKX.
- Pages « alternatives » : `/en/bleap-alternatives` 1 377 impr., pos 2,9 (0 clic → AI Overview probable).
- Pages EN thématiques : `crypto-card-no-fees` (20 clics, meilleure page du site), `crypto-card-travel` (1 057 impr.), `crypto-card-cashback`.
- Grappe Krak : dizaines de questions en pos 5-12 (`is krak card free`, `krak card vs hsbc/wise/chase`, `krak vs n26`…) ; `/fr/cartes/kraken-krak-card` est pourtant « explorée – non indexée ».
- Mobile = 92 des 138 clics web (26/09→07/12) (taux de clic bien meilleur que desktop).

### 1.4 Visibilité IA et machinerie
- Visibilité IA : 0/25 (dernière mesure 18/11). Cloudflare **bloquait GPTBot et PerplexityBot** jusqu'à aujourd'hui (corrigé le 08/12 par toi).
- Agents : A1 aveugle 12 semaines (CSV figés), A3 désactivé (device absent), A2/A4 ont « tourné » sans rien écrire depuis fin novembre, A14 (détection de chute) jamais planifié, A5/A6/A7 jamais exécutés. Supermetrics = essai → pas de source GSC durable.
- Données manquantes : revenus/clics affiliés (aucune source), backlinks (rien hors GSC), Bing WMT (non vérifié).

---

## PARTIE 2 — PLAN D'ACTION

**Principe directeur : moins de pages, meilleures, sur le marché qui existe.** Un core update ne se récupère qu'en changeant le profil qualité du site entier ; la reprise s'observe en général au core update suivant (plusieurs mois). Le but des 6 prochaines semaines est d'être prêt pour ce moment-là.

**Règle maintenue : rien ne se publie ou ne se supprime sans ta validation.** Chaque lot ci-dessous = une liste générée → tu valides → déploiement.

### Phase 0 — Cette semaine (≈ 1 jour) : urgences et instruments
| # | Action | Qui | Effort |
|---|---|---|---|
| 0.1 | **Gnosis Pay → `discontinued` avant le 20/12** + Young Platform « active » + Revolut Metal (prix par marché) : `node scripts/apply-card-updates.mjs` sur `seo/state/card-freshness-changes.json` | toi (Supabase) | 15 min |
| 0.2 | Vérifier demain dans Cloudflare AI Crawl Control que GPTBot / PerplexityBot passent en « Allowed » | toi | 2 min |
| 0.3 | **Source GSC durable** avant la fin de l'essai Supermetrics : compte de service Google Cloud + `scripts/pull-gsc.mjs` (export hebdo vers `seo/gsc-data/`) | toi (clé) + Claude (script/planif) | 30 min |
| 0.4 | Réactiver A3 et lui ajouter un contrôle Cloudflare réel (fetch avec UA GPTBot/PerplexityBot, pas seulement robots.txt) | Claude | 30 min |
| 0.5 | Planifier **A14 Traffic-Drop quotidien** ; brancher A1 sur la source GSC ; retirer l'étape `session_info` ; **geler A8** (content-gap) pendant la récupération | Claude | 1 h |
| 0.6 | Soft-404 `/de/xxx` → 200 : corriger **en préversion** (pas de `/* /404.html 404` collé en prod — règle `_redirects` prioritaire sur les fichiers sur CF Pages) | Claude | 1 h |

### Phase 1 — Semaines 1-3 : dégonfler l'index (levier n°1)
Objectif : passer de ~2 200 URLs soumises à **~600-700 URLs fortes**, avec un taux d'indexation visé > 80 %.

| # | Lot | Décision proposée | Volume estimé |
|---|---|---|---|
| 1.1 | **AT/BE : marchés gardés pour les visiteurs, doublons retirés de Google** (décidé 08/12) | Les pages /at et /be restent en ligne et complètes pour les visiteurs. Google n'indexe que celles qui ont un vrai contenu local (18 pages thématiques AT + 18 BE avec régulateur/fiscalité propres) ; le reste est noindex (déjà le cas depuis sept. pour fiches/avis/blog/marques/comparatifs). Corrigé le 08/12 : bug qui rendait TOUTES les thématiques AT/BE indexables ; homes /at et /be en noindex (Google avait remplacé /de par /at) ; hreflang de-AT/fr-BE → URL DE/FR quand la page AT/BE est noindex (pages + sitemaps) ; bannière géolocalisée (Cloudflare) qui propose la version AT/BE aux visiteurs autrichiens/belges et mémorise leur choix. Pour ré-indexer une page AT/BE : lui donner un vrai contenu local (marché, banques, prix, disponibilité). | ~300 URLs AT/BE hors index, 36 gardées |
| 1.2 | **Blog : garder ~100-140 articles** | Garder les articles indexés **et** qui ont eu des impressions ; fusionner les doublons thématiques (301 vers l'article le plus fort) ; noindex + retrait sitemap du reste ; supprimer en priorité les articles « hors marché » (DE sur fiscalité FR, etc.). Liste générée depuis GSC + Supabase. | ~380 articles retirés de l'index |
| 1.3 | **Comparatifs : garder ~20 paires** | Ne garder indexées que les paires avec demande réelle (impressions GSC ou requêtes « X vs Y » connues : crypto.com vs nexo, bybit vs okx, bybit vs crypto.com, krak vs revolut…) ; noindex le reste. | ~160 URLs |
| 1.4 | **Pages cryptos** (`/xx/cryptos/*`) | noindex + retrait sitemap (244 impr., 0 clic, hors intention). | ~88 URLs |
| 1.5 | **Une seule URL par intention de marque** | Pour chaque marque mono-carte : la **fiche carte** devient la page de référence (le contenu de l'avis y est fusionné, 301 avis → fiche) ; hub marque gardé uniquement pour les marques multi-cartes (Crypto.com, Revolut, Wirex, Bitpanda) et repensé comme « gamme + comparatif interne ». Commencer par Kraken, Revolut, Trade Republic, Bybit, OKX (là où la cannibalisation est mesurée). | ~60-80 URLs fusionnées |
| 1.6 | **Fiches cartes obscures** | Poursuivre le dégraissage du 21/11 (trust < 40, sans avis) et vérifier dans GSC sous 3-4 semaines que ces URLs sortent bien de l'index. | (déjà lancé) |
| 1.7 | Sitemaps | Ne soumettre que les URLs gardées ; demander la validation des corrections dans GSC (« Explorée – non indexée », canonical). | — |

### Phase 2 — Semaines 2-6 : rendre les pages gardées clairement meilleures (E-E-A-T)
| # | Action |
|---|---|
| 2.1 | **Priorité EN** (82 % de la demande) : les 30 pages EN qui ont eu le plus d'impressions passent en premier sur chaque chantier ; FR et ES ensuite ; DE/IT/PT en maintenance. |
| 2.2 | **Preuves d'expérience réelle** sur les fiches top (Krak, Revolut Metal, Bybit, Crypto.com, Trade Republic, OKX, Kardpay) : photo/capture de la carte en main, captures de l'app, frais réellement payés, date du test, nom du testeur. |
| 2.3 | **Auteur et méthodologie** : vraie page auteur (identité, parcours, `sameAs` LinkedIn/X — TODO depuis août), méthodologie unique et indexable (aujourd'hui `/de/methodik` est canonicalisée ailleurs et la version DE du blog n'est pas indexée), date « vérifié le » liée aux runs A13. |
| 2.4 | **Grappe Krak** (plus grosse demande) : enrichir la fiche Krak EN avec les questions GSC mot pour mot (gratuit ? frais à l'étranger ? cashback ? fonctionne à l'international ?) ; publier **Krak vs N26 en EN d'abord** (draft prêt) puis Krak vs Wise. |
| 2.5 | **Pages « alternatives »** : modèle qui marche (bleap-alternatives pos 2,9) → l'étendre aux marques à forte demande (Revolut, Crypto.com, Bybit) en EN, sans multiplier les marchés. |
| 2.6 | **Données structurées** : vérifier pourquoi Product/Review ne sont pas reconnus (test Rich Results sur 3 fiches), corriger. |
| 2.7 | Titles/metas des pages en pos 4-20 (kardpay, avalanche card, solid card, crypto card no staking, crypto.com midnight blue, fiat24…) — lancer A6 striking-distance sur les données fraîches. |
| 2.8 | Production de nouveaux contenus : **gelée** sauf 2.4/2.5, sous EDITORIAL-SOP + quality-gate (A11). |

### Phase 3 — En continu dès maintenant : autorité (le plafond actuel)
| # | Action | Cible 3 mois |
|---|---|---|
| 3.1 | Relancer l'**étude Cartes crypto Europe 2026** (prête dans `seo/content-drafts/`) en relations presse : médias crypto/finance EN d'abord, puis FR (PITCH-PRESSE.md, EMAILS-OUTREACH.md, backlinks-outreach.xlsx existent déjà, **jamais envoyés**) | 10-15 domaines référents |
| 3.2 | Profils et annuaires légitimes (comparateurs fintech, Product Hunt, Crunchbase, Trustpilot, AlternativeTo) | 5-10 |
| 3.3 | Contributions expertes (Reddit/forums, réponses sourcées, sans spam de liens) | notoriété de marque |
| 3.4 | Suivi : export mensuel du rapport Liens GSC dans `seo/gsc-data/history/` | — |

### Phase 4 — Mesure (pour savoir si ça marche)
- **Hebdo** : A1 (GSC durable) + A12 digest ; **quotidien** : A14 ; **mardi** A3 ; **mercredi** A2 (IA, désormais débloquée) ; **jeudi** A4 (positions → basculer sur GSC position × pays au lieu de WebSearch US).
- **KPIs à suivre** : taux d'indexation (cible > 80 %), nb pages « explorée – non indexée » (↓), domaines référents (↑), impressions EN hebdo, visibilité IA /25, clics affiliés (brancher une source : logs `/go/` ou GA4).
- **Point d'étape** : fin de phase 1 (≈ 05/01/2027) et à l'annonce du prochain core update.

### Ordre d'exécution recommandé
1. Phase 0 (cette semaine).
2. **1.1 (AT/BE)** : code prêt le 08/12 (non déployé) — déployer puis vérifier dans GSC sous 2-4 semaines que `/de` revient dans l'index.
3. Lots 1.3 + 1.4 (sans risque, gros volume) → puis 1.2 (blog) → puis 1.5 (fusions marques).
4. Phase 2 en parallèle sur les pages EN gardées ; phase 3 démarre tout de suite (c'est le délai le plus long).

---

## Suivi d'exécution

### 2026-12-08
- ✅ Commit `00d18c5` — AT/BE : doublons hors index, hreflang de-AT/fr-BE → DE/FR, bannière marché local (1.1).
- ✅ Commit `af3133a` — Blog : index recentré, ~520 → ~195 articles indexables (1.2). Liste éditable : `src/data/blogIndexKeep.json`.
- ✅ Commit `a887118` — Source GSC durable : workflow GitHub « GSC pull » quotidien (0.3). **Reste : secret `GSC_SA_JSON`.**
- ✅ Tâche « Monday seo ranking check » réécrite : lit les données GSC sur origin/main, synchro via `git log` (fin de l'étape session_info).
- ℹ️ Déjà en place avant ce plan (vérifié dans le code) : pages cryptos en noindex (1.4) ; comparatifs limités à 26 paires allowlistées (1.3) ; fiches/avis/blog/marques AT/BE en noindex depuis sept.
- ⛔ **Push bloqué depuis l'environnement Claude** → 3 commits locaux à pousser depuis le Mac : `git push origin main`.
- ⛔ Non faits (autorisation refusée côté Claude) : désactiver « Friday content gap brief » (gel A8), réactiver « Tuesday tech health sentinel », créer A14 quotidien → à faire dans l'app (Scheduled).
- ⏳ À faire par Thomas : Gnosis Pay → discontinued avant le 20/12 (`node scripts/apply-card-updates.mjs` puis `--confirm`, Supabase injoignable depuis Claude).
- ⏳ Prochain lot à valider : 1.5 (une URL par intention de marque — Kraken, Revolut, Trade Republic, Bybit, OKX).
