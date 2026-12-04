#!/usr/bin/env node
/**
 * strip-meta-scores.mjs — retire les scores de confiance FIGÉS des metas de card_articles.
 * ─────────────────────────────────────────────────────────────────────────────
 * Le score de confiance est calculé en direct (computeTrustScore). Quand une
 * meta_description le fige (« …score de confiance de 74/100 »), elle dérive dès que
 * le score bouge. strip-prose-scores ne traitait que content/excerpt ; ici on couvre
 * meta_title + meta_description. Les metas sont du TEXTE BRUT (pas de HTML), donc on
 * consomme le connecteur (« de/of/von… ») + le score → qualificatif localisé propre.
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/strip-meta-scores.mjs --show      # voir le texte réel
 *   ... node scripts/strip-meta-scores.mjs --dry-run   # aperçu des remplacements
 *   ... node scripts/strip-meta-scores.mjs --apply     # écrit
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const SHOW = process.argv.includes('--show');
const APPLY = process.argv.includes('--apply');
const DRY = !SHOW && !APPLY;

const ADJ = {
  fr: s => s >= 65 ? 'élevé' : s >= 42 ? 'correct' : 'faible',
  de: s => s >= 65 ? 'hoch' : s >= 42 ? 'solide' : 'niedrig',
  es: s => s >= 65 ? 'alto' : s >= 42 ? 'correcto' : 'bajo',
  it: s => s >= 65 ? 'alto' : s >= 42 ? 'discreto' : 'basso',
  en: s => s >= 65 ? 'high' : s >= 42 ? 'moderate' : 'low',
  pt: s => s >= 65 ? 'elevado' : s >= 42 ? 'correto' : 'baixo',
};
const lg = l => { const k = l === 'be' ? 'fr' : l === 'at' ? 'de' : l; return k in ADJ ? k : 'en'; };

// « (connecteur )NN/100 » et formes écrites sans ambiguïté « NN von/su/sobre 100 (Punkten…) ».
const WS = '[\\s\\u00a0\\u202f]*';
const SLASH = new RegExp(`(?:\\b(?:de|du|of|of a|von|di|del|da|sobre|su)\\s+)?(\\d{1,3})${WS}/${WS}100\\b`, 'gi');
const WRITTEN = new RegExp(`(\\d{1,3})${WS}(?:von|su|sobre)${WS}100(?:${WS}(?:Punkten|Punkte|punti|puntos|puntos))?`, 'gi');

function strip(text, lang) {
  if (!text) return { out: text, n: 0 };
  let n = 0;
  const adj = ADJ[lg(lang)];
  let out = text.replace(SLASH, (_m, num) => { n++; return adj(parseInt(num, 10)); });
  out = out.replace(WRITTEN, (_m, num) => { n++; return adj(parseInt(num, 10)); });
  return { out, n };
}

(async () => {
  const { data, error } = await sb.from('card_articles').select('id, card_id, lang, meta_title, meta_description');
  if (error) { console.error('✗', error.message); process.exit(1); }
  console.log(`\n${SHOW ? '=== SHOW ===' : APPLY ? '=== APPLICATION ===' : '=== DRY-RUN ==='}  (${data.length} lignes)\n`);
  let rowsHit = 0, totalRepl = 0;
  for (const row of data) {
    const mt = strip(row.meta_title, row.lang);
    const md = strip(row.meta_description, row.lang);
    const n = mt.n + md.n;
    if (!n) continue;
    rowsHit++; totalRepl += n;
    if (SHOW) {
      console.log(`[${row.card_id}/${row.lang}]`);
      if (mt.n) console.log(`  title : ${row.meta_title}\n        → ${mt.out}`);
      if (md.n) console.log(`  desc  : ${row.meta_description}\n        → ${md.out}`);
      continue;
    }
    if (DRY) { console.log(`• [${row.card_id}/${row.lang}] ${n} score(s) figé(s) retiré(s)`); continue; }
    const patch = {};
    if (mt.n) patch.meta_title = mt.out;
    if (md.n) patch.meta_description = md.out;
    const { error: e } = await sb.from('card_articles').update(patch).eq('id', row.id);
    console.log(e ? `✗ [${row.card_id}/${row.lang}] ${e.message}` : `✓ [${row.card_id}/${row.lang}] ${n} retiré(s)`);
  }
  console.log(`\n${rowsHit} ligne(s), ${totalRepl} score(s) figé(s)${APPLY ? ' corrigés' : ''}.`);
  if (DRY) console.log('Lance --show pour voir le texte, puis --apply pour écrire.');
})();
