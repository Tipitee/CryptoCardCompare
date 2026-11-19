#!/usr/bin/env node
/**
 * audit-card-meta.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Détecte les EXAGÉRATIONS de cashback dans les articles de fiches (table
 * card_articles) : un % cité dans meta_title / meta_description / excerpt / content
 * qui dépasse nettement le cashback RÉEL de la carte (table cards). Ex. : la fiche
 * Krak affiche « up to 100% crypto cashback » alors que la carte verse 1%.
 *
 * Exclut les usages légitimes de « 100% » (perks d'abonnement Netflix/Spotify,
 * cold storage, remboursement) via une liste de mots voisins.
 *
 * Chargement .env :
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/audit-card-meta.mjs
 *
 * Options :
 *   (défaut)        rapport seul (lecture seule)
 *   --apply-fixes   applique les corrections définies dans FIXES (meta_description honnête)
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const APPLY = process.argv.includes('--apply-fixes');

// Mots voisins qui rendent un « 100% » légitime (pas un taux de cashback global).
const LEGIT = /(netflix|spotify|amazon|playstation|disney|prime|abonnement|subscription|abo|suscripci|abbonament|subscri[çc]|cold storage|stockage|rembours|reimburs|rebate|réserve|reserve|assurance|insurance|en crypto|in crypto|en cripto|in krypto|paid in|versé en|pago en)/i;

// Corrections honnêtes (meta_description) — appliquées avec --apply-fixes.
// Krak = 1% cashback réel (base & premium), Visa gratuite, sans staking, Kraken régulé.
const FIXES = {
  'kraken-krak-card': {
    fr: 'Krak Card de Kraken : Visa gratuite, 1% de cashback crypto, sans staking, émetteur régulé. Dispo en France et UE. Avis 2026 honnête : frais, limites, verdict.',
    de: 'Krak Card von Kraken: kostenlose Visa, 1% Krypto-Cashback, kein Staking, regulierter Anbieter. In DE & EU verfügbar. Ehrlicher Test 2026: Gebühren, Limits, Fazit.',
    es: 'Krak Card de Kraken: Visa gratis, 1% cashback crypto, sin staking, emisor regulado. Disponible en España y UE. Opinión 2026 honesta: comisiones, límites, veredicto.',
    it: 'Krak Card di Kraken: Visa gratuita, 1% cashback crypto, senza staking, emittente regolamentato. In IT e UE. Recensione 2026 onesta: costi, limiti, verdetto.',
    en: 'Krak Card by Kraken: free Visa, 1% crypto cashback, no staking, regulated issuer. Available in the UK & EU. Our honest 2026 review of fees, limits and verdict.',
    pt: 'Krak Card da Kraken: Visa gratuito, 1% cashback crypto, sem staking, emissor regulado. Disponível em PT e UE. Análise 2026 honesta: taxas, limites e veredicto.',
  },
};

// Extrait les pourcentages d'un texte (ex. "100%", "20 %", "1.5%").
function pcts(text) {
  return [...String(text || '').matchAll(/(\d+(?:[.,]\d+)?)\s*%/g)]
    .map(m => ({ n: parseFloat(m[1].replace(',', '.')), at: m.index }));
}
function snippetAround(text, at, w = 60) {
  const s = String(text || '');
  return s.slice(Math.max(0, at - w), at + w).replace(/\s+/g, ' ').trim();
}

(async () => {
  // Cashback réel par carte
  const { data: cards, error: ce } = await sb.from('cards').select('id, name, cashback_base, cashback_premium');
  if (ce) { console.error('✗ cards:', ce.message); process.exit(1); }
  const realMax = Object.fromEntries(cards.map(c => [c.id, Math.max(c.cashback_base || 0, c.cashback_premium || 0)]));
  const nameOf = Object.fromEntries(cards.map(c => [c.id, c.name]));

  const { data: arts, error: ae } = await sb.from('card_articles')
    .select('card_id, lang, meta_title, meta_description, excerpt, content');
  if (ae) { console.error('✗ card_articles:', ae.message); process.exit(1); }

  const flags = [];
  for (const a of arts) {
    const max = realMax[a.card_id] ?? 0;
    for (const field of ['meta_title', 'meta_description', 'excerpt', 'content']) {
      const text = a[field]; if (!text) continue;
      for (const { n, at } of pcts(text)) {
        // Exagération = un % qui dépasse largement le cashback réel, hors contexte légitime.
        const overstated = n >= 10 && n > max * 1.5 + 2;
        if (!overstated) continue;
        const near = text.slice(Math.max(0, at - 40), at + 40);
        if (LEGIT.test(near)) continue;               // perk / crypto-denomination → OK
        flags.push({ card: a.card_id, lang: a.lang, field, n, max, snippet: snippetAround(text, at) });
      }
    }
  }

  console.log(`\n${arts.length} articles · ${cards.length} cartes.`);
  console.log(`\n🟥 EXAGÉRATIONS DÉTECTÉES : ${flags.length}`);
  // Grouper par carte
  const byCard = {};
  for (const f of flags) (byCard[f.card] ??= []).push(f);
  for (const [card, fs] of Object.entries(byCard).sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n• ${card} (${nameOf[card] ?? '?'}) — réel max ${fs[0].max}% — ${fs.length} alerte(s)`);
    for (const f of fs.slice(0, 8)) console.log(`   [${f.lang}/${f.field}] ${f.n}% : « …${f.snippet}… »`);
  }

  if (APPLY) {
    console.log(`\n=== APPLICATION DES CORRECTIONS (meta_description) ===`);
    let n = 0;
    for (const [card, langs] of Object.entries(FIXES)) {
      for (const [lang, md] of Object.entries(langs)) {
        const { error } = await sb.from('card_articles').update({ meta_description: md }).eq('card_id', card).eq('lang', lang);
        if (error) { console.error(`   ✗ ${card}/${lang}: ${error.message}`); continue; }
        console.log(`   ✓ ${card}/${lang} meta_description corrigée`);
        n++;
      }
    }
    console.log(`\n${n} meta_description corrigée(s). ⚠️ Le CONTENU (corps) reste à revoir pour les cartes ci-dessus (régénérer l'article honnêtement).`);
  } else {
    console.log(`\nLecture seule. Pour corriger les meta_description (FIXES, ex. Krak) : --apply-fixes`);
    console.log(`Le corps des articles exagérés doit être revu/régénéré à la main (le script ne réécrit pas le contenu).`);
  }
})();
