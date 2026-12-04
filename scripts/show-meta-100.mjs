#!/usr/bin/env node
/**
 * show-meta-100.mjs — affiche (lecture seule) toutes les metas de card_articles
 * contenant « 100 % », pour classer : légitime (« 100 % gratuite/crypto ») vs
 * survalorisation cashback à corriger. Ne modifie rien.
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/show-meta-100.mjs
 */
import { createClient } from '@supabase/supabase-js';
const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const RE = /100\s*%/;
(async () => {
  const { data, error } = await sb.from('card_articles').select('card_id, lang, meta_title, meta_description');
  if (error) { console.error('✗', error.message); process.exit(1); }
  let i = 0;
  for (const a of data.sort((x, y) => (x.card_id + x.lang).localeCompare(y.card_id + y.lang))) {
    const t = a.meta_title || '', d = a.meta_description || '';
    if (!RE.test(t) && !RE.test(d)) continue;
    console.log(`\n[${++i}] ${a.card_id}/${a.lang}`);
    if (RE.test(t)) console.log(`  title: ${t}`);
    if (RE.test(d)) console.log(`  desc : ${d}`);
  }
  console.log(`\n${i} meta(s) contenant « 100 % ».`);
})();
