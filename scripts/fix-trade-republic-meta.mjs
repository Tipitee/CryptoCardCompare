#!/usr/bin/env node
/**
 * fix-trade-republic-meta.mjs — corrige l'erreur factuelle « crypto cashback » dans la
 * meta EN de la Trade Republic Card. TR verse 1 % de « Saveback » réinvesti en ACTIONS/ETF,
 * pas en crypto (la meta DE est déjà correcte : « Cashback in Aktien & ETFs »).
 * Signale toute autre langue TR contenant encore « crypto » (hors contexte légitime).
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/fix-trade-republic-meta.mjs --dry-run
 *   ... node scripts/fix-trade-republic-meta.mjs --apply
 */
import { createClient } from '@supabase/supabase-js';
const sb = createClient(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY);
const APPLY = process.argv.includes('--apply');
const CARD = 'trade-republic-card';

// Réécritures explicites par langue (seule l'EN est fausse aujourd'hui).
const OVERRIDES = {
  en: {
    meta_title: 'Trade Republic Card Review 2026 – Free Visa, 1% ETF Saveback',
    meta_description: 'Trade Republic Card 2026: €0/year, 1% Saveback invested in stocks & ETFs (not crypto), no staking. Is this free broker Visa worth it? Full expert review.',
  },
};

(async () => {
  const { data, error } = await sb.from('card_articles').select('id, lang, meta_title, meta_description').eq('card_id', CARD);
  if (error) { console.error('✗', error.message); process.exit(1); }
  console.log(`\n${APPLY ? '=== APPLICATION ===' : '=== DRY-RUN ==='}\n`);
  for (const a of data) {
    const ov = OVERRIDES[a.lang];
    if (ov) {
      console.log(`[${a.lang}] title: ${a.meta_title}\n       → ${ov.meta_title}`);
      console.log(`[${a.lang}] desc : ${a.meta_description}\n       → ${ov.meta_description}`);
      if (APPLY) {
        const { error: e } = await sb.from('card_articles').update(ov).eq('id', a.id);
        console.log(e ? `  ✗ ${e.message}` : `  ✓ écrit (${ov.meta_description.length} car.)`);
      }
    } else if (/\bcrypto\b/i.test(`${a.meta_title} ${a.meta_description}`)) {
      console.log(`⚠ [${a.lang}] contient encore « crypto » (pas d'override défini) :`);
      console.log(`   title: ${a.meta_title}\n   desc : ${a.meta_description}`);
    }
  }
  console.log('');
})();
