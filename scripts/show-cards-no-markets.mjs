#!/usr/bin/env node
/**
 * show-cards-no-markets.mjs — lecture seule. Affiche les cartes dont `markets` est vide
 * (donc invisibles partout) avec leurs champs de disponibilité, pour décider :
 * masquage VOULU (discontinuée / hors Europe) vs trou de données (à republier).
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/show-cards-no-markets.mjs
 */
import { createClient } from '@supabase/supabase-js';
const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
(async () => {
  const { data, error } = await sb.from('cards')
    .select('id, name, issuer, status, available_france, available_eu, markets, virtual_only, market_restrictions, trust_score, affiliate_link');
  if (error) { console.error('✗', error.message); process.exit(1); }
  const empty = data.filter(c => !Array.isArray(c.markets) || c.markets.length === 0);
  console.log(`\n${empty.length} carte(s) avec markets vide (invisibles partout) :\n`);
  for (const c of empty) {
    console.log(`• ${c.id}  [${c.name} / ${c.issuer}]`);
    console.log(`    status=${c.status ?? '—'}  available_france=${c.available_france}  available_eu=${c.available_eu}  virtual_only=${c.virtual_only}  trust=${c.trust_score ?? '—'}`);
    console.log(`    market_restrictions=${JSON.stringify(c.market_restrictions) || '—'}  affiliate=${c.affiliate_link ? 'oui' : 'NON'}`);
  }
  // Pour comparaison : combien de cartes au total ont un markets non vide
  const ok = data.length - empty.length;
  console.log(`\n(${ok}/${data.length} cartes ont un markets rempli.)`);
})();
