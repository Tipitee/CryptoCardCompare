# File — briefs de contenu (A8)
Aucun run encore. La tâche A8 (vendredi 8h) ou le raccourci /gap remplit ce fichier.
Chaque brief approuvé → confié au maker A9 (Phase 3) → checker A11 → toi → publication.

## Briefs

---
### RUN 2026-07-23 (A8 /gap)

#### BRIEF 1 — Cartes crypto au Royaume-Uni (marché EN/UK) — NOUVELLE PAGE
- **Query cible / buyer query mappée** : "Which crypto cards work in the UK?" (en, commercial). Slug proposé : `/en/crypto-cards-uk`.
- **Anti-doublon** : aucune page UK-spécifique. `/en/crypto-cards-europe` traite l'Europe ; `en` = marché UK 🇬🇧 (CLAUDE.md) mais aucune page ne cible FCA/GBP → gap réel.
- **Intention** : commercial (choix de carte → clic affilié). Fit money page fort.
- **2× meilleur que le gagnant actuel** : les concurrents listent des cartes "Europe" génériques ; nous livrons un **tableau de disponibilité réelle UK** (statut d'enregistrement FCA cryptoasset, top-up en GBP, Apple/Google Pay UK) tiré de Supabase `cards` (filtre market=en), + note post-Brexit (cartes fermées aux résidents UK).
- **Outline (H2 = questions)** :
  - Which crypto cards are actually available in the UK in 2026?
  - Which UK crypto cards are FCA-registered?
  - Can I top up a crypto card in GBP (not just EUR)?
  - What's the best crypto card for UK cashback?
  - Which cards left the UK / don't accept UK residents?
- **Réponse clé (~100 mots)** : In 2026 the crypto cards that work for UK residents are those with an FCA cryptoasset registration and GBP top-up. Availability differs from the EU: some EU-only cards (SEPA/EUR IBAN) don't onboard UK users, so check the provider's country list before applying. For cashback, no-staking cards (e.g. Binance-style BNB rewards up to 8%) avoid locking tokens, while tiered cards (Crypto.com 0–5% in CRO) require staking. Prioritise cards with GBP loading, Apple/Google Pay UK support and a clear FCA status. Our UK availability table (Supabase, updated 2026-07-23) shows which cards accept UK residents and in what currency.
- **FAQ (3–5)** : Are crypto cards legal in the UK? · Do I pay UK tax when I spend crypto with a card? (link cluster) · Which crypto card has the best GBP cashback? · Does Crypto.com work in the UK in 2026? · Can I use a crypto card without a UK bank account?
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money), `/en/crypto-card-cashback` (money), `/en/reviews/crypto-com-card`, `/en/crypto-cards-europe` (parent), cluster tax UK (Brief 2).
- **Données Supabase à insérer (datées 2026-07-23)** : table cards filtrée market=en → colonnes : carte | accepte résidents UK (O/N) | top-up GBP (O/N) | cashback max | staking requis | FCA-registered. Vérifier chaque ligne contre `cards` avant publication.
- **Localisation 5 langues** : page **EN uniquement** (spécifique marché UK). NE PAS traduire en fr/de/es/it — hors marché. hreflang self `en-GB`. (Exception à la règle 5 langues : justifiée par la spécificité marché.)

#### BRIEF 2 — Krypto-Cashback & Karten-Steuer in Deutschland — NOUVELLE PAGE
- **Query cible / buyer query mappée** : "Muss ich Krypto-Cashback in Deutschland versteuern?" (de) + "Welche Krypto-Karte hat keine Jahresgebühr?" (proximité). Slug proposé : `/de/krypto-karte-steuern` (+ `/at/krypto-karte-steuern`).
- **Anti-doublon** : le seul post fiscal existant (`/de/blog/kryptokarten-steuern-in-frankreich-cashback`) porte sur la **France** traduite en DE — il NE répond PAS à la fiscalité allemande. Gap réel (règle A8 : une réponse FR ne couvre pas la query DE).
- **Intention** : informational, mais **détenue par les concurrents** (Koinly, Blockpit, CoinLedger rankent) et forte valeur E-E-A-T → alimente les money pages DE en confiance + maillage.
- **2× meilleur** : Koinly/Blockpit donnent la théorie générale (§23 EStG, règle 1 an, Freigrenze 256/1000 €) ; nous ajoutons des **exemples chiffrés carte par carte** avec les taux réels Supabase (cashback en CRO/BNB = "sonstige Einkünfte" reçu → base = cours du jour de réception ; puis §23 sur la revente). Angle unique : "cashback versé en token volatil" = double événement fiscal, illustré.
- **Outline (H2 = questions)** :
  - Ist Krypto-Cashback in Deutschland steuerpflichtig?
  - Wie wird Cashback in CRO/BNB besteuert (Zufluss vs. Veräußerung)?
  - Gilt die 1-Jahres-Frist und die Freigrenze von 256/1000 €?
  - Muss ich beim Bezahlen mit der Krypto-Karte Steuern zahlen?
  - Welche Anlage brauche ich (SO)?
- **Réponse clé (~100 Wörter)** : Krypto-Cashback gilt in Deutschland in der Regel als sonstige Einkünfte: maßgeblich ist der Marktwert des Tokens (z. B. CRO, BNB) im Moment des Zuflusses. Bis zur Freigrenze von 256 € pro Jahr bleibt es steuerfrei; darüber ist der volle Betrag zu versteuern. Verkaufst du den erhaltenen Token später, greift zusätzlich § 23 EStG: nach über 12 Monaten Haltedauer ist der Gewinn steuerfrei, sonst bis zur Freigrenze von 1.000 €. Auch das Bezahlen mit Krypto ist eine Veräußerung. Angaben erfolgen über die Anlage SO. Keine Steuerberatung — im Zweifel Fachperson fragen. (Stand 2026-07-23.)
- **FAQ (3–5)** : Ist Cashback in Fiat steuerfrei? · Was ist die Freigrenze 256 € vs. 1.000 €? · Zählt Bezahlen mit Krypto als Verkauf? · Welche Karten zahlen Cashback in Euro statt Token? · Gilt das auch in Österreich? (Hinweis: AT abweichend — 27,5 % KESt).
- **Liens internes (≥1 money page)** : → `/de/beste-krypto-karte` (money), `/de/krypto-karte-cashback` (money), `/de/krypto-karte-ohne-jahresgebuehr`, `/de/karten/bitpanda-card`.
- **Données Supabase (datées 2026-07-23)** : pour l'exemple chiffré, taux réels : Crypto.com 0–5 % CRO (staking), Binance 0,1–8 % BNB (sans staking), Bybit jusqu'à 10 % MNT. Ajouter colonne "cashback en token vs euro" depuis `cards`.
- **Localisation — ADAPTER, jamais traduire** : **DE + AT** = deux pages distinctes avec un droit fiscal différent, PAS une traduction :
  - **DE** : § 23 EStG, règle de détention 1 an (revente exonérée), Freigrenze 256 € (sonstige Einkünfte) / 1 000 € (§23), déclaration Anlage SO, référence BMF-Schreiben.
  - **AT** : régime totalement différent — 27,5 % KESt (Sondersteuersatz), PAS de règle 1 an depuis la réforme 2022, notion de « Neuvermögen », retenue par la plateforme. Ne JAMAIS réutiliser les chiffres DE.
  - NE PAS étendre à fr/es/it depuis ce brief (chaque pays a sa fiscalité propre — voir ci-dessous). Disclaimer non-conseil fiscal + auteur cité (E-E-A-T) sur chaque version.

#### BRIEF 3 — Quelle carte crypto rembourse Netflix & Spotify — REFORMAT (page existante, mauvais format)
- **Query cible / buyer query mappée** : "Which crypto card gives cashback on Netflix and Spotify?" (en, commercial) + équivalents 5 langues.
- **Anti-doublon** : un slug existe déjà (`/en/blog/crypto-card-subscription-refunds-netflix-spotify-2025` + fr/de/es/it). **Pas de nouvelle page** → **refresh + changement de format** (Pass 3 : bon mot-clé, mauvais format + daté 2025).
- **Intention** : commercial (query "which card" → clic affilié) mais servie aujourd'hui par un post narratif informationnel daté 2025.
- **2× meilleur** : transformer le récit en **tableau comparatif des cartes qui remboursent les abonnements** (carte | Netflix | Spotify | Prime | palier requis | staking), tiré de nos données — que les concurrents n'ont pas de façon carte-par-carte. Donnée en main : Crypto.com rembourse Spotify (≤12,99 €/mois), Netflix (≤13,99 €/mois), Amazon Prime aux paliers supérieurs (staking CRO requis) ; comparer aux cartes sans remboursement d'abo.
- **Outline (H2 = questions)** :
  - Quelles cartes crypto remboursent Netflix et Spotify en 2026 ?
  - Faut-il staker pour débloquer le remboursement d'abonnements ?
  - Crypto.com vs alternatives : combien récupère-t-on vraiment ?
  - Le remboursement est-il versé en token (volatil) ?
- **Réponse clé (~100 mots)** : En 2026, le remboursement d'abonnements Netflix/Spotify reste surtout l'apanage des cartes à paliers avec staking : la Crypto.com Visa rembourse Spotify (jusqu'à 12,99 €/mois), Netflix (jusqu'à 13,99 €/mois) et Amazon Prime sur ses niveaux supérieurs, à condition de staker des CRO. Les cartes sans staking (type Binance, cashback BNB) offrent du cashback mais rarement le remboursement intégral d'abonnements. Le remboursement est versé en token, dont la valeur fluctue. Avant de choisir, comparez le palier requis, le montant de CRO à immobiliser et la valeur réelle récupérée. Notre tableau (données 2026-07-23) détaille carte par carte. 
- **FAQ (3–5)** : Quelles cartes remboursent Netflix ? · Faut-il staker ? · Le remboursement est-il en euros ou en token ? · Combien de CRO faut-il bloquer ? · Existe-t-il une carte sans staking qui rembourse les abos ?
- **Liens internes (≥1 money page)** : → `/fr/carte-crypto-cashback` (money), `/fr/meilleure-carte-crypto` (money), `/fr/avis/crypto-com-card`, `/fr/carte-crypto-recompenses`.
- **Données Supabase (datées 2026-07-23)** : Crypto.com Netflix ≤13,99 €, Spotify ≤12,99 €, Prime remboursé (paliers Ruby+/staking) ; vérifier montants et paliers actuels dans `cards`/`cardReviews` avant publi.
- **Localisation 5 langues — ADAPTER, jamais traduire** : mettre à jour les 5 variantes (même `topic_key`), retirer "2025" → 2026, ajouter le tableau. Chaque marché doit avoir des infos qui lui sont propres, pas une traduction du montant :
  - **en (UK)** : montants en **£** (Netflix UK, Spotify UK au tarif GBP), disponibilité UK de la carte (résidents acceptés), mention statut FCA.
  - **fr / be** : montants € au tarif FR/BE, préciser la disponibilité Belgique (marché be distinct — cartes réellement ouvertes aux résidents belges).
  - **de / at** : montants € au tarif DE/AT, disponibilité Autriche vérifiée séparément ; note sur le remboursement en token = événement fiscal (cf. Brief 2, règles DE ≠ AT).
  - **es / it** : tarifs abonnements locaux (Netflix/Spotify ES et IT diffèrent), cartes réellement disponibles sur chaque marché depuis Supabase `cards`.
  - Règle générale : disponibilité de la carte, devise, tarif d'abonnement et note fiscale = TOUJOURS revérifiés par pays, jamais recopiés d'une langue à l'autre.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/en/crypto-cards-uk` (commercial, aucune page UK, fit money page fort).**


---
### RUN 2026-07-24 (A8 /gap)

**Constat Pass 1 (couverture buyer-queries)** : les 25 buyer queries sont **quasi toutes couvertes** par une page dédiée pertinente (thématiques × 7 marchés, reviews × 25 cartes × 7 marchés, compare A-vs-B, brands, alternatives × 16 marques, IBAN, sans-KYC, voyage, débutant, virtuelle/physique, calculateurs). Aucun gap **commercial/transactionnel** neuf : l'espace commercial est saturé. Les seuls trous réels restants sont **informationnels (fiscalité)** — territoire détenu par les concurrents (Koinly, Blockpit) et à forte valeur E-E-A-T qui alimente les money pages. Pass 2 confirme : Koinly possède des pages dédiées « crypto debit card taxes » et « spending crypto = disposal (CGT) » que nous n'avons PAS par marché ; nos seules pages fiscales portent sur la **France** (traduite en de/en/es), donc EN/UK, ES et IT n'ont **aucune** page fiscale propre. cryptocardindex.com/CardScan mise sur un **tableau filtrable par frais/KYC/cashback** — déjà couvert chez nous (Compare + `/xx/crypto-card-fees` + calculateurs), pas un gap.

| # | Sujet | Query cible | Marché | Format | Effort | Intention |
|---|-------|-------------|--------|--------|--------|-----------|
| 1 | Fiscalité carte crypto UK (spend + cashback) | Do I pay UK tax when I spend crypto with a card? | en/UK | Page-guide + FAQ | M | info (cluster→commercial UK) |
| 2 | Fiscalidad tarjeta cripto España | ¿Los cashbacks cripto tributan en España? | es | Page-guide + FAQ | M | informational |
| 3 | Tasse carte crypto Italia | Le carte crypto sono tassate in Italia? | it | Page-guide + FAQ | M | informational |
| — | Meilleure carte / cashback / sans-staking / IBAN / débutant / voyage / sans-KYC | (10 queries commerciales) | tous | thématique | — | **COUVERTE** |
| — | Crypto.com vaut le coup / Bitpanda / Nexo conviene | (transactionnel) | fr/de/es/it | review | — | **COUVERTE** |
| — | Crypto.com ou Nexo | comparatif A-vs-B | tous | compare | — | **COUVERTE** |
| — | Alternatives Binance en Europe | binance card alternatives | tous | alternatives | — | **COUVERTE** |
| — | Disponible en Belgique / Autriche | (dispo pays) | be/at | thématique pays | — | **COUVERTE** |
| — | Cashbacks imposables en France | fiscalité cashback FR | fr | blog + §thématique | — | **COUVERTE** |
| — | Krypto-Cashback versteuern DE/AT | fiscalité DE/AT | de/at | (briefé RUN 07-23) | — | EN FILE |
| — | Netflix/Spotify reformat | which card refunds subs | en+5 | (briefé RUN 07-23) | — | EN FILE |

#### BRIEF 1 — Fiscalité des cartes crypto au Royaume-Uni (dépense + cashback) — NOUVELLE PAGE
- **Query cible / buyer query mappée** : "Do I pay UK tax when I spend crypto with a card?" + "Is crypto card cashback taxable in the UK?" (en, informational). Slug proposé : `/en/crypto-card-tax-uk`.
- **Anti-doublon** : aucune page fiscale UK. La seule page fiscale EN (`/en/blog/taxation-of-crypto-cards-in-france...`) porte sur la **France** — hors sujet pour un résident UK (règle A8 : une réponse FR ne couvre pas la query UK). Gap réel. Comble aussi la FAQ « Do I pay UK tax when I spend crypto with a card? » identifiée comme cluster dans le BRIEF 1 du RUN 07-23 (page UK cards).
- **Intention** : informational, mais **détenue par Koinly** (page « crypto debit card taxes » rank) + forte valeur E-E-A-T → nourrit la confiance des money pages EN/UK et le maillage vers la page UK cards.
- **2× meilleur que le gagnant actuel** : Koinly donne la théorie HMRC générique (spending = disposal = CGT ; cashback ≈ rebate/misc income) ; nous ajoutons **l'angle carte-par-carte** avec nos données Supabase : chaque paiement en crypto via la carte = *disposal* soumis à la CGT (allowance annuelle réduite), et le **cashback versé en token volatil** = double événement (revenu à réception + CGT à la revente). Illustration chiffrée en £ avec les taux réels de nos cartes. Personne ne relie la mécanique fiscale à la carte précise.
- **Outline (H2 = questions)** :
  - Do I pay tax when I spend crypto with a card in the UK?
  - Is crypto card cashback taxable in the UK?
  - How does the Capital Gains Tax allowance apply to card spending?
  - Cashback paid in a volatile token: two taxable events explained
  - Which records do I need to keep (and which cards make it easier)?
- **Réponse clé (~100 mots)** : In the UK, spending crypto with a card is a disposal, so HMRC may charge Capital Gains Tax on any gain between what you paid for the coin and its value when you spend it — the annual CGT allowance is small, so frequent spenders can exceed it fast. Card cashback is different: rewards paid in crypto are generally treated as income at the market value on the day you receive them, then any later rise is a separate capital gain when you sell or spend them. Cards that pay cashback in a stablecoin (or let you cash out to GBP) simplify record-keeping. This is general information, not tax advice — confirm your position with an adviser or HMRC. (Data 2026-07-24.)
- **FAQ (3–5)** : Is spending crypto with a card a taxable event in the UK? · Is crypto cashback taxed as income or capital gain? · Does the CGT allowance cover everyday card spending? · Do stablecoin-cashback cards reduce my tax admin? · Do I report this on Self Assessment? (verify current allowance/rates at publish — HMRC figures change each tax year).
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money), `/en/crypto-card-cashback` (money), `/en/crypto-cards-uk` (page UK cards, RUN 07-23), `/en/reviews/crypto-com-card`.
- **Données Supabase à insérer (datées 2026-07-24, à revérifier dans `cards` avant publi)** : pour l'exemple chiffré, cashback versé en token vs stable : Crypto.com 0–8 % en CRO (staking), Binance BNB (sans staking), Nexo 2 % en BTC/NEXO, Brighty 1,75 % en USDC (stable = admin fiscale simplifiée). Ajouter colonne « cashback token vs stablecoin ».
- **Localisation — ADAPTER, jamais traduire** : page **EN/UK uniquement** (droit HMRC spécifique). Ne PAS traduire vers fr/de/es/it — chaque pays a sa fiscalité (voir briefs 2 & 3, et RUN 07-23 DE/AT). hreflang self `en-GB`. À revérifier au moment de la publication : montant de la CGT allowance de l'année fiscale en cours, taux CGT, seuils Self Assessment. Disclaimer non-conseil fiscal + auteur cité (E-E-A-T).

