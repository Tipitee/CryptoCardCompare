# SEO + AI Visibility Dashboard — les KPIs, une page
Mis à jour chaque semaine par les automations. C'est LE fichier à ouvrir.

---

> ⏸️ **Run 09/11 : exports GSC périmés (56 j) → analyse non exécutée.** Dernier état connu = crash du 14/09 (0 clic/28 j). Action : exporter GSC (2 min) puis /report. Voir report-2026-11-09.md.

## Cette semaine — 2026-09-14

> ♻️ **Run 14/09 sur le MÊME export que le 08/09** (gsc-data non rechargé depuis, 6 j < seuil 7 j mais figé) → aucun mouvement W/W nouveau à lire. Sync chat : depuis le dernier run, ajout du **marché Portugal (pt)** — `llms.txt` + `llms-full.txt` + top-up `cards.markets` Supabase (79/80 cartes déjà taguées), dates localisées + page 404 PT. Rien de neuf côté outreach (toujours à lancer).
> 🔴 **CRASH confirmé, non résorbé.** Trend quotidien (Chart.csv) : pic W30 (26/07–01/08) = 2 892 imp/sem → chute W31 (387) → 147 → 122 → 94 → 72 → **95** (W36). **−94 % imp / −100 % clics sur 28 j vs 28 j précédents**, 0 clic depuis 4 sem. Cassure = migration Cloudflare (~28/07) + déploiements août. **L'hypothèse « reprise 3–6 sem. » du 24/08 est INFIRMÉE** (6 sem., aucune remontée) → cause structurelle, pas un lag de recrawl. Détail : `reporting/weekly-2026-09-08.md`.

| Métrique | Cette semaine (09-08) | Réf. (08-18) | Tendance | Source |
|---|---|---|---|---|
| Impressions — 28 derniers j | **409** | ~6 388 (28 j préc.) | 🔴 −94 % | gsc-data/Chart |
| Clics — 28 derniers j | **0** | 28 | 🔴 −100 % | gsc-data/Chart |
| Clics organiques — total 3 mois | 43 | 43 | ➡️ (fenêtre glissante pré-crash) | gsc-data/pages |
| Impressions — total 3 mois | ~14 167 | 13 818 | ➡️ (traîne pré-crash) | gsc-data/pages |
| Clics EN / ES / FR / IT / DE / AT / BE / PT | 19 / 10 / 5 / 4 / 2 / 2 / 0 / 0 | 19/10/5/4/2/2/0 | ➡️ | gsc-data/pages |
| Prisonniers page 2 (pos 11–20, >100 imp) | **0** | 1 | 🔴 tombé de page 2 | gsc-data/queries |
| Positions requêtes money | pos **55–95** | idem | 🔴 jamais ranké | gsc-data/queries |
| Doublons trailing-slash (paires ≥40 imp) | encore visibles (`/es`+`/es/`…) | ~57 | 🟡 purge stoppée (recrawl tari) | gsc-data/pages |
| Domaines référents | ≈ 0 | ≈ 0 | ➡️ | Ahrefs WT |

## Lire le dashboard
- Clics ↑ + visibilité IA plate = SEO classique fonctionne, AI SEO en retard → construire les pages comparaison/alternatives.
- Clics plats + visibilité ↑ = l'AI SEO compose de façon invisible au rank tracker → tenir le cap.
- Un marché ↑ et un autre ↓ = aller voir le weekly report segmenté avant de conclure.

