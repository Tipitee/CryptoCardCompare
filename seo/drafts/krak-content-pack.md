# Krak Card — pack contenu « solide, complet, à jour » (nov. 2026)

> Source : page officielle **krak.app** + support Kraken. Objectif : rendre TOUTES les
> surfaces Krak exactes et complètes. Les correctifs **code** (review 6 langues + hub FR/EN)
> sont faits et poussés. Ce pack couvre ce qui reste : **Supabase** (fiche carte) + **hub
> de/es/it/pt** + la **FAQ** à ajouter.

## Faits à jour (source de vérité)
- **Krak Debit Card** (produit pertinent EU/UK) : cashback **jusqu'à 2 %**, **par paliers**
  selon le solde (Assets on Platform cumulés Krak + Kraken + Kraken Pro). Démarre à **0 %**
  (palier d'entrée), 2 % seulement avec un solde élevé → **la plupart des utilisateurs : 0-1 %**.
- Versé en **crypto (BTC) ou en cash**. **Sans staking**, sans token propriétaire.
- **Aucun frais annuel/mensuel**. MAIS **des frais de change (FX) peuvent s'appliquer** (spread
  variable) selon la région — ne plus écrire « frais de change nuls ».
- Réseau : **Visa** (US, via Lead Bank) / **Mastercard** (UK selon sources) → « Visa/Mastercard selon le marché ».
- Dispo **UK/EEA + US**. Pas une banque, pas de garantie des dépôts.
- **Ancien « 1 % fixe » = promo de lancement, terminée le 31 mars 2026** (d'où la correction).
- ⚠️ Ne pas confondre avec la **Krak Credit Card** : jusqu'à **4 %**, **US uniquement, liste
  d'attente, pas encore dispo**, nécessite l'abonnement **Krakpass** (6,99 $/mois). À NE PAS
  présenter comme disponible en Europe.

## 1. Supabase — table `cards` (id `kraken-krak-card`)
Le titre de la fiche + le tri des money pages lisent `cashback_base` / `cashback_premium`.
Actuellement calés sur 1 %. À mettre :
- `cashback_base = 1` (taux représentatif réel, la plupart 0-1 %)
- `cashback_premium = 2` (palier max)
→ le titre affichera « …1% cashback » (honnête, taux courant) et le « up to 2% » vit dans le contenu.

## 2. Supabase — `card_articles` (card_id `kraken-krak-card`, 6 langues)
Remplacer la **section cashback** et la **meta_description** par les versions corrigées (déjà
rédigées dans `src/data/cardReviewsI18n.ts` — copier le texte de chaque langue), et **ajouter la
FAQ ci-dessous**. Retirer toute phrase « frais de change nuls / no FX fees ».

## 3. brandConfig.ts — hub de/es/it/pt (reste à corriger, même logique que FR/EN déjà fait)
Remplacer « 1% cashback » par « jusqu'à 2 % par paliers (crypto ou cash) » dans : `description`,
`intro`, la puce cons « cashback limité à 1% » → « par paliers : 0 % à l'entrée, 2 % si gros solde »,
et la réponse FAQ « cashback 1% ». (DE/ES/IT ont ces 4 champs ; PT si présent.)

## 4. FAQ à ajouter (questions réellement cherchées — cf. live-gsc-insight) — EN + FR
À coller dans la FAQ de la fiche (card_articles) et/ou de l'avis. Traduire en de/es/it/pt.

### EN
- **Is the Krak Card free?** Yes — no annual or monthly fee. Foreign-exchange fees may apply on
  spending in another currency (a variable spread), so check the in-app fee schedule.
- **How much cashback does the Krak Card give?** Up to 2%, in tiers based on your balance across
  Krak, Kraken and Kraken Pro. It starts at 0% and most users earn 0-1%; 2% needs a large balance.
  Paid in the crypto of your choice (BTC) or cash.
- **Does the Krak Card work internationally?** Yes, anywhere its card network (Visa/Mastercard) is
  accepted. A foreign-exchange spread may apply abroad.
- **Does the Krak Card have foreign transaction fees?** It can — a variable FX spread may apply by
  region. There is no annual fee. Confirm current fees in the app.
- **Krak Card vs Kraken Card — what's the difference?** None: "Krak" is Kraken's brand name for its
  card. They are the same product.
- **Is the Krak Card legit / safe?** It's from Kraken (Payward), operating since 2011 with no major
  hack and Proof-of-Reserves. It is not a bank; balances are not covered by a deposit-guarantee scheme.
- **How does Krak make money if the card is free?** Mainly via FX spreads, exchange trading fees and
  its broader ecosystem — not a monthly card fee.
- **Is Krak good for travelling / living between two countries?** It's convenient for spending crypto
  or cash abroad; factor in the FX spread and that it's not a full bank account.
- **Is there a 4% Krak card?** Yes, but that's the **Krak Credit Card**, US-only, on a waitlist, and
  it requires a paid Krakpass membership — not available in Europe.

### FR
- **La carte Krak est-elle gratuite ?** Oui — aucun frais annuel ni mensuel. Des frais de change
  peuvent s'appliquer sur les dépenses en devise étrangère (spread variable) ; vérifiez la grille dans l'app.
- **Combien rapporte le cashback de la carte Krak ?** Jusqu'à 2 %, par paliers selon votre solde
  (Krak + Kraken + Kraken Pro). Il démarre à 0 % et la plupart des utilisateurs touchent 0-1 % ; le 2 %
  exige un solde élevé. Versé en crypto (BTC) ou en cash.
- **La carte Krak fonctionne-t-elle à l'international ?** Oui, partout où son réseau (Visa/Mastercard)
  est accepté. Un spread de change peut s'appliquer à l'étranger.
- **La carte Krak a-t-elle des frais de change ?** Possible — un spread FX variable selon la région.
  Aucun frais annuel. Vérifiez les frais à jour dans l'app.
- **Krak Card vs Kraken Card, quelle différence ?** Aucune : « Krak » est le nom de marque de la carte
  Kraken. C'est le même produit.
- **La carte Krak est-elle fiable / sûre ?** Elle vient de Kraken (Payward), actif depuis 2011 sans
  hack majeur et avec Proof-of-Reserves. Ce n'est pas une banque ; pas de garantie des dépôts.
- **Comment Krak gagne-t-il de l'argent si la carte est gratuite ?** Surtout via les spreads de change,
  les frais de trading et son écosystème — pas via un abonnement carte.
- **Krak est-il bien pour voyager / vivre entre deux pays ?** Pratique pour dépenser crypto ou cash à
  l'étranger ; tenez compte du spread de change et du fait que ce n'est pas un compte bancaire complet.
- **Existe-t-il une carte Krak à 4 % ?** Oui, mais c'est la **Krak Credit Card**, réservée aux États-Unis,
  sur liste d'attente, avec abonnement Krakpass payant — non disponible en Europe.

## Déjà fait (code, poussé)
- Review Krak (cardReviews.ts FR + cardReviewsI18n de/es/it/en/pt) : taux → jusqu'à 2 % par paliers,
  FX honnête, note promo terminée + note credit card US, metas corrigées.
- Hub Krak FR + EN (brandConfig) : description/intro/cons/faq corrigés.