#### BRIEF 2 — Fiscalidad de las tarjetas cripto en España — NOUVELLE PAGE
- **Query cible / buyer query mappée** : "¿Los cashbacks cripto tributan en España?" / "¿Pago impuestos al pagar con tarjeta cripto?" (es, informational). Slug proposé : `/es/fiscalidad-tarjeta-cripto-espana`.
- **Anti-doublon** : aucune page fiscale espagnole. La seule page ES fiscale (`/es/blog/fiscalidad-de-las-tarjetas-cripto-en-francia...`) porte sur la **France** traduite — ne répond PAS à la fiscalité espagnole. Gap réel.
- **Intention** : informational, territoire Koinly/Blockpit → E-E-A-T qui alimente les money pages ES.
- **2× meilleur** : théorie générale AEAT chez les concurrents ; nous ajoutons **l'exemple carte-par-carte** avec taux Supabase : pagar con cripto = *permuta/transmisión* → **ganancia patrimonial** en base del ahorro (tramos 19 %–28 %) ; cashback en token = ganancia a integrar, con doble evento a la reventa. Mención Modelo 100 y Modelo 721 (declaración de criptos en el extranjero) que los guías genéricas no ligan a la tarjeta concreta.
- **Outline (H2 = questions)** :
  - ¿Pago impuestos al pagar con una tarjeta cripto en España?
  - ¿El cashback en cripto tributa en el IRPF?
  - ¿Cómo se calcula la ganancia patrimonial (tramos del ahorro)?
  - Cashback en token volátil: los dos momentos fiscales
  - ¿Modelo 100, Modelo 721? Qué declarar y cuándo
- **Réponse clé (~100 palabras)** : En España, pagar con una tarjeta cripto se considera una transmisión de criptomonedas: la diferencia entre el valor de adquisición y el valor al gastarla es una ganancia (o pérdida) patrimonial que tributa en la base del ahorro del IRPF, por tramos (aproximadamente 19 %–28 % según el importe). El cashback recibido en cripto se valora a precio de mercado el día que lo recibes y, al venderlo o gastarlo después, genera una segunda ganancia patrimonial. Puede aplicar el Modelo 721 si tienes criptos en plataformas extranjeras por encima del umbral. Las tarjetas que pagan cashback en stablecoin simplifican el cálculo. Información general, no asesoramiento fiscal. (Datos 2026-07-24.)
- **FAQ (3–5)** : ¿Pagar con cripto genera ganancia patrimonial? · ¿El cashback tributa aunque no lo venda? · ¿Qué tramos del ahorro se aplican? · ¿Debo presentar el Modelo 721? · ¿Qué tarjetas pagan cashback en euros/stablecoin? (verificar tramos y umbrales AEAT vigentes antes de publicar).
- **Liens internes (≥1 money page)** : → `/es/mejor-tarjeta-cripto` (money), `/es/tarjeta-cripto-cashback` (money), `/es/tarjetas-crypto-espana`, `/es/opiniones/crypto-com-card`.
- **Données Supabase (datées 2026-07-24)** : mêmes taux que Brief 1 (Crypto.com CRO, Nexo BTC, Brighty USDC…) pour l'exemple chiffré en € ; ajouter colonne cashback token vs stablecoin ; revérifier dans `cards`.
- **Localisation — ADAPTER, jamais traduire** : page **ES uniquement** (droit AEAT). Ne PAS réutiliser les chiffres FR/DE/UK/IT. À revérifier au publish : tramos base del ahorro en vigueur, umbral Modelo 721, tratamiento del cashback. Disclaimer non-conseil fiscal + auteur cité. NB : Belgique (be) a SA propre fiscalité — ne pas confondre avec ES.

#### BRIEF 3 — Tassazione delle carte crypto in Italia — NOUVELLE PAGE
- **Query cible / buyer query mappée** : "Le carte crypto sono tassate in Italia?" / "Il cashback cripto è tassato in Italia?" (it, informational). Slug proposé : `/it/tasse-carte-crypto-italia`.
- **Anti-doublon** : aucune page fiscale italienne (pas même une traduction FR côté it). Gap réel et total.
- **Intention** : informational, territoire Koinly → E-E-A-T qui alimente les money pages IT.
- **2× meilleur** : théorie générale (imposta sostitutiva sulle plusvalenze cripto, quadro RW/RT) chez les concurrents ; nous lions à la **carte** : pagare in cripto = realizzo di plusvalenza ; cashback in token = componente da valorizzare al ricevimento + secondo evento alla vendita. Esempio numerico con i tassi reali Supabase, in €.
- **Outline (H2 = questions)** :
  - Pagare con una carta crypto in Italia è tassato?
  - Il cashback in cripto è una plusvalenza tassabile?
  - Come si calcola l'imposta sostitutiva sulle cripto?
  - Cashback in token volatile: i due momenti fiscali
  - Quadro RW / RT: cosa dichiarare
- **Réponse clé (~100 parole)** : In Italia, pagare con una carta crypto è un realizzo: la differenza tra il valore di acquisto e il valore al momento della spesa è una plusvalenza soggetta a imposta sostitutiva sulle cripto-attività. Il cashback ricevuto in cripto va valorizzato al prezzo di mercato del giorno in cui lo ricevi e, quando in seguito lo vendi o lo spendi, genera una seconda plusvalenza. Vanno considerati il quadro RW (monitoraggio) e il quadro RT (plusvalenze). Le carte che pagano cashback in stablecoin semplificano il calcolo. Informazioni generali, non consulenza fiscale — verifica la tua posizione con un commercialista. (Dati 2026-07-24.)
- **FAQ (3–5)** : Spendere cripto con la carta genera plusvalenza? · Il cashback è tassato anche se non lo vendo? · Qual è l'aliquota dell'imposta sostitutiva? · Devo compilare il quadro RW? · Quali carte pagano cashback in euro/stablecoin? (**verificare aliquota e soglie vigenti al momento della pubblicazione** — la normativa cripto IT è cambiata di recente: aliquota e soglia €2.000 da riverificare, non citare cifre 2026 senza conferma).
- **Liens internes (≥1 money page)** : → `/it/migliore-carta-cripto` (money), `/it/carta-cripto-cashback` (money), `/it/carte-crypto-italia`, `/it/recensioni/nexo-card`.
- **Données Supabase (datées 2026-07-24)** : mêmes taux que Brief 1/2 pour l'esempio in €, revérifier dans `cards`.
- **Localisation — ADAPTER, jamais traduire** : page **IT uniquement**. Ne PAS réutiliser chiffres FR/DE/UK/ES. À revérifier au publish : aliquota imposta sostitutiva in vigore, soglia di esenzione, obblighi RW/RT. Disclaimer non-conseil fiscal + auteur cité.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/en/crypto-card-tax-uk` (comble le cluster fiscal promis à la page UK cards du RUN 07-23, zéro couverture EN, territoire Koinly, alimente 2 money pages EN/UK).**

---

### RUN 2026-07-31 (A8 /gap)

**Note anti-doublon queue** : les gaps les plus évidents (UK cards `/en/crypto-cards-uk`, UK tax, DE/AT cashback tax, ES/IT tax, Netflix/Spotify reformat) sont DÉJÀ briefés (RUN 07-23 / 07-24) — non re-proposés. Ce run cible 3 gaps NON encore briefés, révélés par les passes format + concurrent.

#### Table (triée par intention revenu)
| Sujet | Query cible | Marché | Format | Effort | Intention |
|---|---|---|---|---|---|
| Cartes crypto compatibles Apple Pay / Google Pay | "which crypto cards work with Apple Pay?" | en + fr + ADAPTER 5 | thématique (tableau filtré) | M | commercial → **BRIEF 1** |
| Carte crypto stablecoin (USDT/USDC) : dépense + cashback | "best crypto card for USDC/USDT in Europe" | en/es/it (+ fr/de reformat) | thématique (tableau) | M | commercial → **BRIEF 2** |
| Fiscalité cashback carte crypto en Belgique | "le cashback crypto est-il imposable en Belgique ?" | be | guide (page dédiée) | M | informational → **BRIEF 3** |
| Carte crypto prépayée (vs rechargeable) | "prepaid crypto card Europe" | en | thématique | S | commercial — candidat, recouvre partiellement `virtual-crypto-card` → non briefé |
| Plafonds/limites mensuelles carte crypto | "crypto card monthly spending limits" | en/fr | tableau comparatif | S | informational — demande faible → non briefé |
| UK cards + UK/DE/AT/ES/IT tax + Netflix/Spotify | (voir RUN 07-23 / 07-24) | multi | — | — | DÉJÀ EN FILE |

#### BRIEF 1 — Cartes crypto compatibles Apple Pay & Google Pay — NOUVELLE PAGE THÉMATIQUE (reformat + gap FR)
- **Query cible / buyer query mappée** : "Which crypto cards work with Apple Pay / Google Pay?" (en, commercial) — hors buyer-queries.csv mais demande pré-achat majeure ; signal interne : 8 posts blog existants sur le sujet (de/es/it/en, 2025 + 2026) → demande prouvée, mais AUCUNE page thématique et **FR totalement absent** du blog. Slug proposé : `/en/crypto-card-apple-pay`, `/fr/carte-crypto-apple-pay`, `/de/krypto-karte-apple-pay`, `/es/tarjeta-crypto-apple-pay`, `/it/carta-crypto-apple-pay` (+ be/at).
- **Anti-doublon** : aucun slug thématique ne cible Apple/Google Pay (uniquement des posts blog datés « 2025 » au mauvais format). Gap de format réel : la SERP « crypto card apple pay » veut un tableau « quelle carte marche », pas un article.
- **Intention** : commercial (comparaison avant souscription) → clics affiliés directs. Fort fit money page.
- **2× meilleur que le gagnant actuel** : nos concurrents et nos vieux posts donnent une prose « oui la plupart supportent Apple Pay ». Nous : **tableau filtré depuis Supabase** (colonne booléenne Apple Pay / Google Pay par carte) × **disponibilité par marché**, + note « tokenisation / provisioning » par émetteur, + statut au 2026-07-31. Une page vivante qui répond en 5 secondes.
- **Outline (H2 = questions)** :
  - Quelles cartes crypto sont compatibles Apple Pay en 2026 ? (tableau)
  - Quelles cartes crypto marchent avec Google Pay / Samsung Pay ?
  - Comment ajouter une carte crypto à Apple Pay / Google Pay ?
  - Y a-t-il des frais ou plafonds spécifiques en paiement mobile ?
  - Apple Pay est-il disponible avec une carte crypto virtuelle ?
- **Réponse clé (~100 mots)** : La plupart des grandes cartes crypto européennes (Crypto.com, Bybit, Nexo, Revolut, Wirex, Bitpanda) se rechargent dans Apple Pay et Google Pay via tokenisation, exactement comme une carte bancaire : tu ajoutes la carte au wallet, tu payes en NFC sans exposer le numéro. La compatibilité dépend de l'émetteur ET du marché — une carte disponible en France ne l'est pas forcément au Royaume-Uni. Les cartes purement virtuelles fonctionnent souvent dès l'émission ; les cartes physiques après activation. Vérifie les plafonds sans contact et les frais de conversion, identiques au paiement physique. Le tableau ci-dessus liste chaque carte, son statut Apple/Google Pay et sa disponibilité par pays (données 2026-07-31).
- **FAQ (3–5)** : Toutes les cartes crypto marchent-elles avec Apple Pay ? · Apple Pay ajoute-t-il des frais ? · Puis-je utiliser Apple Pay avec une carte crypto virtuelle avant réception de la physique ? · Google Pay et Samsung Pay sont-ils supportés pareillement ? · Le cashback s'applique-t-il aussi aux paiements Apple Pay ?
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money) / `/fr/meilleure-carte-crypto` (money), `/fr/carte-crypto-virtuelle`, `/fr/carte-crypto-cashback` (money), reviews des cartes citées (`/fr/avis/crypto-com-card`, `/fr/avis/nexo-card`).
- **Données Supabase (datées 2026-07-31)** : insérer depuis `cards` les champs de support Apple Pay / Google Pay (si présents ; sinon créer/vérifier la colonne) + disponibilité par marché. REVÉRIFIER carte par carte avant publication (la compat wallet change souvent). Ne PAS publier de tableau non vérifié.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : le fait « Apple Pay via tokenisation » est universel MAIS la **liste des cartes compatibles change par marché** : fr/be, de/at, es, it, en=UK ont des sous-ensembles de cartes disponibles différents. Filtrer le tableau sur le marché de chaque variante ; ne pas recopier la liste EN en FR. hreflang self par locale. Vérifier notamment que les cartes citées sont réellement émises dans le pays.

#### BRIEF 2 — Carte crypto stablecoin (USDT/USDC) : dépenser & cashback stable — NOUVELLE PAGE THÉMATIQUE
- **Query cible / buyer query mappée** : "Best crypto card for USDC/USDT in Europe" + "carte crypto qui paye le cashback en stablecoin" (en/fr, commercial). Signal concurrent : cryptocardindex.com publie un guide dédié « spend USDT/USDC daily ». Signal interne : posts blog `fr/carte-crypto-cashback-usdt` + `de/krypto-karte-cashback-usdt` déjà écrits → demande, mais pas de page thématique et EN/ES/IT absents. Slug proposé : `/en/stablecoin-crypto-card`, `/fr/carte-crypto-stablecoin`, `/es/tarjeta-crypto-stablecoin`, `/it/carta-crypto-stablecoin` (+ de reformat).
- **Anti-doublon** : aucun slug thématique stablecoin ; les 2 posts blog FR/DE sont au mauvais format (article vs tableau/outil) et incomplets en langues. Gap réel.
- **Intention** : commercial. Angle différenciant : le cashback en stablecoin évite la volatilité et **simplifie la fiscalité** (pas de second événement de plus-value) → pont naturel vers le cluster fiscal déjà briefé.
- **2× meilleur** : les concurrents parlent stablecoins en général ; nous répondons « quelle CARTE » — tableau filtré des cartes qui (a) permettent de dépenser USDC/USDT et (b) versent le cashback en stablecoin/EUR plutôt qu'en token volatil, par marché, avec taux réels.
- **Outline (H2 = questions)** :
  - Peut-on payer en USDT / USDC avec une carte crypto ?
  - Quelles cartes versent le cashback en stablecoin (et pas en token volatil) ?
  - Stablecoin vs token natif : quel impact fiscal sur le cashback ?
  - Frais de conversion stablecoin → EUR au paiement
  - Meilleures cartes stablecoin par marché (tableau)
- **Réponse clé (~100 mots)** : Oui — de nombreuses cartes crypto européennes laissent régler en USDC ou USDT : le stablecoin est converti en euros au moment du paiement. L'intérêt d'un cashback versé en stablecoin (plutôt qu'en token natif volatil) est double : sa valeur ne fond pas entre le gain et la dépense, et il simplifie ta fiscalité, car un cashback stable évite en pratique un second calcul de plus-value à la revente. Attention aux frais de conversion et au spread appliqués à la sortie EUR, et à la disponibilité de la carte dans ton pays. Le tableau compare les cartes qui dépensent des stablecoins et celles qui paient le cashback en stablecoin (données 2026-07-31).
- **FAQ (3–5)** : Quelle est la différence entre payer en USDC et en BTC avec une carte ? · Le cashback en stablecoin est-il imposable ? (renvoi cluster fiscal) · Y a-t-il des frais pour dépenser des stablecoins ? · Quelles cartes acceptent USDT sur quels réseaux ? · Le stablecoin est-il converti en euros instantanément ?
- **Liens internes (≥1 money page)** : → `/fr/carte-crypto-cashback` (money) / `/en/crypto-card-cashback` (money), `/fr/meilleure-carte-crypto` (money), `/fr/blog/fiscalite-cashback-crypto-france` + futurs briefs fiscaux (DE/UK/ES/IT), reviews cartes citées.
- **Données Supabase (datées 2026-07-31)** : insérer depuis `cards` — support de dépense USDC/USDT, devise du cashback (token natif vs stablecoin vs EUR), taux de cashback, frais de conversion, disponibilité par marché. Revérifier avant publish.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : le mécanisme est universel mais (1) la disponibilité des cartes diffère par marché, (2) le paragraphe fiscal doit pointer vers la fiscalité DU pays (be/at/es/it/UK ≠ FR — voir cluster fiscal briefé). Ne pas recopier l'exemple chiffré FR en EUR pour UK (GBP). hreflang self par locale.

#### BRIEF 3 — Fiscalité du cashback des cartes crypto en Belgique — NOUVELLE PAGE
- **Query cible / buyer query mappée** : "Le cashback crypto est-il imposable en Belgique ?" / "Dois-je déclarer ma carte crypto en Belgique ?" (be, informational). Complète le cluster fiscal : FR, UK, DE/AT, ES, IT sont briefés — **la Belgique est le seul marché fiscal jamais couvert**, alors qu'elle a une money page (`/be/carte-crypto-belgique`). Slug proposé : `/be/fiscalite-carte-crypto-belgique`.
- **Anti-doublon** : aucune page fiscale belge ; la page fiscale FR (`/fr/blog/fiscalite-cashback-crypto-france`) porte sur la France et NE couvre PAS la Belgique (régime distinct). Gap total.
- **Intention** : informational, territoire Koinly → E-E-A-T + backlinks, alimente la money page BE.
- **2× meilleur** : les concurrents traitent « la crypto en Belgique » de façon générale ; nous lions à la CARTE et au régime belge spécifique — la distinction bon père de famille (gestion normale du patrimoine privé) vs revenus divers (spéculatif, ~33 %) vs activité professionnelle, appliquée au fait de payer en crypto et de recevoir du cashback.
- **Outline (H2 = questions)** :
  - Payer avec une carte crypto est-il imposable en Belgique ?
  - Le cashback reçu en crypto est-il un revenu taxable en Belgique ?
  - « Bon père de famille » vs revenus divers : dans quelle case tombe l'usage d'une carte ?
  - Faut-il déclarer ses comptes/plateformes crypto étrangers ?
  - Comment réduire le risque de requalification en « spéculatif » ?
- **Réponse clé (~100 mots)** : En Belgique, il n'existe pas d'impôt sur les plus-values pour un particulier qui gère son patrimoine « en bon père de famille » : dans ce cas, payer avec une carte crypto n'est en principe pas taxé. Mais un usage jugé spéculatif ou fréquent peut être requalifié en « revenus divers », taxés autour de 33 %, et une activité régulière en revenus professionnels (barème progressif). Le cashback reçu en crypto peut être vu comme un avantage à valoriser à la réception ; sa revente ultérieure suit le même test de qualification. Les comptes crypto étrangers peuvent devoir être signalés. Informations générales, pas un conseil fiscal — vérifie ta situation avec un conseiller. (Cadre 2026-07-31.)
- **FAQ (3–5)** : La Belgique taxe-t-elle les plus-values crypto d'un particulier ? · Le cashback en crypto est-il un revenu divers ? · Qu'est-ce que la gestion « en bon père de famille » ? · Dois-je déclarer Binance/Crypto.com au fisc belge ? · Payer souvent avec ma carte crypto me rend-il « spéculateur » ?
- **Liens internes (≥1 money page)** : → `/be/carte-crypto-belgique` (money), `/be/meilleure-carte-crypto` (money), `/be/carte-crypto-cashback` (money), `/be/avis/...` selon dispo BE.
- **Données Supabase (datées 2026-07-31)** : cartes réellement disponibles sur le marché `be` (filtre disponibilité) + devise du cashback pour l'exemple. Revérifier.
- **Localisation — ADAPTER, jamais traduire** : page **be uniquement** (droit fiscal belge). NE PAS réutiliser les chiffres/règles FR (be ≠ fr : la France a une flat tax 30 %, la Belgique non). Contenu en français belge, marché be. À revérifier au publish : seuils/qualification « revenus divers », taux applicable, obligations de déclaration de comptes étrangers en vigueur. Disclaimer non-conseil fiscal + auteur cité (E-E-A-T).

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/…/crypto-card-apple-pay` (thématique Apple Pay / Google Pay). Intention commerciale la plus forte, demande prouvée par 8 posts blog au mauvais format, gap FR total, et 2× meilleur immédiat via tableau Supabase filtré par marché.)**