## Focus de la semaine (maj 2026-12-14 — A12 Weekly Digest)
> A12 14/12 : ⚠️ aucune donnée GSC fraîche (pas de rapport A1 ce lundi, `daily.csv` absent d'origin, Supermetrics expiré le 11/12) → tendance 7v7 par marché inconnue ; export local 08/12 (90 j) : clics EN 86 · ES 20 · FR 18 · IT 12 · BE 4 · AT 4 · DE 2 · PT 2. Tech 🟡 5/6 (08/12, soft-404 /de 7e sem.) ; SERP 10/12 absent top 10 sur 12/12 (kucoin #1 FR) ; IA 0/25 (09/12). Aucun CRITIQUE, decay/striking aveugles, content-gap gelé → priorité = **instrument de mesure (BILAN 0.3)**. Digest : `reporting/digest-2026-12-14.md`.

**Action de la semaine : débloquer la source GSC — ajouter `gsc-pull@topcryptocards.iam.gserviceaccount.com` (Restreint) à `sc-domain:topcryptocards.eu` ou passer au propriétaire délégué, puis relancer « GSC pull ». Qui : Thomas.** _Rappels : Gnosis Pay → discontinued avant le 20/12 ; 2 commits locaux à pousser. Baselines manquantes : 7v7 par marché, rapport A1 14/12, refresh/striking-distance, domaines référents._

<details><summary>Focus précédent (2026-12-07)</summary>
> A12 07/12 : tech 🟡 5/6 (01/12, soft-404 /de 7e sem.) ; SERP 26/11 absent top 10 sur 12/12 (pas de run 03/12 ; guru99 #1 FR+DE, cryptoslate #1 EN, bybit wiki #1 ES, aranzulla #1 IT, revolut #1 BE, wko.at #1 AT) ; IA 0/25 (18/11, runs SoV 25/11 + 02/12 manquants) ; clics par marché inconnus (export GSC figé depuis 14/09, 84 j) ; decay/striking-distance vides ; aucun CRITIQUE → priorité = **content-gap**. Digest : `reporting/digest-2026-12-07.md`.

**Action de la semaine : publier le draft Krak vs N26 (`seo/drafts/s-krak-vs-bank-n26-*`, 6 langues, déjà rédigé, demande GSC n°1) — fallback A8 compatible avec la pause nouveaux articles (commit 44c03e4) ; `/de/bitpanda-karte-stufen` reste le suivant (non exécuté depuis 10 sem.).** _Baselines manquantes : export GSC frais ; runs SoV 25/11 + 02/12 ; run SERP 03/12 ; `internal-link-finder` ; outreach (domaines référents ≈ 0)._
</details>

<details><summary>Focus précédent (2026-11-30)</summary>
> A12 30/11 : tech 🟡 5/6 (24/11, soft-404 /de 5e sem., 200+noindex à arbitrer) ; SERP 26/11 absent top 10 sur 12/12 (guru99 #1 FR+DE, cryptoslate #1 EN, bybit wiki #1 ES, aranzulla #1 IT, revolut #1 BE, wko.at #1 AT) ; IA 0/25 (18/11, pas de run SoV le 25/11) ; clics par marché inconnus (export GSC figé depuis 14/09, 77 j) ; decay/striking-distance vides ; aucun CRITIQUE → priorité = **content-gap**. Digest : `reporting/digest-2026-11-30.md`.

**Action de la semaine : rédiger et publier `/de/bitpanda-karte-stufen` (+ /at) — BRIEF 1 du run content-gap du 25/09, non exécuté depuis ~10 sem. ; vérifier paliers/seuils/taux dans `cards` avant publication.** Détail : `seo/state/content-gap-queue.md` (Run 2026-09-25). _Baselines manquantes : export GSC frais ; run SoV 25/11 ; `internal-link-finder` ; outreach (domaines référents ≈ 0)._
</details>

<details><summary>Focus précédent (2026-11-23)</summary>
> A12 23/11 : tech 🟡 5/6 (17/11, soft-404 /de 4e sem. — choix délibéré 200+noindex documenté dans `_redirects`, à arbitrer) ; SERP 19/11 absent top 10 sur 12/12 (kucoin #1 FR, guru99 #1 DE, bleap #1 EN, datawallet #1 ES, btc-echo #1 AT) ; IA 0/25 (18/11) ; decay et striking-distance vides (export GSC figé depuis 14/09, 70 j) ; aucun CRITIQUE → priorité = **content-gap**. Digest : `reporting/digest-2026-11-23.md`.

**Action de la semaine : rédiger et publier BRIEF 1 du run content-gap du 25/09 — `/de/bitpanda-karte-stufen` (+ /at), non exécuté depuis 9 sem. ; vérifier paliers/seuils BEST/taux dans `cards` avant publication.** Détail : `seo/state/content-gap-queue.md` (Run 2026-09-25). _Baselines manquantes : export GSC frais ; `internal-link-finder` ; outreach (domaines référents ≈ 0)._
</details>

<details><summary>Focus précédent (2026-11-16)</summary>
> A12 16/11 : tech 🟡 4/6 (10/11, soft-404 /de 3e sem.) ; SERP 12/11 absent top 10 sur 12/12 (guru99 #1 DE, bleap #1→#8 ES, btc-echo #1 AT sur Bitpanda Card, penchan.co #1 BE) ; IA 0/25 (11/11) ; decay et striking-distance vides (export GSC figé depuis 14/09, 63 j) ; aucun CRITIQUE → priorité = **content-gap**. Digest : `reporting/digest-2026-11-16.md`.

**Action de la semaine : rédiger et publier BRIEF 1 du run content-gap du 25/09 — `/de/bitpanda-karte-stufen` (+ en/fr/es/it), non exécuté depuis 7+ sem. ; vérifier paliers/seuils/taux dans `cards` avant publication.** Détail : `seo/state/content-gap-queue.md` (Run 2026-09-25). _Baselines manquantes : export GSC frais ; `internal-link-finder` ; outreach (domaines référents ≈ 0) ; `curl -I` sur le 404 DE._
</details>

<details><summary>Focus précédent (2026-11-09)</summary>
> A12 09/11 : tech 🟡 4/6 (03/11, 404 DE toujours à confirmer) ; SERP 05/11 absent top 10 sur 12/12 (Bleap #1 EN, penchan.co #1-2 BE / #2 AT) ; IA 0/25 (04/11) ; decay et striking-distance vides (export GSC figé depuis 14/09, 56 j) ; aucun CRITIQUE → priorité = **content-gap**. Digest : `reporting/digest-2026-11-09.md`.

**Action de la semaine : rédiger et publier BRIEF 1 du run content-gap du 25/09 — `/de/bitpanda-karte-stufen` (+ en/fr/es/it), non exécuté depuis 6+ sem. ; vérifier paliers/seuils/taux dans `cards` avant publication.** Détail : `seo/state/content-gap-queue.md` (Run 2026-09-25). _Baselines manquantes : export GSC frais ; `internal-link-finder` ; outreach (domaines référents ≈ 0) ; `curl -I` sur le 404 DE._

</details>

<details><summary>Focus précédent (2026-11-02)</summary>
> A12 02/11 : tech 🟡 5/6 (27/10, 404 à confirmer) ; SERP 29/10 absent top 10 sur 12/12 (Bleap #1 DE/ES, penchan.co entrant BE/AT) ; IA 0/25 (28/10) ; decay et striking-distance vides (export GSC figé depuis 14/09, 49 j) ; aucun CRITIQUE → priorité = **content-gap**. Digest : `reporting/digest-2026-11-02.md`.

**Action de la semaine : rédiger et publier BRIEF 1 du run content-gap du 25/09 — `/de/bitpanda-karte-stufen` (+ en/fr/es/it), non exécuté depuis 5+ sem. ; vérifier paliers/seuils/taux dans `cards` avant publication.** Détail : `seo/state/content-gap-queue.md` (Run 2026-09-25). _Baselines manquantes : export GSC frais ; `internal-link-finder` ; outreach (domaines référents ≈ 0) ; `curl -I` sur le 404 DE._

</details>

<details><summary>Focus précédent (2026-10-26)</summary>

> A12 26/10 : tech 🟢 6/6 (20/10) ; SERP 22/10 absent top 10 sur 12/12 (Bleap en hausse) ; IA 0/25 (21/10) ; decay et striking-distance vides (export GSC figé depuis 14/09, 42 j) ; content-gap saturé → priorité = **content-gap**. Digest : `reporting/digest-2026-10-26.md`.

**Action de la semaine : rédiger et publier BRIEF 1 du run content-gap du 25/09 — `/de/bitpanda-karte-stufen` (+ en/fr/es/it), non exécuté depuis 4+ sem. ; vérifier paliers/seuils/taux dans `cards` avant publication.** Détail : `seo/state/content-gap-queue.md` (Run 2026-09-25). _Baselines manquantes : export GSC frais ; `internal-link-finder` ; outreach (domaines référents ≈ 0) non lancé._

</details>

<details><summary>Focus précédent (2026-10-19)</summary>

> A12 19/10 : priorité = **content-gap** (Bitpanda DE/AT). Digest : `reporting/digest-2026-10-19.md`.

</details>

<details><summary>Focus précédent (2026-10-12)</summary>

> A12 12/10 : priorité = **content-gap** (Bitpanda DE/AT). Digest : `reporting/digest-2026-10-12.md`.

</details>

<details><summary>Focus précédent (2026-10-05)</summary>

> A12 05/10 : priorité = **content-gap** (Bitpanda DE/AT). Digest : `reporting/digest-2026-10-05.md`.

</details>

<details><summary>Focus précédent (2026-09-28)</summary>

> A12 28/09 : tech 🟢 6/6 (dernier check réel = 09-15, aucun nouveau run depuis 13 j — à relancer) ; decay et striking-distance toujours vides (0 candidat, bloqués faute d'export GSC frais, dernier chargé le 08/09) ; content-gap a un nouveau run (25/09) avec une page neuve prête → priorité = **exécuter le content-gap avant l'outreach cette semaine**. Digest : `reporting/digest-2026-09-28.md`.

**Action de la semaine : rédiger et publier le BRIEF 1 du run content-gap du 25/09 — page thématique-décision « paliers carte Bitpanda » (`/de/bitpanda-karte-stufen` + en/fr/es/it), seul gap de page neuve confirmé ce run, fit money via la review Bitpanda, marché DE/AT à forte intention transactionnelle.** Détail complet : `seo/state/content-gap-queue.md` (Run 2026-09-25, BRIEF 1). En parallèle, les BRIEFs 2 et 3 du même run corrigent 2 doublons en formation détectés dans la file (REFORMAT de blogs 2026 déjà publiés, pas de nouvelle page) — à traiter avant toute exécution des anciennes versions « nouvelle page » (briefs 08-07/09-11). _L'outreach (J0 = The Big Whale + Journal du Coin, cf. `EMAILS-OUTREACH.md`) reste le vrai levier plafond (domaines référents ≈ 0) mais n'a toujours pas été lancé depuis le 08/09 — à reprendre dès le content-gap expédié._


</details>

<details><summary>Focus précédent (2026-09-14)</summary>

> A12 14/09 : tech 🟢 6/6, files decay/striking/gap sans candidat urgent, export GSC figé (= 08/09) → priorité inchangée = **autorité/outreach**. Digest : `reporting/digest-2026-09-14.md`.

**Action (< 4 h) : lancer l'outreach. J0 = envoyer l'exclu à The Big Whale (Grégory Raymond) + Journal du Coin, puis s'inscrire à Source of Sources et Qwoted, et logger chaque envoi dans `seo/backlinks-outreach.xlsx`.** Emails prêts dans `seo/EMAILS-OUTREACH.md`, cibles et accroches dans `seo/PITCH-PRESSE.md`, stratégie dans `seo/PLAN-BACKLINKS.md`. La page-étude (asset) a été renforcée le 08/09 : schema FAQPage + bloc « reprise presse » sur les 5 langues. _Verdict établi le 08/09 : test sur 4 money pages (pas de `noindex`, HTTP 200, 73 454 car. prérendus, indexées OK dans GSC) → cause technique écartée. Le crash = fin de l'échantillonnage « honeymoon » (site neuf, interrompu par la migration ~28/07) + domaines référents ≈ 0 → pages saines mais ran. pos 55–95, jamais affichées. Aucun gain on-page à portée. Seul levier : l'autorité. Brief complet : `reporting/handoff-outreach-2026-09-08.md`. À surveiller : bleap.finance top 5 / 6 marchés (SERP 03/09) ; mention IA FR « cashback sans staking » perdue._

</details>

<details><summary>Focus précédent (2026-09-07)</summary>

**Recharger un export GSC frais — dernier = 18/08, 20 j > seuil 7 j, BLOQUANT (3ᵉ sem.). < 15 min.** _Reçu le 08/09 → débloqué. Voir focus courant._

</details>

<details><summary>Focus précédent (2026-08-31)</summary>

**Recharger un export GSC frais — dernier = 18/08, 13 j > seuil 7 j, BLOQUANT. < 15 min.** _Data = verrou ; decay/striking gelés, sonde tech alors HS. Fallback prêt : title/meta `/en/cards/okx-card`. Surveiller bleap.finance (5 marchés) + 1 mention IA FR cashback sans staking._

</details>

<details><summary>Focus précédent (2026-08-24)</summary>

**Réécrire le title + meta de `/en/cards/okx-card` (seul prisonnier page 2, pos 12, 137 imp, 0 clic, figé 4 sem.) — < 30 min.** _Reconduit S+1 : aucun CRITIQUE tech (sonde ⚪ HS), files decay + striking-distance vides → cette page reste le seul gain on-page à portée. Prérequis données : recharger un export GSC frais (dernier = 18/08)._ C'est la seule page proche de la page 1 : ~28 % des clics sont sur le top 10, cette page frôle le seuil sans le franchir, et son snippet ne convertit pas (0 clic sur 137 imp). Un title/meta orienté « review + frais + cashback » est le seul gain on-page à portée cette semaine. Variantes fournies dans le weekly report. (Trailing-slash : **rien à faire** — 308 déjà en place sur Cloudflare Pages, vérifié 18/08 ; les ~57 paires sont un résidu Netlify qui se purge au recrawl.)

</details>

> Vrai levier plafond = **autorité / backlinks** (domaines référents ≈ 0) — hors périmètre « < 4 h » mais c'est LE chantier. L'étude « cartes crypto Europe 2026 » est en ligne (vérifié 23/08 dans le chat Website SEO report) : lancer l'outreach (Journal du Coin, The Big Whale) est la priorité stratégique parallèle. **Aussi : recharger un export GSC frais** (dernier = 08-18) pour que le prochain run ait de la vraie donnée W/W.

## Focus de la semaine (2026-10-12)
Exports GSC périmés (14/09). Aucune ligne mise à jour cette semaine : exporter Queries+Pages (90 j) puis relancer /report. Voir report-2026-10-12.md.
