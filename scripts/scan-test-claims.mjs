#!/usr/bin/env node
/**
 * scan-test-claims.mjs — LECTURE SEULE. Débusque les revendications de « test en main »
 * (fausses, car le site ne teste pas physiquement les cartes) dans le contenu Supabase :
 * card_articles + blog_posts (content, excerpt, meta_title, meta_description).
 *
 * Ne modifie rien. Exclut l'idiome allemand « im Test / Vollständiger Test / Test 2026 /
 * Erfahrungen & Test » (= « avis », conservé, décision a) et les faux positifs du type
 * « approuvé / aprobado / approvato » (grâce aux limites de mots).
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/scan-test-claims.mjs
 */
import { createClient } from '@supabase/supabase-js';
const sb = createClient(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY);

// Revendications explicites (verbe/possessif), multi-langues. \b évite « aprobado », « attestato »…
const CLAIM = new RegExp([
  'tested by', 'we tested', 'we[ -]put[ -]the[ -]card', 'hands[- ]on', 'our (complete |full )?test\\b', 'field[- ]tested', 'test[- ]drive',
  'notre test\\b', 'notre rédaction a test', 'nous avons test', 'notre équipe a test', 'test(é|ée|és|ées) par', 'testé en main', 'pris en main',
  'getestet', 'praxistest', // verbe DE (le nom « Test » idiome est gardé)
  'nuestro test\\b', 'hemos probado', 'puesto a prueba', 'probad[oa]s? por (nuestro|el equipo|nosotros)',
  'nostro test\\b', 'abbiamo testato', 'messo alla prova', 'testato da (noi|nostro)', 'provat[oi] (da noi|in prima persona)',
  'o nosso teste', 'test[aá]mos', 'testad[oa]s? pela nossa', 'posto à prova', 'experiment[aá]mos',
].join('|'), 'i');

const FIELDS = ['meta_title', 'meta_description', 'excerpt', 'content'];
function hits(row, tag) {
  const out = [];
  for (const f of FIELDS) {
    const v = row[f]; if (!v) continue;
    const m = String(v).match(CLAIM);
    if (m) { const i = String(v).indexOf(m[0]); out.push(`${f}: …${String(v).slice(Math.max(0, i - 35), i + m[0].length + 25).replace(/\s+/g, ' ')}…`); }
  }
  if (out.length) { console.log(`\n[${tag}]`); out.forEach(s => console.log('  ' + s)); }
  return out.length;
}

(async () => {
  let total = 0;
  const ca = await sb.from('card_articles').select('card_id, lang, meta_title, meta_description, excerpt, content');
  if (ca.error) console.error('✗ card_articles:', ca.error.message);
  else { console.log(`\n===== card_articles (${ca.data.length}) =====`); for (const r of ca.data) total += hits(r, `${r.card_id}/${r.lang}`) ? 1 : 0; }

  const bp = await sb.from('blog_posts').select('slug, lang, meta_title, meta_description, excerpt, content');
  if (bp.error) console.error('✗ blog_posts:', bp.error.message);
  else { console.log(`\n===== blog_posts (${bp.data.length}) =====`); for (const r of bp.data) total += hits(r, `${r.lang}/${r.slug}`) ? 1 : 0; }

  console.log(`\n${total} ligne(s) avec une revendication de test. (lecture seule — rien modifié.)`);
})();
