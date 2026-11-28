# Insight GSC live (Supermetrics, 90 j) — nov. 2026

> Tiré d'un pull live pendant l'essai Supermetrics. **Les agents restent sur CSV gratuit**
> (`seo/gsc-data/`, export Search Analytics for Sheets) — ce fichier n'est qu'un instantané
> d'opportunités, pas une dépendance. Tout est supprimé (0 clic) à cause du core update : à
> activer **quand la reprise arrive**, mais la demande et les positions sont déjà là.

## 🥇 LA poche n°1 : grappe Krak / Kraken (énorme demande de marque, positions proches page 1)
Des dizaines de requêtes, souvent **position 5-12** (donc quasi page 1) :
- Marque/produit : `krak card` (65 imp), `krak card debit card` (131), `kraken card crypto debit card` (67),
  `kraken physical card` (34), `krak card visa debit card` (30), `krak card erfahrung` (DE, 55),
  `krak card test` (31, pos 12.9), `kraken card cashback` (23), `krakbacks` (15), `krak gebühren` (15).
- **Questions** (pos 5-9, intention forte, idéales en FAQ) : `is krak card free`, `is krak really free to use`,
  `does krak card work internationally`, `does the krak card have foreign transaction fees`,
  `how much cashback does the krak card give`, `how does krak make money if it's free`,
  `is krak worth it for someone who travels and holds crypto`, `ist die krak karte kostenlos` (DE),
  `hat die krak karte auslandsgebühren` (DE), `cuánto cashback ofrece la tarjeta krak` (ES).
- **Comparatifs cherchés** (pos 2-12) : `krak card vs chase card` (14, pos 2.6), `krak vs n26` (22, pos 16),
  `krak card vs hsbc card` (24, pos 7.4), `krak card vs wise card`, `krak card vs paypal card`,
  `krak card vs barclays card`, `kraken card vs krak card`, `krak vs wise` (6).

→ **Action (reprise)** : enrichir la **FAQ des pages Krak** (fiche + avis) avec ces questions mot-à-mot
(réponses honnêtes : 1% cashback, gratuit, frais de change, international), et créer les **comparatifs
réels** demandés : Krak vs N26 (draft déjà fait), + Krak vs Wise, Krak vs Chase/HSBC (cartes banque →
article de blog type « carte crypto vs banque », pas ComparisonPage). C'est la plus grosse demande,
déjà quasi page 1.

## Autres poches notables
- `bleap alternatives` : **1371 imp, pos 2,86, 0 clic** → AI Overview probable (à vérifier ; sinon hors contrôle).
- `bybit cashback` (115, pos 34) · `crypto cashback` (105, pos 64) · `crypto card for travel` (170, pos 59)
  · `gnosis pay` (55, pos 25) · `coinbase cashback` (20, pos 34) · `corporate travel crypto card` (32, pos 73).
  → money pages à renforcer quand la reprise s'amorce (contenu + maillage + autorité).
- Longue traîne « stablecoin card for digital nomads / cross-border / latam » (pos 5-9) : angle nomade/stablecoin
  déjà couvert, à consolider.

## Rappel data gratuite (durable)
Agents = `seo/gsc-data/queries.csv` + `pages.csv` (en-têtes export GSC standard). Refresh gratuit :
Google Sheets → add-on **Search Analytics for Sheets** → group by Query puis Page → export CSV → écraser
les fichiers → lancer `/striking` `/decay` `/report`. Supermetrics facultatif (confort pendant l'essai).
