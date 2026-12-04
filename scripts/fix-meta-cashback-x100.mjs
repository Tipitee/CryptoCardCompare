#!/usr/bin/env node
/**
 * fix-meta-cashback-x100.mjs — corrige les cashback ×100 figés dans les metas de
 * card_articles (ex. « cashback base 100% », « jusqu'à 800% », « 1000% », « base 50% »).
 * Même bug que CryptoPage : la valeur affichée = taux réel × 100. On divise par 100.
 *
 * Sûr : ne touche QU'aux pourcentages ≥ 50 % situés dans un CONTEXTE cashback
 * (mot-clé cashback/base/Basis/WBT/interessi… dans une fenêtre de ±25 car.). Aucun
 * cashback réel n'atteint 50 %, donc les taux déjà corrects (2 %, 1 %…) ne bougent pas.
 * Les prix (179,88 €) et « 0 % » ne sont jamais touchés.
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/fix-meta-cashback-x100.mjs --dry-run
 *   ... node scripts/fix-meta-cashback-x100.mjs --apply
 */
import { createClient } from '@supabase/supabase-js';
const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const APPLY = process.argv.includes('--apply');
const CB = /cashback|basis|base|interess|interest|aktien|etf|wbt|récompense|reward|prämie|premi/i;

// Artefacts ×100 SOUS le seuil 50 % (donc non attrapés par la règle générale), identifiés
// manuellement par recoupement intra-carte (ex. xPortal : max EN 50 %→0,5 %, donc la base
// DE « 10 % » est aussi ×100 → 0,1 %). Remplacement littéral scoppé par card_id.
const EXPLICIT = [
  { card: 'xportal-card', from: '10 % Basis-Cashback', to: '0,1 % Basis-Cashback' },
];

// Formate un nombre dans la langue (séparateur décimal), sans décimale inutile.
function fmt(n, lang) {
  const s = Number.isInteger(n) ? String(n) : String(+n.toFixed(2));
  const comma = lang !== 'en'; // en = point, autres = virgule
  return comma ? s.replace('.', ',') : s;
}

function fix(text, lang) {
  if (!text) return { out: text, n: 0 };
  let n = 0;
  // Répare d'abord un éventuel artefact « 1,0,75 % » (régression d'une passe antérieure) → « 1,75 % ».
  text = text.replace(/(\d)[.,]0[.,](\d+)(\s*)%/g, (_m, a, b, sp) => { n++; return `${a},${b}${sp}%`; });
  // (?<![\d.,]) : ne matche pas le fragment après une virgule décimale (ex. le « 75 » de « 1,75 »).
  const out = text.replace(/(?<![\d.,])(\d{2,4}(?:[.,]\d+)?)(\s*)%/g, (m, numStr, sp, off) => {
    const val = parseFloat(numStr.replace(',', '.'));
    if (!(val >= 50)) return m;                         // < 50 % = déjà correct ou non concerné
    const win = text.slice(Math.max(0, off - 30), off + m.length + 30);
    if (!CB.test(win)) return m;                        // pas un cashback → on ne touche pas
    n++;
    return `${fmt(val / 100, lang)}${sp}%`;             // conserve l'espace d'origine avant %
  });
  return { out, n };
}

(async () => {
  const { data, error } = await sb.from('card_articles').select('id, card_id, lang, meta_title, meta_description');
  if (error) { console.error('✗', error.message); process.exit(1); }
  console.log(`\n${APPLY ? '=== APPLICATION ===' : '=== DRY-RUN ==='}\n`);
  let rows = 0, tot = 0;
  for (const a of data) {
    // Correctifs explicites sous-seuil (scoppés par carte) appliqués avant la règle générale.
    let t0 = a.meta_title || '', d0 = a.meta_description || '';
    for (const e of EXPLICIT) {
      if (e.card === a.card_id) { t0 = t0.split(e.from).join(e.to); d0 = d0.split(e.from).join(e.to); }
    }
    const mt = fix(t0, a.lang);
    const md = fix(d0, a.lang);
    // force la détection de changement même si seul le correctif explicite a agi
    if (t0 !== (a.meta_title || '') && mt.n === 0) mt.n = 1;
    if (d0 !== (a.meta_description || '') && md.n === 0) md.n = 1;
    const k = mt.n + md.n;
    if (!k) continue;
    rows++; tot += k;
    console.log(`[${a.card_id}/${a.lang}]`);
    if (md.n) console.log(`  desc : ${a.meta_description}\n       → ${md.out}`);
    if (mt.n) console.log(`  title: ${a.meta_title}\n       → ${mt.out}`);
    if (APPLY) {
      const patch = {};
      if (mt.n) patch.meta_title = mt.out;
      if (md.n) patch.meta_description = md.out;
      const { error: e } = await sb.from('card_articles').update(patch).eq('id', a.id);
      if (e) console.log(`  ✗ ${e.message}`);
    }
  }
  console.log(`\n${rows} meta(s), ${tot} cashback ×100 corrigé(s)${APPLY ? '' : ' (dry-run)'}.`);
})();
