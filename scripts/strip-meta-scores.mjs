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

// « (connecteur )NN/100 » et formes écrites « NN von/su/sobre 100 (Punkten…) ».
const WS = '[\\s\\u00a0\\u202f]*';
const SLASH = new RegExp(`(?:\\b(?:de|du|of|of a|von|di|del|da|sobre|su)\\s+)?(\\d{1,3})${WS}/${WS}100\\b`, 'gi');
const WRITTEN = new RegExp(`(\\d{1,3})${WS}(?:von|su|sobre)${WS}100(?:${WS}(?:Punkten|Punkte|punti|puntos))?`, 'gi');

// Plages (tournure prépositionnelle) pour les langues où l'adjectif se place AVANT le nom
// et casse la grammaire si inséré en plein milieu (EN, DE).
const RANGE_EN = s => s >= 65 ? 'high' : s >= 42 ? 'moderate' : 'low';
const RANGE_DE = s => s >= 65 ? 'hohen' : s >= 42 ? 'soliden' : 'niedrigen';

// EN : réécrit la clause « trust/confidence score » pour qu'elle reste grammaticale.
function stripEN(text) {
  let n = 0; const c = () => { n++; };
  let t = text;
  // « a/the (very) low|moderate|high NN/100 trust score » → on retire juste le chiffre
  t = t.replace(/\b(a |an |the )?((?:very |notably )?(?:low|moderate|high))\s+(\d{1,3})\s*\/\s*100\s+(trust|confidence)\s+score/gi,
    (_m, art, adj, _num, kind) => { c(); return `${art || ''}${adj} ${kind} score`; });
  // « trust/confidence score (of just) NN/100 » → « … score in the low/moderate/high range »
  t = t.replace(/\b(trust|confidence)\s+score\b[:\s]+(?:of\s+)?(?:just\s+|only\s+)?(\d{1,3})\s*\/\s*100/gi,
    (_m, kind, num) => { c(); return `${kind} score in the ${RANGE_EN(+num)} range`; });
  // « NN/100 trust score » (chiffre avant le nom) → « low/moderate/high trust score »
  t = t.replace(/\b(\d{1,3})\s*\/\s*100\s+(trust|confidence)\s+score/gi,
    (_m, num, kind) => { c(); return `${RANGE_EN(+num)} ${kind} score`; });
  // filet de sécurité
  t = t.replace(/\b(\d{1,3})\s*\/\s*100\b/g, (_m, num) => { c(); return `in the ${RANGE_EN(+num)} range`; });
  return { out: t, n };
}

// DE : tournure « im niedrigen/soliden/hohen Bereich » (évite l'accord d'adjectif).
function stripDE(text) {
  let n = 0; const c = () => { n++; };
  let t = text.replace(/\b(Vertrauens-?[Ss]core|Trust-?[Ss]core|Vertrauenswert|Vertrauensindex)\b\s*(?:[:–-]\s*)?(?:von\s+)?(?:nur\s+)?(\d{1,3})\s*\/\s*100(?:\s*Punkten?)?/gi,
    (_m, noun, num) => { c(); return `${noun} im ${RANGE_DE(+num)} Bereich`; });
  t = t.replace(/\b(\d{1,3})\s*\/\s*100(?:\s*Punkten?)?/g, (_m, num) => { c(); return `im ${RANGE_DE(+num)} Bereich`; });
  return { out: t, n };
}

function strip(text, lang) {
  if (!text) return { out: text, n: 0 };
  const k = lg(lang);
  if (k === 'en') return stripEN(text);
  if (k === 'de') return stripDE(text);
  // fr/es/it/pt : l'adjectif après le nom tombe juste (« score de confiance faible »).
  let n = 0; const adj = ADJ[k];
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
