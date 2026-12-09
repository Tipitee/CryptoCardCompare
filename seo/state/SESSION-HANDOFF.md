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
