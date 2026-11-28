#!/usr/bin/env node
/**
 * apply-krak-supabase.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Met à jour la fiche Krak en base pour refléter le cashback RÉEL (jusqu'à 2 % par
 * paliers, fin du 1 % promo au 31/03/2026) — côté Supabase, que le code ne couvre pas.
 *
 * Fait :
 *  1) cards (id kraken-krak-card) : cashback_base=1, cashback_premium=2 (+ cashback_no_staking=1 si la colonne existe)
 *  2) card_articles (6 langues) : meta_description honnête « jusqu'à 2 % par paliers »
 *
 * NE touche PAS au corps (content) ni à la FAQ : à appliquer à la main depuis le texte
 * de seo/drafts/krak-content-pack.md (prose = édition humaine plus sûre).
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/apply-krak-supabase.mjs --dry-run
 *   ... node scripts/apply-krak-supabase.mjs        # applique
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const DRY = process.argv.includes('--dry-run');
const CARD_ID = 'kraken-krak-card';

const META = {
  fr: "Krak Card (Kraken) : carte gratuite, cashback jusqu'à 2 % par paliers (crypto ou cash), sans staking. L'exchange le plus sûr depuis 2011. Dispo en France et UE.",
  de: "Krak Card (Kraken): kostenlose Karte, bis zu 2 % gestaffeltes Cashback (Krypto oder bar), ohne Staking. Sicherster Exchange seit 2011. In DE und EU verfügbar.",
  es: "Krak Card (Kraken): tarjeta gratuita, hasta 2 % de cashback por niveles (cripto o efectivo), sin staking. El exchange más seguro desde 2011. En España y UE.",
  it: "Krak Card (Kraken): carta gratuita, fino al 2 % di cashback a livelli (crypto o contanti), senza staking. L'exchange più sicuro dal 2011. In IT e UE.",
  en: "Krak Card (Kraken): free card, up to 2% tiered cashback (crypto or cash), no staking. Safest exchange since 2011. Available in the UK & EU.",
  pt: "Krak Card (Kraken): cartão grátis, até 2 % de cashback por níveis (cripto ou dinheiro), sem staking. Exchange mais seguro desde 2011. Em PT e UE.",
};

async function tryUpdate(table, patch, match, label) {
  if (DRY) { console.log(`• [dry] ${label}: ${JSON.stringify(patch)}`); return; }
  const { error } = await sb.from(table).update(patch).match(match);
  console.log(error ? `✗ ${label}: ${error.message}` : `✓ ${label}`);
}

(async () => {
  console.log(`\n${DRY ? '=== DRY-RUN ===' : '=== ÉCRITURE ==='}  carte ${CARD_ID}\n`);

  // 1) cashback réel (paliers). On tente chaque colonne séparément (tolérant au schéma).
  await tryUpdate('cards', { cashback_base: 1 }, { id: CARD_ID }, 'cards.cashback_base = 1');
  await tryUpdate('cards', { cashback_premium: 2 }, { id: CARD_ID }, 'cards.cashback_premium = 2');
  await tryUpdate('cards', { cashback_no_staking: 1 }, { id: CARD_ID }, 'cards.cashback_no_staking = 1 (si colonne existe)');

  // 2) meta_description honnête par langue
  for (const [lang, md] of Object.entries(META)) {
    await tryUpdate('card_articles', { meta_description: md }, { card_id: CARD_ID, lang }, `card_articles.meta_description [${lang}]`);
  }

  console.log(`\n${DRY ? 'Relance sans --dry-run pour appliquer.' : 'Fait.'} ⚠️ Corps + FAQ : à appliquer depuis seo/drafts/krak-content-pack.md. Puis commit/push (sitemaps/titres) + indexnow.`);
})();
