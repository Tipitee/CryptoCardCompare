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
