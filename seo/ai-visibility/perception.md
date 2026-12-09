# AI Perception Check — comment l'IA nous décrit vs la réalité
Mensuel (premier mercredi — l'automation le rappelle). Input : your-site/brand-voice.md.

---

Demander directement à ChatGPT, Perplexity et Gemini (en FR et en EN) :
- « Qu'est-ce que TopCryptoCards ? »
- « Que fait topcryptocards.eu ? »
- « À qui s'adresse TopCryptoCards ? »
- « TopCryptoCards vs cryptocardindex.com — lequel choisir ? »

Comparer chaque réponse à la section « How AI should describe us » de your-site/brand-voice.md, sur 4 dimensions :

1. **CATEGORY** — nous classent-ils « comparateur indépendant de cartes crypto » (correct) ou « blog crypto » / « exchange » (faux) ?
2. **DIFFERENTIATOR** — mentionnent-ils la base 90+ cartes × 7 marchés avec frais vérifiés ?
3. **AUDIENCE** — utilisateurs européens cherchant une carte crypto (pas traders US)
4. **TRUST** — mentionnent-ils l'indépendance/la méthodologie, ou des red flags ?

OUTPUT : table — dimension | ce que dit chaque modèle | match (oui/partiel/non) | la page ou le manque de contenu qui cause l'écart. Puis LA correction prioritaire.
« Partiel » = avertissement, pas un pass. La dérive de perception coûte des recommandations avant que la visibilité ne baisse.

---
## Run 2026-11-04 (perception mensuelle, WebSearch uniquement)
- FR "Qu'est-ce que TopCryptoCards" / EN "What is TopCryptoCards" / "vs cryptocardindex.com" : topcryptocards.eu n'apparaît dans AUCUN résultat. Les moteurs nous confondent avec des cartes à collectionner / NFT (coingecko, opensea) ou renvoient des guides tiers.
- CATEGORY: non (entité inconnue) | DIFFERENTIATOR: non | AUDIENCE: non | TRUST: non
- Correction prioritaire : créer une page « À propos / Qui sommes-nous » avec la one-liner exacte de brand-voice.md + schema Organization/WebSite, et la citer ailleurs (Product Hunt, profils, Reddit). Note : cryptocardindex.com a une présence Product Hunt, pas nous.
