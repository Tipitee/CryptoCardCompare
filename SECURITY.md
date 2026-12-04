# Sécurité — TopCryptoCards

## Où vivent les secrets (aucun ne doit être committé)
| Secret | Emplacement légitime | Rôle |
|---|---|---|
| `ANTHROPIC_API_KEY` | Secret Supabase (Edge Functions) + `.env` local (scripts) | Génération d'articles (Opus) |
| `SUPABASE_SERVICE_ROLE_KEY` / `SB_SECRET_KEY` | Secret Supabase + `.env` local | Accès **total** à la base (god-mode) |
| `TOGETHER_API_KEY` | Secret Supabase (generate-hero-image) | Génération d'images FLUX |
| `ADMIN_SECRET` | Secret Supabase + `.env` local | Protège les Edge Functions coûteuses |
| `CLOUDFLARE_API_TOKEN` | Secret GitHub Actions | Déploiement Pages |
| `GSC_SA_KEY` / `scripts/gsc-service-account.json` | `.env` local / fichier gitignoré | Search Console API |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | `.env` → **exposés au navigateur (public, normal)** | Client Supabase (protégé par RLS) |

⚠️ Tout ce qui commence par `VITE_` est **injecté dans le bundle client** par Vite → **jamais** de secret avec ce préfixe.

## Checklist de rotation (à faire dans les consoles — ne peut pas se faire depuis le code)
Une clé fuitée reste dans l'historique git **pour toujours** (dépôt public). La seule vraie parade = **la révoquer/rotater** pour rendre la valeur fuitée inutile.

- [ ] **Anthropic** — révoquer la clé signalée (`sk-ant-…SW2…`), créer une nouvelle clé, poser un **plafond de dépense mensuel** + auto-reload bas. MAJ : secret Supabase `ANTHROPIC_API_KEY` + `.env` local.
- [ ] **Supabase service_role / secret** — ⚠️ une clé `service_role` a fuité en clair dans l'historique git (commit du 2026). **Rotater le JWT secret Supabase** (Settings → API → rotate) et la clé `sb_secret_…`. Puis MAJ des secrets Supabase + `.env`. Ceci invalide l'ancienne clé fuitée.
- [ ] **Together AI** — rotation préventive (même `.env`/mêmes secrets potentiellement exposés). MAJ secret Supabase `TOGETHER_API_KEY`.
- [x] **ADMIN_SECRET** — déjà changé depuis la fuite du mot de passe.
- [ ] **Cloudflare API token** — rotation préventive si jamais exposé. MAJ secret GitHub `CLOUDFLARE_API_TOKEN`.
- [ ] **GitHub** — activer **Secret scanning** + **Push protection** sur le dépôt (Settings → Code security). Le dépôt est public : indispensable.

## Garde-fous en place (dans le repo)
- `.gitignore` durci : `.env`, `.env.*` (sauf `.env.example`), `*.pem`, `*.key`, `*-service-account.json`, etc.
- `scripts/secret-scan.mjs` : scanner zéro-dépendance. Lancer `node scripts/secret-scan.mjs` (ou le brancher en hook pre-commit, voir en tête du script).
- Edge Functions (`generate-article`, `bulk-generate`, `generate-hero-image`) protégées par header `X-Admin-Secret` (401 sinon).
- Aucun secret dans le bundle client (`dist/`) — vérifié.

## Réflexe en cas de nouvelle fuite
1. **Rotater d'abord** (révoquer la clé). 2. Retirer du code + remettre en variable d'env. 3. (Optionnel) purger l'historique avec `git filter-repo` — inutile si la clé est déjà révoquée.
