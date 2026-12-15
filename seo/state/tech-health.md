# Tech Health — 2026-12-15

Statut global : 🟡 (5/6 OK, 1 échec connu — web_fetch puis navigateur intégré, fetch same-origin, vrais statuts HTTP ; métriques GSC indisponibles)

| Sévérité | Check | Résultat | Détail |
|---|---|---|---|
| — | Root redirect / | ✅ | fetch redirect:manual → opaqueredirect (30x, pas 200) |
| — | Prerender /fr localisé | ✅ | 200, lang="fr", titre « Meilleure Carte Crypto France 2026, Cashback | TopCryptoCards », 182 540 car. |
| 🟡 | Vrai 404 | ❌ | /de/xxx-page-inexistante-404 → HTTP 200 (« TopCryptoCards — Comparatif cartes crypto Europe », robots index,follow) : soft-404, 8e semaine. Fix : `/* /404.html 404` dans public/_redirects |
| — | hreflang sans 404 | ✅ | /fr/cartes/nexo-card 200, 9 hreflang, tous → 200 |
| — | Crawlers IA autorisés | ✅ | robots.txt : GPTBot/PerplexityBot/ClaudeBot/Google-Extended explicitement autorisés, aucun `Disallow: /` |
| — | Sitemaps enfants | ✅ | index 200, 18 enfants (lastmod 2026-12-14), tous → 200 |
| 🟡 | Métriques GSC 7v7 | ⚪ | Indisponibles : daily.csv absent d'origin/main, Supermetrics TRIAL_EXPIRED (11/12), exports locaux = agrégats 90 j non datés |

Aucune régression vs 2026-12-08 (résultats identiques).

## Historique
### 2026-07-28 — 🔴 (probe échec réseau, non concluant : 7 checks "fetch failed")
### 2026-08-06 — ⚪ PROBE INDISPONIBLE (egress bloqué, non concluant)
### 2026-08-11 — ⚪ PROBE INDISPONIBLE (egress bloqué, non concluant)
### 2026-08-18 — ⚪ PROBE INDISPONIBLE (egress bloqué, non concluant)
### 2026-08-25 — ⚪ PROBE INDISPONIBLE (egress bloqué, non concluant)
### 2026-09-01 — 🟢 6/6 checks OK (via Chrome). Nouveau marché pt. Aucune régression.
### 2026-09-08 — 🟢 6/6 checks OK (via Chrome, fetch same-origin). Aucune régression.
### 2026-09-15 — 🟢 6/6 checks OK (via navigateur intégré, fetch same-origin). Aucune régression.
### 2026-09-29 — 🟢 6/6 OK (web_fetch). Aucune régression.
### 2026-10-06 — 🟢 6/6 OK (web_fetch). Aucune régression.
### 2026-10-13 — 🟢 6/6 OK (web_fetch). Aucune régression.
### 2026-10-20 — 🟢 6/6 OK (web_fetch). Aucune régression.
### 2026-10-27 — 🟡 5/6 (web_fetch). /de/xxx-404 sans erreur fetch : fallback 404 à confirmer.
### 2026-11-03 — 🟡 4/6 (web_fetch). 404 toujours ambigu (2e semaine), hreflang non extractibles. Aucune nouvelle régression.
### 2026-11-10 — 🟡 4/6 (web_fetch). Soft-404 probable (3e semaine), hreflang non extractibles. Aucune nouvelle régression.
### 2026-11-17 — 🟡 5/6 (navigateur intégré, fetch same-origin). Soft-404 CONFIRMÉ (HTTP 200, 4e semaine) ; hreflang 9/9 → 200. Aucune nouvelle régression.
### 2026-11-24 — 🟡 5/6 (navigateur intégré, fetch same-origin). Soft-404 toujours présent (HTTP 200, 5e semaine) ; hreflang 9/9 → 200. Aucune nouvelle régression.
### 2026-12-01 — 🟡 5/6 (navigateur intégré, fetch same-origin). Soft-404 toujours présent (HTTP 200, 6e semaine) ; hreflang 9/9 → 200. Aucune nouvelle régression.
### 2026-12-08 — 🟡 5/6 (web_fetch + navigateur intégré, fetch same-origin). Soft-404 toujours présent (HTTP 200, 7e semaine) ; hreflang 9/9 → 200. Aucune nouvelle régression.
### 2026-12-15 — 🟡 5/6 (web_fetch + navigateur intégré, fetch same-origin). Soft-404 toujours présent (HTTP 200, 8e semaine) ; hreflang 9/9 → 200 ; GSC 7v7 indisponible. Aucune nouvelle régression.
(les runs précédents restent ici — ne pas écraser cette section à la main)
