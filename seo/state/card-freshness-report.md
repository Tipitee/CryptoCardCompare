# A13 — Fraîcheur cartes — 2026-12-05
Lot (8) : Ether.Fi Cash, Revolut Metal, Young Platform, Trade Republic, Bit2Me, Coinbase, Gnosis Pay, Wirex. Écarts : 3 CHANGÉ/ARRÊTÉ (JSON : 1 high, 2 medium), 4 INCERTAIN, 4 OK.
Fiches live lues le 05/12 (rendu navigateur) : /en/cards/{ether-fi-cash, revolut-metal, coinbase-card, wirex-standard, wirex-elite, gnosis-pay-card, trade-republic-card, bit2me-card}, /it/carte/young-platform-card.

| carte | champ | fiche live dit (05/12) | réalité (source, date) | statut | marché |
|---|---|---|---|---|---|
| Gnosis Pay Card | status / cashback | active ; 1 % base, 5 % premium GNO ; staking 1 € | Cartes grand public coupées le 20/12/2026 23:59 UTC ; cashback GNO terminé le 30/09/2026 (cryptobriefing 24/09/2026, avis aux porteurs du 21/09) | ARRÊTÉ (high) | tous |
| Young Platform Card | status | « carta dismessa » (bandeau discontinued) | Carte active, commandable dans l'app (section Cash), cashback YNG jusqu'à 3,6 % (Club Platinum), réservée aux résidents IT (support.youngplatform.com, consulté 05/12) | CHANGÉ (medium) | IT |
| Revolut Metal | annual_fees | 204 € (16,99 €/mois) ; prose : 179,88 € | revolut.com/metal 12/2026 : FR 18,99 €/mois (227,88 €/an), BE/AT 17,99 €, DE/ES/IT 15,99 € | CHANGÉ (medium) | par marché |
| Revolut Metal | cashback | 0,1-1 % | non revérifié (RevPoints) | INCERTAIN | — |
| Coinbase Card | status | « no longer available » (discontinued) ; 0 % UE/UK | Aucune annonce d'arrêt UE/UK trouvée (recherche 05/12) ; dernier constat : physique suspendue (08/2026) | INCERTAIN | UE/UK |
| Wirex Standard / Elite | status | discontinued (global) | Volet crypto fermé EEE 30/06/2026 ; UK encore servi selon cryptoslate (08/2026), non revérifié | OK EEE / INCERTAIN | UK seul |
| Ether.fi Cash | cashback | 2 % / 3 %, 0 €, sans staking | CGU cashback MAJ 18/09/2026 : taux variables selon région et niveau d'adhésion, non publiés (etherfi.gitbook.io) | INCERTAIN | tous |
| Trade Republic Card | cashback | 1 % / 1 %, 0 € | Saveback 1 % maintenu ; arrêt au 31/12/2026 seulement LU et SI (broker-test.at, MAJ 02/12/2026) | OK (à surveiller) | marchés site |
| Bit2Me Card | cashback / frais / réseau | 2 % / 7 %, 0 €, Mastercard | « up to 7 % », 0 € de maintenance, Mastercard, virtuelle instantanée (bit2me.com/suite/card, 05/12) ; base 2 % non confirmée | OK | EEE |

## À corriger cette semaine
1. Gnosis Pay Card — status → discontinued, cashback 0 (HAUTE : arrêt dans 15 jours, encore « 1 % cashback » en title + recommandée partout).
2. Young Platform Card — status discontinued → active (marché IT uniquement) ; la fiche IT affiche à tort « dismessa ».
3. Revolut Metal — annual_fees : valeur unique 204 € fausse pour tous les marchés ; proposé 227,88 € (FR) + note par marché ; corriger la prose figée « 179,88 € ».
Bug gabarit (récurrent) : prose « up to 500 % / 700 % / 300 % / 100 % / 360 % » sur Gnosis, Bit2Me, Ether.fi, Trade Republic, Young Platform = erreur d'unité (×100), cf. Brighty 28/11.

## Dérive llms-full.txt (GEO)
Gnosis Pay cité « Best without staking / Best self-custody » et dans les best options FR/BE/DE/PT → à retirer ; Young Platform recommandé pour l'Italie (cohérent avec la réalité, mais contredit la fiche live) ; Coinbase et Wirex listés parmi les options FCA UK ; Revolut Metal « €13.99/month » en FAQ vs €203.88 en table.

## Action prioritaire (<4 h)
Passer Gnosis Pay Card en discontinued (JSON) et la retirer des recommandations/llms-full.txt avant la coupure du 20/12/2026.
Lecture seule : aucune écriture en base.