---

### RUN 2026-08-07 (A8 /gap)

**Constat Pass 1 (couverture buyer-queries)** : les 25 buyer queries restent quasi toutes couvertes (thématiques × 7 marchés, reviews × 25 cartes, compare A-vs-B, brands, alternatives dans `sitemap-pages`, IBAN, sans-KYC, voyage, débutant). L'espace **commercial générique** est saturé. **Anti-doublon queue** : tous les gaps « évidents » sont DÉJÀ briefés — UK cards (07-23), fiscalité UK/DE/AT/ES/IT/BE (07-23 & 07-24), Netflix/Spotify reformat (07-23), Apple Pay & stablecoin USDC/USDT (07-31). Non re-proposés. Ce run cible **3 gaps par DEVISE/MÉCANIQUE de cashback et par structure de produit** — sous-niches commerciales détenues par aucune page dédiée, révélées par Pass 2 (Koinly = ligne de crédit ≠ disposition fiscale) et Pass 3 (page cashback générique là où la SERP segmente par token reçu).

**Constat Pass 2 (concurrents)** : Koinly possède une page dédiée « Crypto Debit Card Taxes » qui insiste sur deux points que nos pages n'exploitent pas en page-produit : (1) **dépenser = disposition = plus-value**, mais (2) les **cartes à ligne de crédit adossée à un collatéral (Nexo)** n'entraînent PAS de disposition → pas d'événement fiscal. Angle sélection-de-carte inédit chez nous → BRIEF 3. cryptocardindex.com = disponibilité régionale hebdo (déjà couvert par nos pages pays). Aucun des deux n'a de page dédiée **self-custody / on-chain** ni **cashback-en-BTC** → BRIEF 1 & 2.

