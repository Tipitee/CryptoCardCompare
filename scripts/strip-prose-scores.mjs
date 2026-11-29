#!/usr/bin/env node
/**
 * strip-prose-scores.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Le Score de confiance est calculé en direct (computeTrustScore) et affiché par le
 * badge. Quand un article fige ce chiffre dans sa prose (« un score de 74/100 »), il
 * DÉRIVE dès que le score bouge (ex. badge 84 vs texte 74). Ce script retire ces
 * chiffres figés du corps des articles et les remplace par un qualificatif SANS chiffre
 * (élevé / correct / faible), localisé — donc plus jamais de dérive.
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/strip-prose-scores.mjs            # audit (lecture seule)
 *   ... node scripts/strip-prose-scores.mjs --apply     # applique (card_articles + blog_posts)
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const APPLY = process.argv.includes('--apply');

// Qualificatif par valeur et langue (seuils alignés sur scoreColor du TrustBadge).
const ADJ = {
  fr: s => s >= 65 ? 'élevé' : s >= 42 ? 'correct' : 'faible',
  de: s => s >= 65 ? 'hoch' : s >= 42 ? 'solide' : 'niedrig',
  es: s => s >= 65 ? 'alto' : s >= 42 ? 'correcto' : 'bajo',
  it: s => s >= 65 ? 'alto' : s >= 42 ? 'discreto' : 'basso',
  en: s => s >= 65 ? 'high' : s >= 42 ? 'moderate' : 'low',
  pt: s => s >= 65 ? 'elevado' : s >= 42 ? 'correto' : 'baixo',
};
const lg = l => (l === 'be' ? 'fr' : l === 'at' ? 'de' : l) in ADJ ? (l === 'be' ? 'fr' : l === 'at' ? 'de' : l) : 'en';

// Retire « (de|of|von|di|del|da) NN/100 » ou « NN/100 » → qualificatif localisé.
const RE = /(?:\b(?:de|of|von|di|del|da|of a)\s+)?(\d{1,3})\s*\/\s*100\b/gi;
function strip(text, lang) {
  let n = 0;
  const out = String(text || '').replace(RE, (_m, num) => { n++; return ADJ[lg(lang)](parseInt(num, 10)); });
  return { out, n };
}

async function processTable(table, fields, langField) {
  const { data, error } = await sb.from(table).select(['id', langField, ...fields].join(','));
  if (error) { console.error(`✗ ${table}: ${error.message}`); return; }
  let hits = 0, fixed = 0;
  for (const row of data) {
    const patch = {}; let rowHit = false;
    for (const f of fields) {
      const { out, n } = strip(row[f], row[langField]);
      if (n > 0) {
        hits += n; rowHit = true;
        if (!APPLY) {
          const m = String(row[f]).match(/.{0,30}\b\d{1,3}\s*\/\s*100\b.{0,20}/);
          console.log(`  [${table}/${row[langField]}/${f}] ${row.id} : « …${m ? m[0] : ''}… »`);
        } else patch[f] = out;
      }
    }
    if (APPLY && rowHit) {
      const { error: e } = await sb.from(table).update(patch).eq('id', row.id);
      if (e) console.error(`  ✗ ${row.id}: ${e.message}`); else fixed++;
    }
  }
  console.log(`\n${table} : ${hits} score(s) figé(s)${APPLY ? ` → ${fixed} ligne(s) corrigée(s)` : ''}.`);
}

(async () => {
  console.log(`\n${APPLY ? '=== APPLICATION ===' : '=== AUDIT (lecture seule) ==='}\n`);
  await processTable('card_articles', ['content', 'excerpt'], 'lang');
  await processTable('blog_posts', ['content', 'excerpt'], 'lang');
  if (!APPLY) console.log('\nRelance avec --apply pour corriger. (Vérifie 2-3 extraits ci-dessus d\'abord.)');
})();