**Constat Pass 3 (mauvais format)** : `carte-crypto-cashback` (money page générique) répond « quelles cartes ont du cashback » mais **ne segmente pas par token reçu** (BTC vs altcoin vs stablecoin vs points). La SERP sur « carte cashback en Bitcoin » veut un tableau filtré BTC-only → nouvelle page thématique, pas un reformat de la money page (qu'on garde générique).

#### Table (triée par intention revenu — max 12 lignes)

| Sujet | Query cible | Marché | Format | Effort | Intention |
|---|---|---|---|---|---|
| Carte crypto self-custody / non-custodial (on-chain) | "best self-custody / non-custodial crypto card" | en + fr + ADAPTER 5 | thématique (tableau filtré) | M | commercial → **BRIEF 1** |
| Carte crypto avec cashback en Bitcoin (BTC) | "best crypto card with Bitcoin cashback" | en/fr/de + ADAPTER 5 | thématique (tableau filtré BTC) | M | commercial → **BRIEF 2** |
| Carte crypto sans événement fiscal à la dépense (ligne de crédit) | "crypto card no capital gains when spending" | en/fr/de | thématique-décision + FAQ fiscale | M | commercial (pont cluster fiscal) → **BRIEF 3** |
| Alternatives à la carte Binance | "best alternatives to the Binance card" | en+5 | déjà en `sitemap-pages` (AlternativesPage) | — | commercial — COUVERT, non briefé |
| Carte crypto pour entreprise/société | "crypto card for business Europe" | en/fr | — | L | commercial — **ingagnable** : aucun produit business en base, pas de route affiliée |
| Cartes crypto fermées / retirées d'un marché en 2026 | "which crypto cards were discontinued" | en | blog | S | info — demande faible, non briefé |
| Plafonds/limites mensuelles carte crypto | "crypto card monthly spending limits" | en/fr | tableau | S | info — demande faible, non briefé |

#### BRIEF 1 — Carte crypto self-custody / non-custodial (on-chain) — NOUVELLE PAGE THÉMATIQUE
- **Query cible / buyer query mappée** : "best self-custody crypto card" / "non-custodial crypto card Europe" / "carte crypto non-custodial (on-chain)" (en+fr, commercial). Proche des buyer queries "best crypto card in Europe" et "without KYC" mais angle distinct (garde des clés, pas de dépôt chez l'émetteur). Slug proposé : `/en/self-custody-crypto-card` (+ `/fr/carte-crypto-non-custodial`).
- **Anti-doublon** : aucune page thématique ne cible la self-custody. `crypto-card-no-kyc` traite le KYC (≠ custody), `virtual-crypto-card` le format virtuel. Reviews `gnosis-pay-card` et `metamask-card` existent mais aucune page catégorie qui les agrège → gap réel. Non briefé dans les runs précédents.
- **2× meilleur que le gagnant actuel** : catégorie émergente sous-couverte par Koinly/cryptocardindex (qui listent surtout des cartes custodiales d'exchange). Nous livrons un **tableau filtré self-custody** (réseau on-chain, token de règlement, chaîne, staking, marchés) tiré de Supabase + explication claire « qui détient vos fonds » (émetteur vs wallet), risque de contrepartie, et lien vers la fiscalité (dépense on-chain = disposition, cf. cluster fiscal).
- **Outline (H2 = questions réelles)** :
  - What is a self-custody (non-custodial) crypto card?
  - Which self-custody crypto cards are available in Europe in 2026?
  - Self-custody vs custodial (exchange) cards: who holds your funds?
  - Do non-custodial cards still need KYC?
  - What are the trade-offs (fees, cashback, chargebacks, tax)?
- **Réponse clé (~100 mots)** : A self-custody crypto card lets you spend directly from a wallet you control, rather than from a balance held by an exchange. In 2026 the main non-custodial options in Europe are Gnosis Pay (spends USDC on-chain via a Safe smart account, Visa, up to 5% cashback in GNO) and the MetaMask Card (spends from your MetaMask wallet). You keep the keys, so there's no counterparty/insolvency risk, but you handle security yourself and most still require KYC at the card layer. Note tax: spending on-chain is still a disposal and may trigger capital gains — see our per-country tax guides. (Data: Supabase `cards`, updated 2026-08-07.)
- **FAQ (3–5)** : Is a self-custody card really non-custodial end-to-end? · Does Gnosis Pay/MetaMask Card require KYC? · Which chains/tokens can I spend? · Can I get cashback on a non-custodial card? · What happens if I lose my keys?
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money) / `/fr/meilleure-carte-crypto` (money), `/en/crypto-card-cashback` (money), reviews `gnosis-pay-card` & `metamask-card`, `crypto-card-no-kyc` (cluster), cluster fiscal (dépense = disposition).
- **Données Supabase à insérer (datées 2026-08-07)** : filtre custody=self/non-custodial (ou liste manuelle Gnosis Pay, MetaMask + tout ajout) → colonnes : carte | custodial O/N | chaîne/réseau | token de règlement | cashback max + token | staking | marchés. Vérifier chaque ligne contre `cards` avant publication (le champ custody peut devoir être ajouté/validé).
- **Localisation — ADAPTER, jamais traduire (5 langues)** : mécanisme universel MAIS (1) disponibilité par marché (Gnosis Pay/MetaMask acceptent-ils be/at/es/it/UK ? vérifier `cards`), (2) le paragraphe fiscal pointe vers la fiscalité DU pays (be/de/at/es/it/UK ≠ fr — cluster briefé), (3) UK en GBP + statut FCA, pas d'exemple € recopié. hreflang self par locale.

#### BRIEF 2 — Carte crypto avec cashback en Bitcoin (BTC) — NOUVELLE PAGE THÉMATIQUE
- **Query cible / buyer query mappée** : "best crypto card with Bitcoin cashback" / "carte crypto cashback en Bitcoin" / "Krypto-Karte mit Bitcoin-Cashback" (en+fr+de, commercial). Segmente la buyer query "best cashback card" par **token reçu = BTC**. Slug proposé : `/en/crypto-card-bitcoin-cashback` (+ `/fr/carte-crypto-cashback-bitcoin`).
- **Anti-doublon** : complémentaire, NON dupliqué. `carte-crypto-cashback` = cashback générique (tous tokens), RUN 07-31 BRIEF 2 = cashback **stablecoin** (USDT/USDC). Aucune page ne cible le cashback **en BTC** — sous-niche à part (les utilisateurs veulent accumuler du Bitcoin, pas des altcoins/points). Gap réel.
- **2× meilleur que le gagnant actuel** : les comparatifs concurrents mélangent tous les tokens ; nous livrons un **tableau BTC-only** (taux réel, staking requis O/N, marchés) + l'angle « accumuler du BTC sans acheter » et la note de volatilité vs cashback stable (lien BRIEF stablecoin).
- **Outline (H2 = questions réelles)** :
  - Which crypto cards pay cashback in Bitcoin (not altcoins or points)?
  - How much BTC cashback can you realistically earn in 2026?
  - Do BTC-cashback cards require staking?
  - BTC cashback vs stablecoin vs token cashback: which is best for you?
  - Is Bitcoin cashback taxable?
- **Réponse clé (~100 mots)** : A handful of cards pay cashback directly in Bitcoin rather than an exchange token or points. In 2026 the main options in Europe are the Ledger/Baanx card (up to 2% in BTC), the Nexo Card (up to 2% in BTC or NEXO, no staking, credit-line model) and Brighty (around 1% in BTC). BTC cashback appeals to users who want to stack sats passively, but the reward's value fluctuates with the Bitcoin price — unlike stablecoin cashback. None of these require locking tokens the way tiered CRO cards do. Remember that receiving and later spending BTC can be a taxable event. (Data: Supabase `cards`, updated 2026-08-07.)
- **FAQ (3–5)** : Which card gives the most BTC cashback? · Is BTC cashback better than stablecoin cashback? · Do I need to stake to earn BTC rewards? · Is Bitcoin cashback taxed as income or capital gains? · Can I auto-convert altcoin cashback to BTC instead?
- **Liens internes (≥1 money page)** : → `/en/crypto-card-cashback` (money) / `/fr/carte-crypto-cashback` (money), `/en/best-crypto-card` (money), reviews `nexo-card`, `ledger-card`, `brighty-card`, `crypto-card-no-staking` (cluster), stablecoin cashback (RUN 07-31) + cluster fiscal.
- **Données Supabase à insérer (datées 2026-08-07)** : filtre cashback_token=BTC → Ledger/Baanx (≤2% BTC), Nexo (≤2% BTC/NEXO, sans staking), Brighty (~1% BTC) + tout ajout. Colonnes : carte | cashback max BTC | staking O/N | frais annuels | marchés. Revérifier taux et token dans `cards` (les taux BTC changent souvent).
- **Localisation — ADAPTER, jamais traduire (5 langues)** : taux universels MAIS (1) disponibilité par marché (Ledger/Brighty en be/at/es/it/UK ? vérifier), (2) exemple chiffré en devise locale (UK = GBP, pas €), (3) paragraphe fiscal → fiscalité du pays (cluster briefé : BTC reçu = revenu/plus-value selon marché). hreflang self par locale.

#### BRIEF 3 — Carte crypto sans événement fiscal à la dépense (cartes à ligne de crédit) — NOUVELLE PAGE THÉMATIQUE-DÉCISION
- **Query cible / buyer query mappée** : "crypto card no capital gains when spending" / "crypto card that doesn't trigger tax" / "carte crypto sans impôt à la dépense" (en+fr+de, commercial avec forte composante info). Slug proposé : `/en/crypto-card-no-taxable-event` (+ `/fr/carte-crypto-sans-impot-depense`).
- **Anti-doublon** : NON couvert. Le cluster fiscal briefé (FR/UK/DE/AT/ES/IT/BE) explique les RÈGLES ; aucune page ne fait la **sélection de cartes** par efficacité fiscale. Distinct des tax guides (page-produit commerciale, pas guide de déclaration). Confirmé par Pass 2 : Koinly note explicitement que les cartes à ligne de crédit adossée (Nexo) évitent la disposition — angle qu'on ne monétise pas encore.
- **2× meilleur que le gagnant actuel** : Koinly explique la mécanique mais ne classe pas les cartes ; nous livrons le **tableau des cartes à ligne de crédit / collatéral** (dépense = emprunt, pas vente → pas de plus-value au moment de payer) vs cartes debit (chaque dépense = disposition), avec l'avertissement clé : la mécanique dépend du droit de CHAQUE pays et n'est pas un conseil fiscal.
- **Outline (H2 = questions réelles)** :
  - Why does spending with a normal crypto (debit) card trigger tax?
  - Which crypto cards let you spend without selling your crypto?
  - How do credit-line / collateral-backed cards (Nexo) work?
  - Does this really avoid capital gains tax in my country?
  - Trade-offs: interest, liquidation risk, LTV.
- **Réponse clé (~100 mots)** : With a standard crypto debit card, every purchase sells crypto — a disposal that can create a capital gain to report. Credit-line cards work differently: you borrow against your crypto as collateral and spend the loan, so you don't sell, and in many jurisdictions no disposal occurs at the moment you pay. The Nexo Card is the main example in Europe (spend a credit line backed by your holdings, up to 2% cashback, no staking). This can defer tax, but you owe interest, face liquidation risk if prices drop, and rules differ by country — this is not tax advice. (Data: Supabase `cards`, updated 2026-08-07.)
- **FAQ (3–5)** : Is it legal/legit to avoid a disposal this way? · Which cards use a credit-line model? · Do I pay interest on a crypto credit-line card? · What's the liquidation risk? · Does this work in France/Germany/UK? (link per-country tax guides)
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money) / `/fr/meilleure-carte-crypto` (money), review `nexo-card` (money-proche), cluster fiscal par pays (UK/DE/AT/ES/IT/BE/FR briefés), `crypto-card-no-staking`.
- **Données Supabase à insérer (datées 2026-08-07)** : filtre modèle=ligne de crédit/collatéral → Nexo (ligne de crédit, ≤2% BTC/NEXO, sans staking, marchés FR/DE/ES/IT/UK/BE/AT) + tout produit crédit ajouté (ex. Crypto.com credit selon marché — vérifier). Colonnes : carte | modèle (crédit/debit) | collatéral requis | intérêt | cashback | marchés. Revérifier dans `cards`.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : la mécanique produit est universelle mais **la conséquence fiscale ne l'est PAS** — chaque version doit dire ce que « pas de disposition » signifie DANS CE PAYS (fr/be/de/at/es/it/UK divergent ; ex. règle 1 an DE vs 27,5 % KESt AT vs flat tax 30 % FR) et pointer vers le guide fiscal du marché. Disclaimer non-conseil fiscal + auteur cité (E-E-A-T) obligatoire sur chaque version. UK en GBP + HMRC. hreflang self par locale.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/en/self-custody-crypto-card` (+ `/fr/carte-crypto-non-custodial`). Intention commerciale la plus forte sur une catégorie ÉMERGENTE que ni Koinly ni cryptocardindex ne couvrent en page dédiée, fit money page clair (Gnosis Pay + MetaMask reviews), et 2× meilleur immédiat via tableau Supabase filtré self-custody + explication custody/risque de contrepartie.**

---

### RUN 2026-08-14 (A8 /gap)

**Constat Pass 1 (couverture buyer-queries)** : les 25 buyer queries restent quasi toutes couvertes (thématiques × 7 marchés confirmées via `sitemap-thematic` : 2026, meilleure, cashback, sans-frais, sans-staking, pays, virtuelle, physique, débutant, sans-kyc, voyage, récompenses, belgique, autriche, iban ; reviews × cartes ; compare ; brands ; alternatives × 16 marques dans `sitemap-pages` ; fees + 2 calculateurs). L'espace **commercial générique** est saturé. **Anti-doublon queue** : tous les gaps déjà briefés (UK cards 07-23 ; fiscalité UK/DE/AT/ES/IT/BE 07-23 & 07-24 ; Netflix/Spotify 07-23 ; Apple Pay & stablecoin USDC/USDT 07-31 ; self-custody, BTC-cashback & ligne-de-crédit 08-07) **NE sont PAS re-proposés**.

**Constat Pass 3 (mauvais format = le vrai gisement ce run)** : trois clusters à forte demande sont couverts UNIQUEMENT par des **posts de blog** (souvent datés « 2025 », narratifs) alors que la SERP veut un **tableau / page thématique décision**, et qu'AUCUN slug thématique (`sitemap-thematic`) ne les cible :
- **Retrait DAB/ATM** : ≥6 posts (`en …atm-withdrawals-by-country-guide-2025`, `de …geldautomat-abheben-laender-guide-2025`, `it …prelievi-atm`, `fr/blog/carte-crypto-retrait-atm`, `…retrait-especes-2026`, `…retraits-atm-monde`, `en …atm-withdrawal-2026`) → 0 page thématique.
- **Visa vs Mastercard** : 5 posts (fr/en/de/es/it `…visa-vs-mastercard…`) → 0 page thématique décision.
- **Frais à l'étranger / taux de change** : posts `fr …taux-de-change-2026`, `en …exchange-rate-2026`, `fr …carte-crypto-etranger-frais`, `…payer-crypto-etranger`, `en pay-with-crypto-abroad-2026` → 0 page thématique frais-FX (la page `voyage` cible « quelle carte pour voyager », pas « quelle carte a le plus bas spread FX / pas de frais étranger »).

**Constat Pass 2 (concurrents)** : sur « crypto card ATM withdrawal », les pages qui rankent sont des **comparatifs carte-par-carte dédiés** (Bleap « Best Crypto Cards for ATM Withdrawals Worldwide », Bybit Wiki « ATM Withdrawal Fees Guide », Finder, CoinGecko) — format tableau, pas article. Koinly n'a qu'un « best crypto debit card » générique + sa page taxes ; ni Koinly ni cryptocardindex n'ont de page décision **Visa vs Mastercard** ni **frais FX étranger** dédiée. Confirme : la demande est servie par des tableaux, notre contenu est au mauvais format → 2× meilleur atteignable via nos données Supabase.

#### Table (triée par intention revenu — max 12 lignes)

| Sujet | Query cible | Marché | Format | Effort | Intention |
|---|---|---|---|---|---|
| Retrait DAB/ATM : frais, plafonds, allocation gratuite | "which crypto card has the lowest / free ATM withdrawals" | en + fr + de + ADAPTER 5 | thématique (tableau filtré ATM) | M | commercial → **BRIEF 1** |
| Frais à l'étranger / pas de frais FX en voyage | "crypto card with no foreign transaction fees" | en + fr + ADAPTER 5 | thématique (tableau FX) | M | commercial → **BRIEF 2** |
| Visa ou Mastercard : quelle carte crypto choisir | "crypto card Visa or Mastercard which is better" | en + fr + ADAPTER 5 | thématique-décision (tableau réseau) | M | commercial/décision → **BRIEF 3** |
| Limites de dépense/retrait mensuelles | "crypto card monthly spending limits" | en/fr | tableau | S | info — recouvre partiellement BRIEF 1 (colonne plafonds) → non briefé seul |
| Sécurité / arnaques cartes crypto | "are crypto cards safe / scams" | en/fr/de | pilier E-E-A-T | M | info — candidat futur, pas commercial → non briefé ce run |
| Carte crypto entreprise/société | "crypto card for business Europe" | en/fr | — | L | **ingagnable** — aucun produit business en base (cf. 08-07) |
| UK cards / fiscalité 7 marchés / Apple Pay / stablecoin / self-custody / BTC / ligne de crédit | (voir runs 07-23 → 08-07) | multi | — | — | DÉJÀ EN FILE |

#### BRIEF 1 — Retrait aux distributeurs (ATM/DAB) avec une carte crypto : frais, plafonds, allocation gratuite — NOUVELLE PAGE THÉMATIQUE (reformat blog → tableau)
- **Query cible / buyer query mappée** : "Which crypto card has free / the lowest ATM withdrawals?" / "crypto card cash withdrawal fees" / "carte crypto retrait DAB gratuit" / "Krypto-Karte Geldautomat Gebühren" (en+fr+de, commercial). Hors buyer-queries.csv mais demande pré-souscription majeure ; signal interne fort : ≥6 posts blog sur le sujet (dont plusieurs datés 2025). Slug proposé : `/en/crypto-card-atm-withdrawals` (+ `/fr/carte-crypto-retrait-dab`, `/de/krypto-karte-geldautomat`, `/es/tarjeta-crypto-cajero`, `/it/carta-crypto-prelievo-atm`, + be/at).
- **Anti-doublon** : AUCUN slug thématique ne cible le retrait ATM (vérifié `sitemap-thematic` : rien). Les 6+ posts blog sont au mauvais format (récit par pays, datés 2025) et dispersés. `/xx/crypto-card-fees` = frais génériques (annuel/conversion), ne segmente pas le retrait ATM (allocation gratuite/mois, frais au-delà, plafond jour). Gap de format réel.
- **Intention** : commercial (le coût du cash est un critère de choix décisif pour les gros retireurs) → clic affilié direct. Fort fit money page.
- **2× meilleur que le gagnant actuel** : Bleap/Bybit/Finder listent des cartes « monde » génériques ; nous livrons un **tableau filtré ATM tiré de Supabase** : carte | allocation retrait gratuite/mois | frais au-delà (% ou flat) | plafond jour/mois | surcharge crypto→fiat (token vs stablecoin) | disponibilité marché — segmenté par marché, daté. Personne ne relie l'allocation gratuite RÉELLE (qui dépend souvent du palier/loyalty) à la carte précise et au pays.
- **Outline (H2 = questions réelles)** :
  - Quelle carte crypto permet de retirer du cash gratuitement (allocation mensuelle) ?
  - Combien coûte un retrait au distributeur au-delà de l'allocation ?
  - Quels sont les plafonds de retrait par jour et par mois ?
  - Retirer en crypto volatile vs stablecoin : quel surcoût de conversion ?
  - Frais de retrait à l'étranger : que s'ajoute-t-il ? (renvoi BRIEF 2)
- **Réponse clé (~100 mots)** : La plupart des cartes crypto offrent une allocation de retrait DAB gratuite chaque mois, puis facturent au-delà. En 2026, les repères en Europe : Crypto.com (≈ 200 €/mois gratuits selon le palier, puis ~2 %), Nexo (allocation gratuite croissante selon le niveau de fidélité, puis ~2 %), Binance et Coinbase (petite allocation gratuite puis pourcentage), Bleap (Mastercard, sans frais fixes). Trois coûts s'empilent : les frais de l'émetteur au-delà de l'allocation, la surcharge de l'opérateur du distributeur, et le spread de conversion crypto→fiat (moindre en stablecoin). Vérifie l'allocation gratuite, le pourcentage au-delà et le plafond journalier avant de choisir. Notre tableau détaille chaque carte par marché (données Supabase, 2026-08-14).
- **FAQ (3–5)** : Quelle carte crypto a les retraits DAB les moins chers ? · Y a-t-il une allocation de retrait gratuite ? · Quel est le plafond de retrait journalier ? · Le retrait coûte-t-il plus cher en payant avec un token volatil ? · Les frais de retrait sont-ils plus élevés à l'étranger ? (lien BRIEF 2)
- **Liens internes (≥1 money page)** : → `/fr/carte-crypto-cashback` (money) / `/en/crypto-card-cashback` (money), `/fr/meilleure-carte-crypto` (money), `/fr/frais-cartes-crypto` (parent frais), `/fr/calculateur-frais-carte-crypto` (outil), reviews cartes citées.
- **Données Supabase à insérer (datées 2026-08-14, À REVÉRIFIER dans `cards` avant publi — les allocations ATM changent souvent)** : colonnes carte | allocation gratuite/mois | frais au-delà | plafond jour/mois | spread crypto→fiat | marché. Repères connus à confirmer : Crypto.com ≈200 €/mois gratuit puis ~2 % (varie par palier CRO) ; Nexo allocation par niveau de loyalty puis ~2 % ; Binance/Coinbase petite allocation puis % ; Bleap sans frais fixes. NE PAS publier de chiffre non vérifié en base.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : le mécanisme est universel MAIS (1) l'allocation gratuite est souvent affichée en devise locale → **UK en GBP** (pas €), (2) la **liste des cartes disponibles diffère par marché** (fr/be, de/at, es, it, en=UK) → filtrer le tableau sur le marché de chaque variante, ne pas recopier la liste EN en FR, (3) vérifier que chaque carte citée est réellement émise dans le pays. hreflang self par locale.

#### BRIEF 2 — Carte crypto sans frais à l'étranger / bas spread de change (FX) — NOUVELLE PAGE THÉMATIQUE (reformat blog → tableau)
- **Query cible / buyer query mappée** : "crypto card with no foreign transaction fees" / "best crypto card for spending abroad (low FX)" / "carte crypto sans frais à l'étranger" / "carte crypto taux de change" (en+fr, commercial). Signal interne : posts `fr …taux-de-change-2026`, `en …exchange-rate-2026`, `fr …carte-crypto-etranger-frais`, `…payer-crypto-etranger`, `en pay-with-crypto-abroad-2026` → demande prouvée, format article. Slug proposé : `/en/crypto-card-foreign-fees` (+ `/fr/carte-crypto-frais-etranger`, `/de/krypto-karte-auslandsgebuehren`, `/es/tarjeta-crypto-comisiones-extranjero`, `/it/carta-crypto-commissioni-estero`, + be/at).
- **Anti-doublon** : AUCUN slug thématique frais-étranger/FX (vérifié `sitemap-thematic`). Distinct de `carte-crypto-voyage` (money : « quelle carte POUR voyager », angle perks/assurance/lounge) et de `frais-cartes-crypto` (générique). Ici l'angle est étroit et transactionnel : **quelle carte a le plus bas spread FX / pas de frais de transaction étrangère / pas de surcharge week-end**. Les 5 posts blog au mauvais format le confirment comme requête traitée séparément. Gap de format réel — noter la frontière avec `voyage` dans le brief pour éviter la cannibalisation (voyage = perks ; cette page = coût FX).
- **Intention** : commercial (voyageurs/expats/achats en devise étrangère → clic affilié). Fit money page fort.
- **2× meilleur que le gagnant actuel** : les guides concurrents disent « la plupart n'ont pas de frais FX » sans chiffrer ; nous livrons un **tableau FX depuis Supabase** : carte | frais de transaction étrangère (%) | spread de change appliqué | surcharge week-end sur conversion crypto (les émetteurs ajoutent souvent 0,5–1 % le week-end) | plafond sans-frais/mois | marché. Angle unique : la **surcharge week-end** et le spread réel, que personne ne compare carte par carte.
- **Outline (H2 = questions réelles)** :
  - Quelles cartes crypto n'ont pas de frais de transaction à l'étranger ?
  - Quel taux de change s'applique quand je paie en devise étrangère ?
  - Y a-t-il une surcharge le week-end sur la conversion crypto ?
  - Payer à l'étranger en stablecoin réduit-il le coût ?
  - Frais étranger vs retrait DAB à l'étranger : ce qui s'ajoute (renvoi BRIEF 1)
- **Réponse clé (~100 mots)** : Beaucoup de cartes crypto européennes n'appliquent pas de frais de transaction à l'étranger et utilisent le taux Visa/Mastercard du jour — mais deux coûts cachés subsistent : le spread de conversion crypto→fiat au moment du paiement, et une surcharge appliquée par certains émetteurs le week-end (souvent 0,5–1 %), quand les marchés crypto bougent hors séance bancaire. Payer en stablecoin réduit ce spread. Pour dépenser à l'étranger au moindre coût, privilégie une carte sans frais de transaction étrangère, à faible spread, sans surcharge week-end, et vérifie le plafond mensuel sans frais. Notre tableau compare chaque carte par marché (données Supabase, 2026-08-14).
- **FAQ (3–5)** : Quelle carte crypto n'a pas de frais à l'étranger ? · Qu'est-ce que la surcharge week-end ? · Le taux de change est-il celui de Visa/Mastercard ? · Payer en stablecoin évite-t-il le spread ? · Les frais étranger s'appliquent-ils aussi aux retraits DAB ? (lien BRIEF 1)
- **Liens internes (≥1 money page)** : → `/fr/carte-crypto-voyage` (thématique sœur, à lier proprement pour délimiter les intentions), `/fr/meilleure-carte-crypto` (money), `/fr/carte-crypto-cashback` (money), `/fr/frais-cartes-crypto` (parent), `/fr/carte-crypto-retrait-dab` (BRIEF 1), cluster stablecoin (RUN 07-31).
- **Données Supabase à insérer (datées 2026-08-14, à revérifier dans `cards`)** : colonnes carte | frais transaction étrangère % | spread FX | surcharge week-end | plafond sans-frais/mois | marché. Vérifier surtout la surcharge week-end (donnée qui bouge). NE PAS publier de tableau non vérifié.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : mécanisme universel MAIS (1) devise de référence par marché (UK = GBP, « frais à l'étranger » = hors zone GBP ; zone € = hors zone euro), (2) la notion de « transaction étrangère » diffère selon la devise de base du marché, (3) disponibilité des cartes par marché → filtrer le tableau. Ne pas recopier l'exemple € pour UK. hreflang self par locale.

#### BRIEF 3 — Carte crypto Visa ou Mastercard : laquelle choisir — NOUVELLE PAGE THÉMATIQUE-DÉCISION (reformat blog → tableau réseau)
- **Query cible / buyer query mappée** : "crypto card Visa or Mastercard, which is better?" / "carte crypto Visa ou Mastercard" / "Krypto-Karte Visa oder Mastercard" (en+fr+de, commercial/décision). Signal interne : 5 posts blog `…visa-vs-mastercard…` (fr/en/de/es/it) → demande prouvée, format article. Slug proposé : `/en/crypto-card-visa-vs-mastercard` (+ `/fr/carte-crypto-visa-ou-mastercard`, `/de/krypto-karte-visa-oder-mastercard`, `/es/tarjeta-crypto-visa-o-mastercard`, `/it/carta-crypto-visa-o-mastercard`, + be/at).
- **Anti-doublon** : AUCUN slug thématique décision réseau (vérifié `sitemap-thematic` : seulement virtuelle/physique en A-vs-B, pas Visa/Mastercard). Les 5 posts existants sont des articles narratifs, pas un tableau de décision « quelle carte tourne sur quel réseau + ce que ça change ». Gap de format réel. Ne recouvre pas `virtual-vs-physical` (format ≠ réseau).
- **Intention** : commercial/décision (le réseau influence acceptation, avantages, et donc le choix de carte) → clic affilié. Fit money page correct.
- **2× meilleur que le gagnant actuel** : les concurrents expliquent « Visa vs Mastercard en général » ; nous répondons « pour les cartes CRYPTO précisément » : **tableau depuis Supabase** carte | réseau (Visa/Mastercard) | acceptation/avantages réseau | disponibilité marché, + explication claire (le réseau change peu le cashback mais l'acceptation, les avantages assurance/lounge du réseau, et parfois la dispo pays). Personne ne mappe le réseau à la carte crypto exacte par marché.
- **Outline (H2 = questions réelles)** :
  - Visa ou Mastercard change-t-il quelque chose pour une carte crypto ?
  - Quelles cartes crypto sont Visa, lesquelles Mastercard ? (tableau)
  - Le réseau influence-t-il l'acceptation et les paiements à l'étranger ?
  - Avantages réseau (assurance, offres) : Visa vs Mastercard crypto
  - Faut-il choisir sa carte crypto selon le réseau ?
- **Réponse clé (~100 mots)** : Pour une carte crypto, le réseau (Visa ou Mastercard) change surtout l'acceptation et les avantages du programme réseau, pas le cashback (fixé par l'émetteur). Les deux sont acceptés quasi partout ; les rares commerçants n'acceptant qu'un réseau sont l'exception. En 2026, la plupart des grandes cartes crypto européennes sont sur Visa (Crypto.com, Binance, Coinbase, Bybit), tandis que d'autres émettent en Mastercard (Nexo, Bleap) — à vérifier par carte et par marché, car un même émetteur peut changer de réseau selon le pays. Choisis d'abord selon le cashback, les frais et la disponibilité ; le réseau n'est un critère qu'à la marge. Notre tableau liste chaque carte et son réseau par marché (données Supabase, 2026-08-14).
- **FAQ (3–5)** : Visa ou Mastercard est-il mieux pour une carte crypto ? · Quelles cartes crypto sont sur Mastercard ? · Le réseau change-t-il le cashback ? · Y a-t-il une différence d'acceptation à l'étranger ? · Un même émetteur peut-il proposer les deux réseaux ?
- **Liens internes (≥1 money page)** : → `/fr/meilleure-carte-crypto` (money), `/fr/carte-crypto-cashback` (money), `/fr/carte-crypto-voyage` (avantages réseau en voyage), reviews des cartes citées.
- **Données Supabase à insérer (datées 2026-08-14, À REVÉRIFIER dans `cards` — le réseau peut varier par marché/émetteur)** : colonne réseau (Visa/Mastercard) par carte + disponibilité marché. Repères connus à confirmer : Visa (Crypto.com, Binance, Coinbase, Bybit) ; Mastercard (Nexo, Bleap). NE PAS affirmer un réseau sans vérif en base.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : le fait « le réseau change peu le cashback » est universel MAIS (1) le **réseau d'une même carte peut différer par pays** → vérifier par marché, ne pas recopier la liste EN, (2) disponibilité des cartes par marché (fr/be, de/at, es, it, en=UK), (3) avantages réseau (assurance/offres) diffèrent selon le programme régional Visa/Mastercard. hreflang self par locale.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/en/crypto-card-atm-withdrawals` (+ `/fr/carte-crypto-retrait-dab`, `/de/krypto-karte-geldautomat`). Intention commerciale la plus forte, demande prouvée par ≥6 posts blog au mauvais format (plusieurs datés 2025), concurrents servant la requête en tableau dédié (Bleap/Bybit/Finder), gap thématique total, et 2× meilleur immédiat via tableau Supabase de l'allocation ATM gratuite / frais au-delà / plafonds filtré par marché.**

---
### RUN 2026-08-28 (A8 /gap)

**Constat Pass 1 (couverture buyer-queries)** : les 25 buyer queries restent **toutes couvertes ou déjà en file**. Thematic sitemap re-vérifié (2026-08-28) : 10 thèmes × 7 marchés (+ nouveau locale `pt-PT` apparu en hreflang) = best / best-2026 / cashback / no-fees / no-staking / country (france·deutschland·europe) / virtual / physical / beginner / no-kyc. Reviews × cartes, compare A-vs-B, brands, alternatives × 16 marques, iban/voyage/récompenses/belgique/autriche (via pages/ComparisonPage), fees + calculateurs. **Anti-doublon queue** : UK cards, fiscalité 7 marchés, Netflix/Spotify, Apple Pay, stablecoin USDC/USDT, self-custody, BTC-cashback, ligne-de-crédit, retrait ATM, frais FX étranger, Visa-vs-Mastercard **NE sont PAS re-proposés**. L'espace commercial *générique* + *format-fix* est saturé.

**Constat Pass 2 (concurrents)** : Koinly conserve son seul angle « crypto debit card taxes » (déjà couvert par notre cluster fiscal en file) — pas de nouveau gap. cryptocardindex.com se positionne en **index d'availability + guides par carte** ; en creusant leurs guides carte-par-carte, le vrai vide chez nous est le **contenu décisionnel PRODUIT-SPÉCIFIQUE au niveau des PALIERS** : « quel palier de carte choisir », combien staker, quel palier « vaut le coup ». Nos reviews traitent « la carte » globalement, pas la **décision de palier** (la requête à plus forte intention d'achat, car elle précède directement le stake + le clic affilié). C'est le gisement neuf de ce run.

**Constat Pass 3 (mauvais format)** : Apple Pay est en file (07-31) mais **Google Pay / Samsung Pay (écosystème Android, majoritaire en Europe)** n'a aucune page dédiée ni thématique — moitié non traitée d'une requête d'usage prouvée.

#### Table (triée par intention revenu — max 12 lignes)

| Sujet | Query cible | Marché | Format | Effort | Intention |
|---|---|---|---|---|---|
| Paliers carte Crypto.com (stake CRO, cashback, worth-it) | "Crypto.com card tiers explained / which tier is worth it" | en+fr+de + ADAPTER 5 | thématique-décision (tableau paliers) | M | transactionnel fort → **BRIEF 1** |
| Paliers/loyalty carte Nexo (NEXO ratio, cashback, ATM) | "Nexo card tiers / loyalty levels explained" | en+fr+de + ADAPTER 5 | thématique-décision (tableau paliers) | M | transactionnel fort → **BRIEF 2** |
| Cartes crypto compatibles Google Pay & Samsung Pay | "crypto card Google Pay / Samsung Pay" | en+fr + ADAPTER 5 | thématique (tableau wallet Android) | S/M | commercial → **BRIEF 3** |
| Paliers carte Bitpanda | "Bitpanda card levels / VISPA rewards" | de/at+en | tableau paliers | M | transactionnel — 2e vague, non briefé ce run |
| « C'est quoi une carte crypto / comment ça marche » | "what is a crypto card / how do crypto cards work" | 7 marchés | pilier explainer (GEO/AI) | M | info top-funnel — candidat GEO, non briefé (peu revenu direct) |
| Bonus de bienvenue / parrainage carte crypto | "best crypto card sign-up bonus 2026" | en/fr | tableau promos | M | commercial MAIS maintenance-lourde — **risque ingagnable** (promos volatiles, pas de flux live) |
| Limites de dépense/top-up mensuelles | "crypto card monthly spending limits" | en/fr | tableau | S | info — recouvre ATM (07/08-14), non briefé seul |
| Carte crypto ados / -18 / famille | "crypto card for teens under 18" | en/fr | — | L | **ingagnable** — aucun produit famille/mineurs en base |

#### BRIEF 1 — Paliers de la carte Crypto.com : combien staker, quel niveau vaut le coup — NOUVELLE PAGE THÉMATIQUE-DÉCISION
- **Query cible / buyer query mappée** : "Crypto.com card tiers explained" / "which Crypto.com card is worth it" / "how much CRO to stake for each card" / "paliers carte Crypto.com" / "Crypto.com Karten-Stufen" (en+fr+de, transactionnel). Dérive de "Est-ce que la carte Crypto.com vaut le coup ?" (buyer-query fr) + "Is the Crypto.com Visa card worth it in 2026?" (en) vers la **décision de palier** qui les précède réellement. Slug proposé : `/en/crypto-com-card-tiers` (+ `/fr/paliers-carte-crypto-com`, `/de/crypto-com-karten-stufen`, `/es/niveles-tarjeta-crypto-com`, `/it/livelli-carta-crypto-com`, + be/at).
- **Anti-doublon** : la review `crypto-com-card` (money) traite la carte **globalement** ("vaut-elle le coup ?") ; aucun slug thématique ni review ne répond « **quel palier** choisir / combien de CRO staker par niveau ». Vérifier avant publi qu'aucun post blog ne cible déjà « crypto.com tiers » (si un post narratif daté existe → basculer en reformat, même `topic_key`). Gap de format + d'intention réel (la SERP « crypto.com card tiers » veut un tableau de paliers, pas un avis global).
- **Intention** : transactionnel fort — la requête précède immédiatement le stake CRO + le clic affilié. Meilleur fit money du run (Crypto.com = affilié phare). **Lier proprement vers la review pour éviter la cannibalisation** (review = avis global ; cette page = choix de palier).
- **2× meilleur que le gagnant actuel** : les guides concurrents recopient l'ancienne grille (souvent périmée post-coupes de cashback 2022-2024) sans **maths de rentabilité** ; nous livrons un **tableau paliers Supabase daté** (palier | CRO à staker | durée de lock | cashback % | perks : Spotify/Netflix/Prime, lounge | frais) **+ un calcul « break-even »** : à quel niveau de dépense mensuelle le cashback couvre le coût d'opportunité du CRO immobilisé (renvoi calculateur). Angle unique que personne ne monétise carte-par-palier.
- **Outline (H2 = questions réelles)** :
  - C'est quoi les paliers de la carte Crypto.com (et lequel est gratuit) ?
  - Combien de CRO faut-il staker pour chaque palier en 2026 ?
  - Quel cashback et quels avantages par palier (Spotify/Netflix/Prime, lounge) ?
  - Le staking est-il bloqué (durée) — et quel est le risque sur le CRO ?
  - Quel palier « vaut le coup » selon ma dépense mensuelle ? (break-even)
- **Réponse clé (~100 mots)** : La carte Crypto.com se décline en paliers, du niveau gratuit (sans CRO staké, cashback nul ou minimal) aux niveaux supérieurs qui exigent d'immobiliser du CRO pendant une durée de lock pour débloquer plus de cashback et des remboursements d'abonnements (Spotify, puis Netflix, puis Amazon Prime aux niveaux hauts) et l'accès lounge. Plus le palier est élevé, plus le CRO à staker grimpe — et plus le coût d'opportunité augmente si le cours du CRO baisse pendant le lock. La bonne question n'est pas « quel est le meilleur palier » mais « à quelle dépense mensuelle mon cashback dépasse-t-il le CRO immobilisé ». Notre tableau et notre calcul break-even le montrent palier par palier (données Supabase, 2026-08-28).
- **FAQ (3–5)** : Le palier gratuit donne-t-il du cashback ? · Combien de CRO pour Ruby / Jade / Icy White / Obsidian ? · Le CRO staké est-il bloqué combien de temps ? · Quel palier rembourse Netflix ET Spotify ? · Que se passe-t-il si le cours du CRO chute pendant le lock ?
- **Liens internes (≥1 money page)** : → `/fr/avis/crypto-com-card` (review money — lien réciproque anti-cannibalisation), `/fr/meilleure-carte-crypto` (money), `/fr/carte-crypto-cashback` (money), `/fr/calculateur-frais-carte-crypto` (outil break-even), `/fr/carte-crypto-sans-staking` (alternative sans lock), cluster Netflix/Spotify (07-23) + cluster fiscal (cashback en CRO = événement fiscal).
- **Données Supabase à insérer (datées 2026-08-28, À REVÉRIFIER dans `cards`/`cardReviews` — Crypto.com a coupé ses taux 2022-2024, ne PAS publier l'ancienne grille)** : colonnes palier | CRO à staker (valeur €) | durée lock | cashback % | perks (Spotify/Netflix/Prime/lounge) | frais. Repères historiques à CONFIRMER, ne pas publier sans vérif : Midnight Blue (0 CRO, cashback ~0), Ruby Steel (~400 € CRO, ~1 %), Jade/Indigo (~4 000 € CRO, ~2 % + Spotify), Icy White (~40 000 € CRO, ~3 % + Netflix), Obsidian (~400 000 € CRO, ~5 % + Prime + lounge). Lock 6 mois. **Interdit de citer un chiffre non présent en base.**
- **Localisation — ADAPTER, jamais traduire (5 langues)** : les seuils CRO sont en **valeur fiat** → **UK en GBP** (pas €), recalculer par marché ; (1) disponibilité de chaque palier par marché (Crypto.com n'offre pas tous les paliers/perks partout — vérifier `cards` par market), (2) tarifs d'abonnement remboursés en devise locale (Netflix/Spotify FR≠UK≠ES≠IT), (3) note fiscale « cashback en CRO » → pointer le guide fiscal DU pays (cluster en file : fr/be/de/at/es/it/UK divergent). hreflang self par locale.

#### BRIEF 2 — Paliers de fidélité de la carte Nexo : ratio NEXO, cashback, retrait gratuit — NOUVELLE PAGE THÉMATIQUE-DÉCISION
- **Query cible / buyer query mappée** : "Nexo card tiers / loyalty levels explained" / "how much NEXO for Gold/Platinum" / "paliers carte Nexo" / "Nexo Karten-Stufen" (en+fr+de, transactionnel). Dérive de "La carta Nexo conviene nel 2026?" (it) / "Crypto.com ou Nexo" (fr) vers la **décision de palier Nexo**. Slug proposé : `/en/nexo-card-tiers` (+ `/fr/paliers-carte-nexo`, `/de/nexo-karten-stufen`, `/es/niveles-tarjeta-nexo`, `/it/livelli-carta-nexo`, + be/at).
- **Anti-doublon** : la review `nexo-card` (money) + le compare `crypto-com-card-vs-nexo-card` traitent la carte globalement ; aucun slug ne répond « **quel palier de loyalty Nexo** (Base/Silver/Gold/Platinum) et **combien de NEXO** faut-il détenir ». Vérifier absence de post blog « Nexo tiers » (sinon reformat même `topic_key`). Gap réel.
- **Intention** : transactionnel fort — le choix de palier Nexo pilote le cashback ET le mode (debit vs ligne de crédit) → clic affilié. Fit money fort. **Lier vers review + vers le compare pour délimiter les intentions.**
- **2× meilleur que le gagnant actuel** : les concurrents décrivent Nexo « en général » ; nous livrons un **tableau paliers Supabase daté** (palier | % du portefeuille en NEXO requis | cashback % (crypto vs NEXO) | allocation retrait DAB gratuite/mois | taux d'emprunt ligne de crédit | frais) + l'angle décisif **« pas de lock »** (contrairement au staking CRO, le palier Nexo dépend du *ratio* NEXO détenu, réversible) — comparaison directe avec BRIEF 1 (Crypto.com) que personne ne fait côte à côte par palier.
- **Outline (H2 = questions réelles)** :
  - C'est quoi les niveaux de fidélité Nexo (Base, Silver, Gold, Platinum) ?
  - Combien de NEXO (en % du portefeuille) pour chaque niveau ?
  - Quel cashback par niveau — et vaut-il mieux le prendre en crypto ou en NEXO ?
  - Combien de retraits DAB gratuits par niveau ?
  - Nexo (ratio, sans lock) vs Crypto.com (stake bloqué) : lequel pour moi ?
- **Réponse clé (~100 mots)** : Le cashback et les avantages de la carte Nexo dépendent du **niveau de fidélité**, déterminé par la part de NEXO dans ton portefeuille Nexo (Base, Silver, Gold, Platinum). Contrairement au staking bloqué de Crypto.com, ce ratio est réversible : tu ne « bloques » pas tes tokens, tu maintiens une proportion. Monter en niveau augmente le cashback (versé en crypto ou, à taux plus élevé, en NEXO), l'allocation de retraits DAB gratuits et abaisse le taux d'emprunt de la ligne de crédit. Prendre le cashback en NEXO paie plus mais t'expose au cours du NEXO. Notre tableau détaille le NEXO requis, le cashback et le retrait gratuit par niveau (données Supabase, 2026-08-28).
- **FAQ (3–5)** : Faut-il bloquer ses NEXO pour monter de niveau ? · Combien de NEXO pour Gold / Platinum ? · Cashback en crypto ou en NEXO : lequel choisir ? · Combien de retraits DAB gratuits par niveau ? · Nexo ou Crypto.com : quel modèle de palier est le moins risqué ?
- **Liens internes (≥1 money page)** : → `/fr/avis/nexo-card` (review money), `/fr/comparer/crypto-com-card-vs-nexo-card` (compare money), `/fr/meilleure-carte-crypto` (money), `/fr/carte-crypto-cashback` (money), BRIEF 1 (paliers Crypto.com), cluster ligne-de-crédit (08-07) + cluster fiscal.
- **Données Supabase à insérer (datées 2026-08-28, À REVÉRIFIER dans `cards`/`cardReviews`)** : colonnes niveau | % NEXO du portefeuille | cashback % (crypto / NEXO) | retraits DAB gratuits/mois | taux ligne de crédit | frais. Repères à CONFIRMER : cashback jusqu'à ~2 % (versé NEXO au niveau haut), modèle sans staking bloqué, allocation ATM croissante par niveau. Ne pas publier de seuil non vérifié.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : ratio NEXO universel MAIS (1) disponibilité de la carte Nexo et de la ligne de crédit **par marché** (fr/be, de/at, es, it, en=UK — vérifier `cards`), (2) allocation retrait DAB et exemples chiffrés en devise locale (UK=GBP), (3) note fiscale « cashback NEXO » + « ligne de crédit = pas de disposition ? » → renvoyer au guide fiscal DU pays (règles fr≠be≠de≠at≠es≠it≠UK, cluster en file). hreflang self par locale.

#### BRIEF 3 — Cartes crypto compatibles Google Pay & Samsung Pay (Android) — NOUVELLE PAGE THÉMATIQUE
- **Query cible / buyer query mappée** : "crypto card Google Pay" / "crypto card Samsung Pay" / "which crypto card works with Google Pay" / "carte crypto compatible Google Pay" (en+fr, commercial). Complète — sans dupliquer — le brief Apple Pay (07-31) : l'écosystème **Android est majoritaire en Europe** et n'a aucune page. Slug proposé : `/en/crypto-card-google-pay` (+ `/fr/carte-crypto-google-pay`, `/de/krypto-karte-google-pay`, `/es/tarjeta-crypto-google-pay`, `/it/carta-crypto-google-pay`, + be/at).
- **Anti-doublon** : le brief Apple Pay (07-31) cible **iOS/Apple Wallet** ; aucun slug ne cible Google Pay/Samsung Pay. Border proprement avec la page Apple Pay dans le brief pour éviter la cannibalisation (page distincte = Android). Si l'exécution de 07-31 a livré un tableau multi-wallet incluant Google Pay → basculer ce brief en simple section/renvoi (vérifier au moment de la rédaction). Sinon, gap réel.
- **Intention** : commercial (compatibilité wallet = critère de sélection avant souscription pour les utilisateurs Android) → clic affilié. Fit money correct.
- **2× meilleur que le gagnant actuel** : les guides concurrents disent « la plupart supportent Google Pay » sans mapper ; nous livrons un **tableau Supabase par carte ET par device** : carte | Google Pay (O/N) | Samsung Pay (O/N) | Apple Pay (O/N, renvoi) | tokenisation/région | marché — que personne ne maintient carte-par-carte-par-marché. Angle : la compatibilité Google/Samsung Pay dépend souvent de la **région d'émission** de la carte, pas seulement de la carte.
- **Outline (H2 = questions réelles)** :
  - Quelles cartes crypto fonctionnent avec Google Pay en 2026 ? (tableau)
  - Quelles cartes crypto fonctionnent avec Samsung Pay ?
  - Pourquoi une carte compatible ailleurs ne s'ajoute-t-elle pas dans MON pays ?
  - Google Pay vs Apple Pay pour une carte crypto : y a-t-il une différence de cashback/frais ? (renvoi Apple Pay)
  - Peut-on cumuler cashback carte + paiement Google Pay ?
- **Réponse clé (~100 mots)** : La plupart des grandes cartes crypto européennes s'ajoutent à Google Pay, et une partie à Samsung Pay — mais la compatibilité dépend autant de la **région d'émission** de la carte que de la carte elle-même : une carte supportée dans un pays peut refuser l'ajout du wallet dans un autre. Ajouter la carte à Google Pay ne change ni le cashback ni les frais (fixés par l'émetteur) ; tu profites simplement du paiement sans contact tokenisé. Pour un utilisateur Android, vérifie trois choses avant de souscrire : la carte est-elle listée pour Google/Samsung Pay, dans TON pays, et avec quel plafond sans contact. Notre tableau le liste par carte et par marché (données Supabase, 2026-08-28).
- **FAQ (3–5)** : Quelles cartes crypto marchent avec Google Pay ? · Samsung Pay est-il supporté ? · Pourquoi ma carte ne s'ajoute pas à Google Pay dans mon pays ? · Le cashback s'applique-t-il aux paiements Google Pay ? · Google Pay ou Apple Pay pour le crypto : une différence ?
- **Liens internes (≥1 money page)** : → `/fr/meilleure-carte-crypto` (money), `/fr/carte-crypto-cashback` (money), page Apple Pay (07-31, wallet sœur — délimiter iOS vs Android), `/fr/carte-crypto-virtuelle` (usage sans contact), reviews des cartes citées.
- **Données Supabase à insérer (datées 2026-08-28, à revérifier dans `cards`)** : colonnes carte | Google Pay O/N | Samsung Pay O/N | Apple Pay O/N | région/tokenisation | marché. Vérifier chaque support par marché (la compatibilité change par région). Ne pas publier de O/N non vérifié.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : (1) compatibilité wallet **par marché** (fr/be, de/at, es, it, en=UK) → filtrer le tableau, ne pas recopier la liste EN, (2) Samsung Pay a une disponibilité pays variable en Europe → vérifier par marché, (3) exemples de plafond sans contact en devise/règles locales (UK=GBP). hreflang self par locale.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/en/crypto-com-card-tiers` (+ `/fr/paliers-carte-crypto-com`, `/de/crypto-com-karten-stufen`). Intention transactionnelle la plus forte du run (la décision de palier précède directement le stake CRO + le clic affilié sur l'affilié phare), gap réel confirmé (review = avis global, aucune page de choix de palier), et 2× meilleur immédiat via tableau paliers Supabase daté + calcul break-even que les guides recopiant l'ancienne grille n'offrent pas.**

---

## Run A8 — 2026-09-04 (content-gap)

Sources: buyer-queries.csv (25 q), sitemaps thematic/pages/blog/reviews (581 posts blog), WebSearch koinly.io + cryptocardindex.com (1 chacun). Toutes les queries commerciales sont déjà couvertes par des pages dédiées SAUF le marché UK (aucune page-pays EN, seulement /en/crypto-cards-europe) et la fiscalité par pays (seule la fiscalité FRANCE existe, traduite en de/es/en — violation adaptation-pays : ne répond PAS à la query DE « versteuern in Deutschland » ni à la query UK).

### BRIEF 1 — `/en/crypto-cards-uk` (page-pays UK, nouvelle)
- **Query cible / buyer query** : "Which crypto cards work in the UK?" + "Is the Crypto.com Visa worth it in 2026?" (en, commercial). Marché : en=UK 🇬🇧.
- **Anti-doublon** : PAS de slug UK existant. /en/crypto-cards-europe = Europe-wide (générique), /en/best-crypto-card = classement, 1 seul blog (binance-card-uk-availability). Aucune page-pays UK alors que FR/DE/ES/IT en ont une → gap net.
- **Intention** : commerciale, adjacente money page → clics affiliés. Priorité revenu #1 du run.
- **2× meilleur que le gagnant** : filtre « cartes réellement disponibles au UK + statut FCA (cryptoasset register) » + frais en GBP + FX hors-£, que les listes Europe génériques ne donnent pas. Winnable.
- **Outline (H2 = questions)** : Which crypto cards actually work in the UK in 2026? · Are crypto cards legal / FCA-registered in the UK? · What fees apply in GBP (top-up, FX, ATM)? · Crypto.com vs alternatives for UK users · Which card has the best cashback for UK spenders? · How to get started (KYC, GBP funding).
- **Réponse clé (~100 mots)** : In 2026, the crypto cards most usable in the UK are those whose issuer serves UK residents and whose provider is registered on the FCA cryptoasset register. Availability differs from the EU: some EU-only cards (and Binance's card) are restricted or withdrawn for UK users, while Crypto.com, Nexo and a few others still onboard UK residents. Judge a UK card on three things: GBP top-up without conversion loss, foreign-transaction (FX) fees on non-£ spend, and cashback paid in a token you actually want. FCA registration signals AML compliance, not investment protection. Always confirm current UK availability before applying — issuer terms change.
- **FAQ** : Are crypto cards FCA-regulated? · Do I pay tax when I spend crypto on a UK card? (→ lien brief 3) · Does the Binance Card work in the UK? · Can I fund in GBP? · Is cashback taxable in the UK?
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money), `/en/crypto-card-cashback` (money), `/en/cards/crypto-com-card` (review/affilié), `/en/binance-card-alternatives`, brief 3 (UK tax).
- **Données Supabase (à insérer, 2026-09-04, à vérifier dans `cards`)** : requête cartes WHERE market/availability inclut UK → colonnes carte | dispo UK O/N | statut FCA | top-up GBP | frais FX | cashback %/token | annual fee. Ne publier aucun O/N non vérifié par marché.
- **Localisation** : page EN uniquement (marché UK). NE PAS créer de variantes fr/de/es/it (chaque marché a déjà sa page-pays). Devise £, régulateur FCA/HMRC, hreflang en-GB self.

### BRIEF 2 — `/de/krypto-karte-cashback-steuern` (fiscalité DE, nouvelle) + gabarit at/es/it/be
- **Query cible / buyer query** : "Muss ich Krypto-Cashback in Deutschland versteuern?" (de, informational). Réplicable AT/ES/IT/BE/UK.
- **Anti-doublon** : le seul contenu fiscal existant = /de/blog/kryptokarten-steuern-in-frankreich-cashback → fiscalité FRANCE en allemand. NE répond PAS à la fiscalité allemande. Query DE = ABSENTE. Gap réel + violation adaptation-pays à corriger.
- **Intention** : informationnelle mais pré-achat (lève un frein) → alimente les money pages DE.
- **2× meilleur que le gagnant (Koinly)** : Koinly a un guide « crypto debit card taxes » générique (dépense crypto = disposal imposable ; cashback probablement non imposable) mais RIEN carte-par-carte ni par mécanisme (cashback en token vs stablecoin, staking). Nous : tableau par carte × mécanisme de récompense × traitement fiscal DE, daté, avec la distinction §23 EStG (gain de cession sur la crypto dépensée, exonération après 1 an de détention) vs revenus de staking. Winnable.
- **Outline (H2 = questions)** : Ist Krypto-Cashback in Deutschland steuerpflichtig? · Wird das Bezahlen mit Krypto besteuert (Veräußerung §23 EStG)? · Was gilt für Staking-basiertes Cashback? · Cashback in Stablecoins vs Token — Unterschied? · Welche Freigrenzen/Haltefristen gelten 2026? · Was muss ich dokumentieren?
- **Réponse clé (~100 mots)** : In Deutschland ist der springende Punkt nicht das Cashback selbst, sondern die Zahlung: Wer mit Krypto bezahlt, veräußert sie — ein privates Veräußerungsgeschäft nach §23 EStG. Nach über einem Jahr Haltedauer ist der Gewinn steuerfrei; darunter zählt er zum Einkommen (Freigrenze beachten). Cashback in einem Token gilt in der Regel als sonstige Einkünfte zum Zuflusszeitpunkt bewertet; Cashback aus Staking-Programmen kann zusätzlich als Kapital-/sonstige Einkünfte behandelt werden. Stablecoin-Cashback vereinfacht die Bewertung. Dies ersetzt keine Steuerberatung — Regeln und Freigrenzen können sich 2026 ändern. Dokumentiere jede Transaktion mit Datum und Kurs.
- **FAQ** : Ist Cashback steuerfrei? · Zahle ich Steuern beim Bezahlen mit Krypto? · Gilt die 1-Jahres-Frist auch beim Kartenzahlen? · Muss ich Staking-Rewards angeben? · Brauche ich ein Tool wie Koinly?
- **Liens internes (≥1 money page)** : → `/de/beste-krypto-karte` (money), `/de/krypto-karte-cashback` (money), `/de/krypto-karte-ohne-staking` (mécanisme cashback), reviews cartes citées.
- **Données Supabase (2026-09-04, à vérifier)** : par carte → mécanisme de cashback (token payé / staking requis O-N / stablecoin O-N), pour mapper au traitement fiscal. Pas de chiffre de taux non vérifié.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : DE §23 EStG + 1-Jahres-Frist + Freigrenze ; AT ≠ DE (Autriche : régime KESt 27,5 %, pas de délai de détention depuis la réforme — à vérifier) ; ES (IRPF, base del ahorro) ; IT (imposta sostitutiva, soglia) ; BE (taxe selon gestion « bon père de famille » vs spéculatif) ; UK (HMRC CGT + annual exempt amount → sert de base au brief 3). Chaque variante = règles propres au pays, régulateur et devise locaux. Ne jamais recopier le contenu FR/DE.

### BRIEF 3 — `/en/crypto-card-tax-uk` (fiscalité UK, nouvelle)
- **Query cible / buyer query** : dérivée de "Which crypto cards work in the UK?" + demande fiscale UK (informational, en=UK). Complète le brief 1.
- **Anti-doublon** : aucune page fiscalité UK ; le contenu fiscal EN existant = /en/blog/taxation-of-crypto-cards-in-france (France !). Query UK ABSENTE.
- **Intention** : informationnelle pré-achat UK → soutient la page-pays et les clics affiliés UK.
- **2× meilleur que Koinly** : Koinly = guide générique + logiciel ; nous = spécifique carte UK : chaque paiement = disposal soumis à CGT (HMRC), interaction avec l'Annual Exempt Amount, cashback en token = potentiel income/miscellaneous income au moment de la réception, le tout carte-par-carte et daté. Winnable si on cite la position HMRC sur le spending comme disposal.
- **Outline (H2 = questions)** : Do you pay tax when you spend crypto on a card in the UK? · Is crypto card cashback taxable (income vs CGT)? · How does the Annual Exempt Amount apply? · Token cashback vs stablecoin cashback — tax difference? · What records does HMRC expect? · Do I need tax software?
- **Réponse clé (~100 mots)** : In the UK, spending crypto with a card is a disposal for Capital Gains Tax purposes: HMRC treats paying with crypto like selling it, so any gain since you acquired it may be taxable, netted against your annual exempt amount. The cashback is separate — a reward received in a token is generally valued at receipt and can be miscellaneous income, while stablecoin cashback is simpler to value and later disposals track any tiny price move. Staking-linked cashback may be income. None of this is tax advice; thresholds and HMRC guidance can change in 2026, so keep dated records of every transaction and check your position.
- **FAQ** : Is spending crypto taxable in the UK? · Is cashback income or capital gains? · What is the annual exempt amount for 2026? · Does stablecoin cashback reduce my tax admin? · Do I report small purchases?
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money), brief 1 `/en/crypto-cards-uk`, `/en/crypto-card-cashback` (money), `/en/crypto-card-no-staking`.
- **Données Supabase (2026-09-04, à vérifier)** : par carte dispo UK → mécanisme cashback (token vs stablecoin, staking O-N) pour mapper le traitement HMRC. Aucun chiffre non vérifié.
- **Localisation** : EN/UK uniquement (HMRC, £, CGT, annual exempt amount). Ne PAS traduire ; les équivalents DE/AT/ES/IT/BE sont couverts par le gabarit du brief 2.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/en/crypto-cards-uk`.** Intention revenu la plus forte du run (page-pays adjacente aux money pages EN, le marché UK n'a AUCUNE page-pays contrairement à FR/DE/ES/IT), gap confirmé contre les sitemaps, et 2× meilleur immédiat via filtre disponibilité réelle UK + statut FCA + frais GBP/FX que les listes « Europe » génériques n'offrent pas.

---

## Run 2026-09-11 (A8 content-gap) — 3 nouveaux briefs

> Sitemaps : `sitemap-thematic.xml` OK (65 URLs, 10 thèmes indexés). `sitemap-blog.xml` et `sitemap-reviews.xml` BLOQUÉS par provenance web_fetch ce run — couverture reviews/comparaisons reconstruite depuis le code (`cardReviews.ts` = 26 cartes, `comparisonContent.ts`, `THEMATIC_ROUTES` = 18 thèmes routés).
> **Découverte indexation** : 8 thèmes routés mais ABSENTS du sitemap-thematic (credit, business, bitcoin, travel, rewards, belgium, austria, iban) + variantes no-kyc en/at/es/it. Pages existantes non indexées → à router vers A-indexation, PAS de nouvelle page (anti-doublon).
> **Déjà briefé run précédent (ne pas répéter)** : /en/crypto-cards-uk, /de/krypto-karte-cashback-steuern (+gabarit at/es/it/be), /en/crypto-card-tax-uk. FR-fiscalité = déjà couverte par blog (/fr|en|de/blog taxation-cartes-crypto-france).

### Table (triée par intention revenu)
| Sujet | Query cible | Marché | Format | Effort | Intention |
|---|---|---|---|---|---|
| Meilleur cashback SANS staking | best crypto card cashback and no staking / meilleur cashback sans staking | en, fr | page-classement (money) | M | commercial ★ brief 3 (risque doublon) |
| Cashback sur abonnements streaming | which crypto card gives cashback on Netflix and Spotify | en, fr | page + tableau | M | commercial ★ brief 1 (n°1) |
| Carte crypto voyage | best crypto card for travel in Europe | en, all | thème routé, hors sitemap | S–M | commercial ★ brief 2 |
| Carte crypto sans KYC (EN/ES/IT/AT) | crypto card without KYC | en, es, it, at | routé, hors sitemap | S | commercial — indexation |
| Page-pays Belgique | carte crypto disponible en Belgique ? | be | routé, hors sitemap | S | commercial — indexation |
| Page-pays Autriche | Krypto-Karte in Österreich ? | at | routé, hors sitemap | S | commercial — indexation |
| Page-pays UK | which crypto cards work in the UK ? | en | nouvelle page | M | commercial — déjà briefé |
| Fiscalité cashback DE/AT/ES/IT/BE | muss ich Krypto-Cashback versteuern ? | de,at,es,it,be | guide | L | info — déjà briefé |
| Fiscalité UK dépense/cashback | do I pay tax spending crypto in the UK ? | en | guide | M | info — déjà briefé |
| Fiscalité cashback France | cashbacks crypto imposables en France ? | fr | blog | — | info — COUVERT (blog) |
| Combos cashback×sans-staking par marque | — | — | — | — | ingagnable (contenu mince) |

---

### BRIEF 1 — `/en/crypto-card-streaming-cashback` (+ `/fr/carte-crypto-cashback-abonnements`) — NOUVELLE
- **Query cible / buyer query** : "Which crypto card gives cashback on Netflix and Spotify?" (en, commercial) ; fr : "carte crypto cashback Netflix Spotify / abonnements".
- **Anti-doublon** : le thème `rewards` (crypto-card-rewards) et `cashback` existent mais sont génériques (et rewards est hors sitemap). AUCUNE page ne cible le remboursement d'abonnements (streaming) par service. Intention SERP distincte (rebate par abonnement ≠ cashback plat). Gap réel.
- **Intention** : commerciale/transactionnelle — l'utilisateur cherche une carte précise à souscrire → clics affiliés directs.
- **2× meilleur que le gagnant actuel** : aucun concurrent (ni CryptoCardIndex, ni Koinly) ne mappe carte × service (Netflix, Spotify, Amazon Prime, Disney+) × taux de rebate × palier/staking requis × marché. Nous : tableau filtrable et daté depuis Supabase. Winnable.
- **Outline (H2 = questions)** : Which crypto cards refund Netflix? · Which give a Spotify rebate? · Do you need to stake (or hit a tier) to unlock streaming rebates? · Any cards covering Amazon Prime / Disney+? · Streaming rebate vs flat cashback — which saves more per year? · Which of these cards are available in your country?
- **Réponse clé (~100 mots)** : A handful of crypto cards reimburse popular subscriptions instead of paying flat cashback — historically Crypto.com refunded Netflix, Spotify and Amazon Prime for users on staked tiers, while most no-stake cards pay ordinary cashback you can spend on anything. Whether a streaming rebate beats flat cashback depends on how much you subscribe to and whether you're willing to lock tokens for a tier. Rebate programmes change often and vary by country, so always confirm the current 2026 terms and your market's eligibility before choosing. Below we map each card to the services it refunds, the rebate rate, and any staking or tier requirement.
- **FAQ (3–5)** : Does the Crypto.com card still refund Netflix in 2026? · Do I have to stake to get a Spotify rebate? · Is a streaming rebate better than flat cashback? · Are streaming rebates taxable? (→ lien fiscalité) · Which no-stake cards give the best everyday cashback instead?
- **Liens internes (≥1 money page)** : → `/en/crypto-card-cashback` (money), `/en/best-crypto-card` (money), `/en/crypto-card-no-staking`, `/en/cards/crypto-com-card` (review/affilié).
- **Données Supabase (à insérer, 2026-09-11, à vérifier dans `cards`/extras)** : par carte → rebate streaming O/N, services couverts, taux %, palier/staking requis O/N, dispo par marché. Ne publier aucun taux/service non vérifié — les programmes de rebate ont beaucoup changé ; confirmer le statut 2026.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : l'éligibilité au rebate est propre au marché (offres coupées/modifiées selon région et palier — vérifier fr/be, de/at, es, it, en=UK séparément) ; contexte de prix des abonnements local. Ne pas recopier la liste EN sur les autres marchés.

### BRIEF 2 — `/en/crypto-card-travel` (thème routé, à indexer + étoffer) — gabarit fr/be/de/at/es/it
- **Query cible / buyer query** : "Which crypto card is best for travel in Europe?" (en, commercial).
- **Anti-doublon** : le thème `travel` EXISTE dans le routing (THEMATIC_ROUTES.travel → crypto-card-travel / carte-crypto-voyage / krypto-karte-reise …) mais est ABSENT de sitemap-thematic.xml → non prérendu/indexé. Donc PAS une nouvelle URL : brief = (a) faire entrer la page dans prerender + sitemap, (b) étoffer le contenu pour battre le guide voyage de CryptoCardIndex.
- **Intention** : commerciale — comparaison avant souscription pour voyages → clics affiliés.
- **2× meilleur que le gagnant (CryptoCardIndex, guide voyage 2026 : allocations DAB, markups FX, cartes utilisables à l'étranger)** : eux = prose statique. Nous = tableau live Supabase, trié/filtrable, daté : par carte → frais FX, franchise de retrait DAB gratuite, frais DAB au-delà, markup week-end, frais de transaction étrangère, dispo hors UE. Méthodo transparente.
- **Outline (H2 = questions)** : Which crypto cards have the lowest FX fees abroad? · How much ATM withdrawal is free each month per card? · Do crypto cards add a weekend/FX markup? · Which cards work outside Europe? · Virtual or physical card for travel? · Best travel crypto card by market?
- **Réponse clé (~100 mots)** : The best travel crypto card is the one that minimises the three costs that bite abroad: foreign-exchange markup, ATM withdrawal fees once your free monthly allowance runs out, and weekend FX surcharges. Cards differ widely — some waive FX fees but cap free ATM withdrawals low, others do the reverse — so the right pick depends on whether you mostly tap-to-pay or withdraw cash. Availability outside Europe also varies by issuer. The table below ranks cards available in your market by FX fee, free ATM allowance, out-of-allowance ATM fee and weekend markup, with figures dated and sourced, so you can match a card to how you actually travel.
- **FAQ (3–5)** : Which crypto card has no foreign transaction fees? · How much can I withdraw at an ATM for free? · Do crypto cards work outside Europe? · Is a virtual card enough for travel? · Are there weekend surcharges on card spending?
- **Liens internes (≥1 money page)** : → `/en/best-crypto-card` (money), `/en/crypto-card-cashback` (money), `/en/virtual-crypto-card`, reviews des cartes citées.
- **Données Supabase (2026-09-11, à vérifier)** : par carte → frais FX %, franchise DAB gratuite, frais DAB, markup week-end, dispo hors UE, dispo par marché. Aucun chiffre non vérifié.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : slug voyage existe déjà dans les 7 langues ; franchises DAB/FX souvent globales mais dispo par pays et contexte de frais locaux diffèrent — vérifier par marché (fr/be, de/at, es, it, en=UK). Étoffer chaque variante, ne pas dupliquer la version EN.

### BRIEF 3 — `/en/best-cashback-crypto-card-no-staking` (+ `/fr/meilleure-carte-crypto-cashback-sans-staking`) — NOUVELLE (risque doublon, avec garde-fou)
- **Query cible / buyer query** : "What's the best crypto debit card with cashback and no staking?" (en) + "Quelle carte crypto a le meilleur cashback sans staking ?" (fr) — les DEUX explicites dans buyer-queries.csv, commercial.
- **Anti-doublon — RISQUE À GÉRER** : `/en/crypto-card-cashback` ET `/en/crypto-card-no-staking` existent déjà. Cette page = l'INTERSECTION. Elle n'est winnable QUE sous forme de CLASSEMENT trié (top cartes par taux de cashback PARMI les cartes sans staking), intention SERP distincte des deux pages parentes. Si elle devient une redite en prose → contenu mince → NE PAS PUBLIER. Garde-fou explicite.
- **Intention** : commerciale forte (cœur money « meilleure carte cashback ») → clics affiliés.
- **2× meilleur que le gagnant** : ni la page cashback ni la page no-staking ne classent le meilleur cashback spécifiquement chez les cartes sans staking ; un leaderboard trié « cashback % (aucun staking requis) » avec colonne staking explicite répond exactement à la query.
- **Outline (H2 = questions)** : What is the best cashback crypto card with no staking? · How much cashback can you earn without staking? · Nexo vs Bybit vs others — no-staking cashback compared · Why do some cards require staking to unlock cashback? · Is no-staking cashback paid in stablecoin or a volatile token? · Best no-staking cashback card by market?
- **Réponse clé (~100 mots)** : If you don't want to lock up capital, the best crypto cards pay cashback with no staking requirement at all. The Nexo Card, for example, pays up to 2% in BTC with nothing to stake, while some rivals reach higher headline rates only through spending-volume tiers rather than staking. The trade-off is usually predictability: no-stake cashback tends to be flat and reliable, whereas staked or tiered programmes advertise bigger numbers with conditions. It also matters whether the reward lands in a stablecoin or a volatile token you'd later have to sell. The ranked table below lists no-staking cards by verified cashback rate, reward token and market availability.
- **FAQ (3–5)** : Which crypto card has the best cashback without staking? · Does the Nexo Card require staking? · Is tiered cashback the same as staking? · Is no-staking cashback paid in stablecoin? · Which no-staking card is available in my country?
- **Liens internes (≥1 money page)** : → `/en/crypto-card-cashback` (money), `/en/best-crypto-card` (money), `/en/crypto-card-no-staking`, `/en/cards/nexo-card` (review/affilié), comparaison `bybit-card-vs-nexo-card`.
- **Données Supabase (2026-09-11, à vérifier)** : `SELECT` cartes WHERE staking_required = false ORDER BY cashback_rate DESC → colonnes carte | cashback % | token de récompense | staking N | frais annuels | dispo marché. Uniquement des taux vérifiés et datés.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : taux de cashback et disponibilité diffèrent par marché (fr/be, de/at, es, it, en=UK) ; vérifier quelles cartes sans staking sont dispo dans chaque pays. Pas une traduction.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/en/crypto-card-streaming-cashback`.** C'est le gap le plus propre du run : zéro risque de cannibalisation (contrairement au brief 3), non couvert par les concurrents (CryptoCardIndex/Koinly), intention commerciale/transactionnelle directe, et 2× meilleur immédiat via un tableau carte × abonnement × rebate × staking × marché que personne n'offre. La page-pays UK (brief n°1 du run précédent) reste en file — celui-ci ne la remplace pas.

---

## Run 2026-09-25 (A8 content-gap)

**Constat Pass 1** : les 25 buyer-queries restent toutes couvertes ou déjà en file (saturation confirmée pour le 3e run consécutif). Sitemaps re-vérifiés ce jour : `sitemap-thematic.xml` = 80 URLs (10 thèmes × 8 marchés fr/be/de/at/es/it/en/pt) — **un marché `pt` (Portugal) apparaît désormais sur les 10 thèmes**, absent de `seo/your-site/overview.md` ("7 marchés FR/BE/DE/AT/ES/IT/EN") et des buyer-queries (aucune query pt) → hors périmètre A8, à signaler pour mise à jour overview / vérif indexation, pas de brief buyer-query pt possible sans données de demande. `sitemap-reviews.xml` = 14 cartes reviewées (crypto-com, binance, bybit, okx, coinbase, nexo, bitpanda, wirex, ledger, gnosis-pay, metamask, brighty, revolut, deblock) × 5 langues.

**Constat Pass 2 (concurrents)** : cryptocardindex.com reste un pur index de filtrage (fees/KYC/cashback/région), sans guides dédiés assurance/protection, "carte crypto vs carte prépayée" ni sécurité — aucun gap neuf actionnable (déjà thin/faible demande). Koinly « Crypto Debit Card Taxes » ne contient rien de nouveau vs notre cluster fiscal déjà briefé (mécanique ligne-de-crédit Nexo = déjà couverte par le brief 08-07 BRIEF 3).

**Constat Pass 3 (mauvais format) — CORRECTION IMPORTANTE** : en relisant `sitemap-blog.xml` en entier ce run (bloqué lors du run 09-11), deux « NOUVELLE PAGE » déjà en file s'avèrent être des **doublons non détectés** — le gate anti-doublon avait raté ces slugs lors des runs précédents :
- Le brief **08-07 BRIEF 2** (`/en/crypto-card-bitcoin-cashback`, "aucune page ne cible le cashback en BTC") entre en collision directe avec un blog **déjà existant et daté 2026** sur exactement ce sujet (`en/blog/best-crypto-card-bitcoin-cashback-2026` + fr/de/es/it). Créer la page proposée créerait un quasi-doublon mince.
- Le brief **09-11 BRIEF 3** (`/en/best-cashback-crypto-card-no-staking`, déjà marqué "risque doublon, garde-fou") entre lui aussi en collision avec un blog **déjà existant et daté 2026** sur exactement l'intersection cashback×sans-staking (`en/blog/best-crypto-cards-cashback-no-staking-2026` + fr/de/es/it).
→ Ce run **corrige** les deux : au lieu de "nouvelle page", l'action correcte est un **REFORMAT** du blog existant vers un gabarit tableau (le vrai gap Pass 3, pas Pass 1). Ne pas exécuter les versions "nouvelle page" des briefs 08-07/09-11 telles quelles.

### Table (triée par intention revenu — max 12 lignes)
| Sujet | Query cible | Marché | Format | Effort | Intention |
|---|---|---|---|---|---|
| Paliers carte Bitpanda (BEST token, cashback par niveau) | "Bitpanda card levels" / "wie viel BEST für Gold?" | de/at (+en/fr/es/it) | thématique-décision (tableau paliers) | M | transactionnel fort → **BRIEF 1** |
| Cashback en Bitcoin (BTC) — CORRECTION du brief 08-07 | "best crypto card with Bitcoin cashback" | en/fr/de/es/it | REFORMAT (blog 2026 existant → tableau BTC-only) | S | commercial → **BRIEF 2** (corrige doublon) |
| Cashback sans staking, classement — CORRECTION du brief 09-11 | "best cashback crypto card no staking" | en/fr/de/es/it | REFORMAT (blog 2026 existant → tableau classé) | S | commercial → **BRIEF 3** (corrige doublon) |
| Sécurité / arnaques cartes crypto (pilier E-E-A-T) | "are crypto cards safe / scams" | en/fr/de/es/it | reformat blog évergreen → pilier confiance | M | info — candidat, non briefé (3e run de suite, pas commercial direct) |
| Marché `pt` apparu sur les 10 thèmes (hors overview/buyer-queries) | — | pt | — | — | hors-scope A8 — signaler pour maj `overview.md` + vérif indexation |
| UK cards / fiscalité 7 marchés / Apple·Google Pay / stablecoin / self-custody / no-taxable-event / ATM / FX étranger / Visa-Mastercard / paliers Crypto.com+Nexo / streaming / travel | (voir runs 07-23 → 09-11) | multi | — | — | DÉJÀ EN FILE — espace commercial+format saturé |
| Paliers OKX / Wirex / Revolut | — | — | — | — | **ingagnable ce run** — mécanique de palier non confirmée par carte, pas de donnée fiable sans vérification produit préalable |

---

### BRIEF 1 — `/de/bitpanda-karte-stufen` (+ `/en/bitpanda-card-tiers`, `/fr/paliers-carte-bitpanda`, `/es/niveles-tarjeta-bitpanda`, `/it/livelli-carta-bitpanda`) — NOUVELLE PAGE THÉMATIQUE-DÉCISION
- **Query cible / buyer query mappée** : "Bitpanda card levels explained" / "wie viel BEST brauche ich für Gold/Platin?" (de/at, transactionnel). Dérive de la buyer query "Ist die Bitpanda Card empfehlenswert?" (de) vers la décision de palier qui la précède, sur le même modèle que les briefs paliers Crypto.com (08-28 BRIEF 1) et Nexo (08-28 BRIEF 2).
- **Anti-doublon** : vérifié contre `sitemap-thematic.xml` (aucun thème "tiers"/"stufen"/"levels") et `sitemap-blog.xml` (seul `bitpanda-card-2026-review-cashback-and-conditions` existe, en 5 langues — un avis global, pas une page de paliers). La review `/de/bewertungen/bitpanda-card` (money-adjacente) traite la carte globalement. Aucun slug ne répond « quel palier BEST choisir ». Gap réel, non re-proposé depuis sa mention en "2e vague" au run 08-28.
- **Intention** : transactionnel fort — la décision de palier précède le choix de staker des BEST + le clic affilié Bitpanda. Marché prioritaire DE/AT (Bitpanda = émetteur autrichien, buyer query DE explicite).
- **2× meilleur que le gagnant actuel** : les guides existants (y compris notre propre review) décrivent la carte "en général" ; aucun ne livre un **tableau paliers Supabase daté** (palier | BEST requis (valeur €) | cashback % | frais annuels | avantages) + un calcul simple "à partir de quelle dépense mensuelle le cashback couvre la valeur de BEST immobilisée", sur le modèle exact qui a fonctionné pour Crypto.com/Nexo.
- **Outline (H2 = vraies questions, en allemand — marché primaire DE/AT)** :
  - Welche Kartenstufen bietet die Bitpanda Card (Free bis höchste Stufe)?
  - Wie viel BEST muss ich pro Stufe halten (Wert in Euro)?
  - Welches Cashback und welche Vorteile gibt es je Stufe?
  - Ist die Jahresgebühr in höheren Stufen enthalten?
  - Ab welcher monatlichen Ausgabe lohnt sich eine höhere Stufe? (Break-even)
- **Réponse clé (~100 Wörter)** : Die Bitpanda Card staffelt Cashback und Vorteile nach dem Wert an BEST-Token, den du hältst — von der kostenlosen Einstiegsstufe ohne BEST bis zu höheren Stufen mit spürbar mehr Cashback und reduzierter oder entfallender Jahresgebühr. Anders als bei Crypto.com wird in der Regel nicht "gesperrt" — es zählt der gehaltene Wert, nicht eine feste Lock-Periode (genaue Bedingungen vor Veröffentlichung verifizieren). Je höher die Stufe, desto mehr BEST-Wert bindest du — und desto größer ist dein Kursrisiko, falls BEST fällt. Die richtige Frage ist nicht "welche Stufe ist die beste", sondern "ab welcher monatlichen Kartenausgabe lohnt sich der gebundene BEST-Wert". Unsere Tabelle zeigt jede Stufe mit BEST-Bedarf, Cashback und Gebühren (Supabase-Daten, 2026-09-25, vor Veröffentlichung zu verifizieren).
- **FAQ (3–5)** : Muss ich BEST sperren, um eine Stufe zu erreichen, oder reicht Halten? · Wie viel BEST brauche ich für die höchste Stufe? · Entfällt die Jahresgebühr in höheren Stufen? · Was passiert mit meiner Stufe, wenn der BEST-Kurs fällt? · Bitpanda oder Nexo — welches Stufenmodell ist risikoärmer? (→ Link Nexo-Paliers-Brief)
- **Liens internes (≥1 money page)** : → `/de/bewertungen/bitpanda-card` (review, lien réciproque anti-cannibalisation), `/de/beste-krypto-karte` (money), `/de/krypto-karte-cashback` (money), `/de/krypto-karte-ohne-jahresgebuehr` (thématique liée), briefs paliers Crypto.com/Nexo (08-28), cluster fiscal DE/AT (cashback en BEST = revenu à valoriser).
- **Données Supabase à insérer (datées 2026-09-25, À VÉRIFIER avant publication — noms de paliers, seuils BEST en € et taux de cashback NON confirmés ici, ne publier aucun chiffre non vérifié dans `cards`/`cardReviews`)** : colonnes palier | valeur BEST requise (€) | cashback % | frais annuels | avantages. Repère à confirmer uniquement : structure à paliers multiples liée à la détention de BEST (Bronze/Silver/Gold/Platinum ou équivalent officiel — vérifier la nomenclature exacte sur la source Bitpanda avant rédaction).
- **Localisation — ADAPTER, jamais traduire (5 langues)** : le mécanisme BEST est universel MAIS (1) disponibilité de la carte Bitpanda par marché (fr/be, es, it — vérifier `cards`, Bitpanda est plus faible hors DE/AT), (2) seuils BEST convertis en devise/valeur locale, exemple chiffré en GBP pour en=UK si dispo, (3) note fiscale "cashback en BEST" → pointer le guide fiscal DU pays (cluster déjà briefé, règles de/at/fr/be/es/it/UK toutes différentes). Priorité de rédaction DE/AT ; ne publier fr/es/it que si la carte est confirmée disponible sur ces marchés dans `cards`.

---

### BRIEF 2 — CORRECTION run 08-07 BRIEF 2 : `/fr/carte-crypto-cashback-bitcoin` (+ en/de/es/it existants) — REFORMAT, PAS nouvelle page
- **Query cible / buyer query mappée** : "best crypto card with Bitcoin cashback" / "carte crypto cashback en Bitcoin" (en/fr/de, commercial). Identique à la query du brief 08-07 BRIEF 2.
- **Anti-doublon — CORRECTION** : le brief 08-07 BRIEF 2 affirmait "aucune page ne cible le cashback en BTC" et proposait une NOUVELLE URL `/en/crypto-card-bitcoin-cashback`. Vérification complète de `sitemap-blog.xml` ce run : le slug `en/blog/best-crypto-card-bitcoin-cashback-2026` (+ fr `meilleure-carte-crypto-cashback-bitcoin`, de `beste-krypto-karte-mit-bitcoin-cashback-2026`, es `mejor-tarjeta-crypto-cashback-bitcoin-2026`, it `migliore-carta-crypto-cashback-bitcoin-2026`) **existe déjà, daté 2026**, sur exactement ce sujet. Créer la page "nouvelle" du brief 08-07 créerait un doublon mince avec ce blog. **Correction d'action : REFORMAT du blog existant** (même slug, même `topic_key`) vers le gabarit tableau déjà spécifié au brief 08-07 — ne pas créer de nouvelle URL.
- **Intention** : commerciale (choix de carte pour accumuler du BTC) → clic affilié direct.
- **2× meilleur que le gagnant actuel** : contenu cible identique à celui déjà validé au brief 08-07 — tableau BTC-only (carte | cashback max BTC | staking O/N | frais annuels | marchés) + angle "accumuler du BTC sans acheter" + note volatilité vs cashback stable, transformé depuis la prose actuelle du blog (à vérifier : daté 2026 mais probablement narratif, à confirmer au brief de rédaction).
- **Outline (H2 = vraies questions)** : Which crypto cards pay cashback in Bitcoin (not altcoins or points)? · How much BTC cashback can you realistically earn in 2026? · Do BTC-cashback cards require staking? · BTC cashback vs stablecoin vs token cashback — which is best for you? · Is Bitcoin cashback taxable?
- **Réponse clé (~100 mots)** : A handful of cards pay cashback directly in Bitcoin rather than an exchange token or points. BTC cashback appeals to users who want to stack sats passively, but the reward's value fluctuates with the Bitcoin price — unlike stablecoin cashback. Some options require no staking at all (credit-line or ratio-based models), while others tie the BTC rate to a staked or held balance of the issuer's own token. Compare the real, currently-verified BTC rate — not an old promotional rate — before choosing, since crypto-card cashback programmes change often. Remember that receiving and later spending BTC can itself be a taxable event depending on your country. The table below lists each verified BTC-cashback card by rate, staking requirement and market (data 2026-09-25, to verify against `cards`).
- **FAQ (3–5)** : Which card gives the most BTC cashback right now? · Is BTC cashback better than stablecoin cashback? · Do I need to stake to earn BTC rewards? · Is Bitcoin cashback taxed as income or capital gains? · Can I convert other-token cashback to BTC automatically?
- **Liens internes (≥1 money page)** : → `/en/crypto-card-cashback` (money) / `/fr/carte-crypto-cashback` (money), `/en/best-crypto-card` (money), reviews des cartes citées, `/en/crypto-card-no-staking` (cluster), cluster fiscal par pays.
- **Données Supabase à insérer (datées 2026-09-25, À REVÉRIFIER dans `cards` — les taux BTC changent souvent, NE PAS reprendre tel quel le contenu actuel du blog sans vérif)** : colonnes carte | cashback max BTC | staking O/N | frais annuels | marchés. Aucun taux non vérifié en base ne doit être publié.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : taux universels MAIS (1) disponibilité par marché à vérifier dans `cards`, (2) exemple chiffré en devise locale (UK = GBP), (3) paragraphe fiscal → guide fiscal DU pays (cluster déjà briefé). Les 5 variantes existent déjà : les mettre à jour, ne pas les recopier entre elles.

---

### BRIEF 3 — CORRECTION run 09-11 BRIEF 3 : `/fr/carte-crypto-cashback-sans-staking-classement` (+ en/de/es/it existants) — REFORMAT, PAS nouvelle page
- **Query cible / buyer query mappée** : "What's the best crypto debit card with cashback and no staking?" (en) + "Quelle carte crypto a le meilleur cashback sans staking ?" (fr) — les deux explicites dans `buyer-queries.csv`, commercial. Identique à la query du brief 09-11 BRIEF 3.
- **Anti-doublon — CORRECTION** : le brief 09-11 BRIEF 3 notait déjà un "risque doublon" contre les deux pages parentes (`crypto-card-cashback`, `crypto-card-no-staking`) et proposait malgré tout une NOUVELLE URL sous garde-fou strict. Vérification complète de `sitemap-blog.xml` ce run : le slug `en/blog/best-crypto-cards-cashback-no-staking-2026` (+ fr `carte-crypto-cashback-sans-staking`, de `beste-krypto-karten-cashback-ohne-staking-2026`, es `mejores-tarjetas-crypto-cashback-sin-staking-2026`, it `migliori-carte-crypto-cashback-senza-staking-2026`) **existe déjà, daté 2026**, sur exactement cette intersection. Créer la nouvelle URL proposée au brief 09-11 créerait un troisième doublon (page parente cashback + page parente no-staking + ce blog + la nouvelle page) sur la même intention. **Correction d'action : REFORMAT du blog existant** (même slug, même `topic_key`) vers un classement trié, en gardant le garde-fou du brief 09-11 (classement STRICT trié cashback %, sinon ne pas publier) — ne pas créer de nouvelle URL.
- **Intention** : commerciale forte (cœur money "meilleure carte cashback") → clic affilié.
- **2× meilleur que le gagnant actuel** : aucune page (ni les deux pages parentes, ni ce blog dans son état actuel probable) ne classe le cashback spécifiquement chez les cartes sans staking sous forme de leaderboard trié avec colonne staking explicite — transformer le blog en tableau classé (carte | cashback % vérifié | token de récompense | staking N | frais annuels | marché) répond exactement à la query, sans créer une 3e URL concurrente sur la même intention.
- **Outline (H2 = vraies questions)** : What is the best cashback crypto card with no staking? · How much cashback can you earn without staking? · Ranked: no-staking cashback cards compared · Why do some cards require staking to unlock higher cashback? · Is no-staking cashback paid in stablecoin or a volatile token?
- **Réponse clé (~100 mots)** : If you don't want to lock up capital, several crypto cards pay cashback with no staking requirement at all — flat, predictable rates rather than tiered programmes that need a staked or held balance. The trade-off is usually the ceiling: no-stake cards tend to cap out lower than the headline rates advertised by staked or tiered cards, whose bigger numbers come with conditions attached. It also matters whether the reward lands in a stablecoin or a volatile token you'd later have to sell. The ranked table below lists no-staking cards by verified cashback rate, reward token and market availability (data 2026-09-25, to verify against `cards`).
- **FAQ (3–5)** : Which crypto card has the best cashback without staking? · Is tiered cashback the same as staking? · Is no-staking cashback usually paid in stablecoin? · Which no-staking card is available in my country? · Does no-staking mean lower cashback than staked cards?
- **Liens internes (≥1 money page)** : → `/en/crypto-card-cashback` (money), `/en/best-crypto-card` (money), `/en/crypto-card-no-staking`, reviews des cartes classées en tête.
- **Données Supabase à insérer (datées 2026-09-25)** : `SELECT` cartes WHERE staking_required = false ORDER BY cashback_rate DESC → colonnes carte | cashback % | token de récompense | frais annuels | marché. Uniquement des taux vérifiés et datés, ne pas reprendre un classement non confirmé du blog actuel.
- **Localisation — ADAPTER, jamais traduire (5 langues)** : taux de cashback et disponibilité diffèrent par marché ; vérifier quelles cartes sans staking sont dispo dans chaque pays avant de publier le classement localisé. Les 5 variantes existent déjà : mettre à jour, ne pas recopier entre marchés.

**→ Le brief n°1 à écrire cette semaine : BRIEF 1 — `/de/bitpanda-karte-stufen` (paliers Bitpanda).** C'est le seul gap de PAGE NEUVE confirmé ce run (aucun slug thématique ni blog n'existe sur les paliers BEST), il suit le format qui a déjà fonctionné deux fois (Crypto.com/Nexo, run 08-28), fit money clair via la review Bitpanda, et marché DE/AT à forte intention transactionnelle. Les briefs 2 et 3 sont prioritaires en parallèle car ils CORRIGENT un doublon en formation dans la file (08-07 et 09-11 proposaient de créer des pages qui entreraient en collision avec des blogs 2026 déjà publiés) — à traiter avant toute exécution des versions "nouvelle page" de ces deux anciens briefs.

---

## Run 2026-10-02 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 4e run consécutif)
- **Pass 1** : sitemaps re-fetchés (thematic = 80 URLs, 10 thèmes × 8 marchés incl. pt ; reviews = 14 cartes en/fr listées ; blog = 26 sujets × 5 langues). Les 25 buyer queries restent couvertes ou déjà en file. Aucune query sans slug.
- **Pass 2** : cryptocardindex.com → WebSearch ne remonte aucun guide dédié (index de filtrage, déjà jugé thin). Koinly → « crypto debit cards tax » (versions de/da) = déjà couvert par notre cluster fiscal briefé (DE/UK/BE/FR). Aucun gap neuf.
- **Pass 3** : rien de nouveau ; reformats BTC-cashback et cashback-sans-staking déjà briefés (09-25 BRIEF 2/3).
- **Gate** : créer une page maintenant = volume/doublon → refusé. 
- **Note** : le fetch de sitemap-blog (/en/) a listé 2 slugs en français (`carte-crypto-plafonds-limites-guide-complet`, `declarer-cashback-crypto-impots-guide-complet`) sous /en/blog/ → à vérifier (mauvaise locale/hreflang ?).
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (gap neuf confirmé, jamais exécuté), puis exécuter les reformats BRIEF 2/3.

---

## Run 2026-10-09 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 5e run consécutif)
- **Pass 1** : sitemaps re-fetchés (thematic tronqué après `de/krypto-karte-ohne-kyc` ; blog ~26 sujets ; reviews 14 cartes × 5 langues). Les 25 buyer queries restent couvertes ou déjà en file (sans-KYC = thématique existant `*/carte-crypto-sans-kyc`, `crypto-card-no-kyc`). Aucune query sans slug.
- **Pass 2** : cryptocardindex.com → aucun guide dédié remonté (annuaires tiers/Product Hunt seulement). Koinly → `/blog/crypto-debit-cards-tax/` (+ da/de) = fiscalité des cartes, déjà couverte par notre cluster fiscal briefé (DE/UK/BE/FR, 09-04). Aucun gap neuf.
- **Pass 3** : rien de nouveau (reformats BTC-cashback et cashback-sans-staking déjà briefés 09-25 BRIEF 2/3).
- **Gate** : nouvelle page = volume/doublon → refusé, aucun brief ajouté.
- **Anomalie persistante** : slugs FR (`carte-crypto-plafonds-limites-guide-complet`, `declarer-cashback-crypto-impots-*`) sous /de /es /it /en/blog/ → à vérifier (slug non localisé / hreflang).
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (jamais exécuté), puis reformats BRIEF 2/3.

---

## Run 2026-10-16 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 6e run consécutif)
- **Pass 1** : sitemaps re-fetchés (thematic tronqué après `de/krypto-karte-ohne-kyc` ; blog 14 sujets visibles × 5-6 langues). Les 25 buyer queries restent couvertes ou déjà en file. Aucune query sans slug. « Which crypto cards work in the UK ? » = partielle (seulement `/en/crypto-cards-europe`) mais déjà briefée en file (`/en/crypto-cards-uk`, plus haut) → rien à ajouter.
- **Pass 2** : cryptocardindex.com → WebSearch ne remonte que des annuaires tiers (hunted.space, peerlist), aucun guide dédié. Koinly → `/blog/crypto-debit-cards-tax/` (+ da/de) = fiscalité, déjà couverte par notre cluster fiscal briefé (09-04). Aucun gap neuf.
- **Pass 3** : rien de nouveau (reformats BTC-cashback et sans-staking déjà briefés 09-25 BRIEF 2/3).
- **Gate** : nouvelle page = volume/doublon → refusé.
- **Anomalie persistante** : slugs FR (`carte-crypto-plafonds-limites-guide-complet`, `declarer-cashback-crypto-impots-guide-complet`) sous /de /es /it /en/blog/ → slug non localisé, à corriger (hreflang/SEO local).
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (jamais exécuté), puis reformats BRIEF 2/3.

---

## Run 2026-10-23 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 7e run consécutif)
- **Pass 1** : sitemaps re-fetchés (thematic tronqué après `de/krypto-karte-ohne-kyc` ; blog ~26 sujets × 5-6 langues ; reviews 14 cartes × 5 langues). Les 25 buyer queries restent couvertes ou déjà en file. Aucune query sans slug. UK « Which crypto cards work in the UK? » = partielle, déjà briefée (`/en/crypto-cards-uk`, run 07-23).
- **Pass 2** : cryptocardindex.com → WebSearch ne remonte que des annuaires tiers (hunted.space, peerlist), aucun guide dédié. Koinly → `/blog/crypto-debit-cards-tax/` (+ da/de) = fiscalité cartes, déjà couverte par notre cluster fiscal briefé. Aucun gap neuf.
- **Pass 3** : rien de nouveau (reformats BTC-cashback et cashback-sans-staking déjà briefés 09-25 BRIEF 2/3).
- **Gate** : nouvelle page = volume/doublon → refusé.
- **Anomalie persistante** : slugs FR (`carte-crypto-plafonds-limites-guide-complet`, `declarer-cashback-crypto-impots-guide-complet`) sous /de /es /it /en/blog/ → slug non localisé à corriger. Marché `pt` toujours absent d'`overview.md` (maj datée 2026-07-16, périmée).
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (jamais exécuté), puis reformats BRIEF 2/3.

---

## Run 2026-10-30 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 8e run consécutif)
- **Pass 1** : sitemaps re-fetchés (thematic 66 URLs listées, tronqué après `de/krypto-karte-ohne-kyc` ; blog ~14 sujets × 5-6 langues ; reviews 13 cartes × 5 langues, +pt thématiques/blog). Les 25 buyer queries restent couvertes ou déjà en file. UK = partielle, déjà briefée (`/en/crypto-cards-uk`). Aucune query sans slug.
- **Pass 2** : cryptocardindex.com → seulement annuaires tiers (Product Hunt, hunted.space, peerlist), pas de guide dédié. Koinly → blog général, rien de neuf sur les cartes (fiscalité cartes déjà couverte par le cluster fiscal briefé 09-04).
- **Pass 3** : rien de nouveau (reformats BTC-cashback / sans-staking déjà briefés 09-25 BRIEF 2/3).
- **Gate** : nouvelle page = volume/doublon → refusé.
- **Anomalies** : slugs FR (`carte-crypto-plafonds-limites-guide-complet`, `declarer-cashback-crypto-impots-guide-complet`) toujours non localisés sous /de /es /it /en/blog/ ; marché `pt` absent d'overview.md (maj 2026-07-16 périmée).
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (jamais exécuté), puis reformats BRIEF 2/3.

---

## Run 2026-11-06 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 9e run consécutif)
- **Pass 1** : ⚠ sitemaps NON re-fetchables ce run (proxy sandbox 403 sur topcryptocards.eu, curl local et cloud). Verdict repris du run 10-30 (25 buyer queries couvertes ou déjà en file) — non revérifié. À re-tester au prochain run avec accès web_fetch.
- **Pass 2** : cryptocardindex.com → seulement Product Hunt/hunted.space/peerlist (annuaires), aucun guide dédié. Koinly → `/blog/tags/crypto-cards/` + forum/feedback (cashback fiscal), rien de neuf vs cluster fiscal déjà briefé (09-04). Aucun gap neuf.
- **Pass 3** : rien de nouveau (reformats BTC-cashback / sans-staking déjà briefés 09-25 BRIEF 2/3).
- **Gate** : nouvelle page = volume/doublon → refusé.
- **Anomalies persistantes** : slugs FR non localisés sous /de /es /it /en/blog/ ; overview.md périmé (2026-07-16, pt absent).
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (jamais exécuté), puis reformats BRIEF 2/3.

---

## Run 2026-11-27 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 10e run consécutif)
- **Pass 1** : sitemaps live toujours bloqués (proxy 403, cloud + local). Vérif faite sur les sitemaps du repo `public/sitemap-*.xml` (2 204 URLs uniques ; thematic daté 2026-08-27, blog 2026-11-10). Les 25 buyer queries restent couvertes ou déjà en file. UK « Which crypto cards work in the UK? » = toujours partielle (`/en/crypto-cards-europe`, `/en/blog/binance-card-uk-availability-alternatives`, `/en/blog/crypto-card-cashback-tax-uk-2026`) — `/en/crypto-cards-uk` déjà briefé (07-23), non publié. `/de/bitpanda-karte-stufen` toujours absent.
- **Pass 2** : cryptocardindex.com → Product Hunt uniquement, aucun guide dédié. Koinly → `/blog/crypto-debit-cards-tax/` (+ja/da/de), déjà couvert par le cluster fiscal. Aucun gap neuf.
- **Pass 3 (signal cannibalisation, pas de brief)** : DE a 3 posts Netflix/Spotify (`krypto-karte-abos-netflix-spotify-2026` + `krypto-karte-streaming-abos-netflix-spotify` + `abonnements-zurueckerstattet-…`) et 2 posts Steuern (`krypto-cashback-steuern-deutschland-2026` vs `…-deutschland-oesterreich-2026`) → à consolider via A-refresh/dégraissage, pas de nouvelle page.
- **Gate** : nouvelle page = volume/doublon → refusé.
- **Anomalies persistantes** : slugs FR non localisés sous /de /es /it /en /at/blog/ ; overview.md périmé ; `public/sitemap-thematic.xml` non régénéré depuis 08-27.
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (jamais exécuté, 9 semaines), puis `/en/crypto-cards-uk`.

---

## Run 2026-12-04 (A8 content-gap) — AUCUN NOUVEAU BRIEF (saturation, 11e run consécutif)
- **Pass 1** : sitemaps live toujours non fetchés (curl local vide). Vérif sur `public/sitemap-*.xml` du repo (2 204 URLs uniques, inchangés depuis le run 11-27 ; blog daté 11-10, thematic 08-27). Les 25 buyer queries restent couvertes ou déjà en file. UK = toujours partielle, `/en/crypto-cards-uk` briefé (07-23) non publié. `/de/bitpanda-karte-stufen` toujours absent.
- **Pass 2** : cryptocardindex.com → Product Hunt uniquement, aucun guide dédié. Koinly → `/blog/crypto-debit-cards-tax/` (+ja/da/de), déjà couvert par le cluster fiscal (09-04). Voisins SERP (coingecko, coingape, defillama) : pages « méthodologie » → déjà couvertes (`/fr|en|de|be|at/methodologie|methodology|methodik`). Aucun gap neuf.
- **Pass 3 / demande GSC (live-gsc-insight-2026-11)** : grappe Krak déjà traitée (fiche+avis 6 langues, FAQ 9 Q/R, `kraken-alternativen`, drafts `seo/drafts/s-krak-vs-bank-n26-*`). « Krak vs Wise / Chase / HSBC » = demande faible (6-24 imp) et `en/blog/crypto-card-vs-traditional-bank-card-which-to-choose-2026` existe → enrichir ce post (section Krak vs Wise) plutôt que nouvelle page. Pas de brief.
- **Gate** : nouvelle page = volume/doublon → refusé. Cohérent avec la pause génération nouveaux articles (commit 44c03e4, core update).
- **Anomalies persistantes** : slugs FR non localisés sous /de /es /it /en /at/blog/ ; overview.md périmé (2026-07-16, pt absent) ; `public/sitemap-thematic.xml` non régénéré depuis 08-27.
- **Action n°1 cette semaine** : écrire 09-25 BRIEF 1 `/de/bitpanda-karte-stufen` (jamais exécuté, 10 semaines) — ou, si la pause post-core-update interdit toute nouvelle page, publier d'abord le draft Krak vs N26 (déjà rédigé, demande GSC n°1).
