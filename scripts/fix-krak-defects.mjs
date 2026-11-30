#!/usr/bin/env node
/**
 * fix-krak-defects.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Corrige les défauts résiduels introduits par les passes automatiques sur les
 * fiches Krak (card_articles) :
 *  - FR : <strong> non fermé (cascade gras) + « un » dupliqué ; espaces mangés
 *         (« jusqu'à2 % », « de2 % ») ; artefacts de strip de score (« de élevé »,
 *         « modéré (élevé) »).
 *  - DE : score écrit en toutes lettres (« 74 von 100 Punkten ») — à retirer.
 *  - ES : « el2 % », « Hasta2 % … en crypto » (espace + redondance).
 *  - IT : « moderato (alto) », « di fiducia di alto ».
 *
 * Remplacements LITTÉRAUX exacts (split/join), idempotents (après coup la chaîne
 * « from » n'existe plus). On évite volontairement les « N % » dans les motifs
 * pour ne pas dépendre d'un espace insécable.
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/fix-krak-defects.mjs --dry-run
 *   ... node scripts/fix-krak-defects.mjs --apply
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const APPLY = process.argv.includes('--apply');
const CARD_ID = 'kraken-krak-card';

const FIX = {
  fr: [
    ['annonce un <strong>un cashback', 'annonce un <strong>cashback'],          // « un » dupliqué
    ['(crypto ou cash). Avant', '(crypto ou cash)</strong>. Avant'],            // ferme le <strong> (stoppe la cascade gras)
    ['jusqu’à2', 'jusqu’à 2'],                                         // espace mangé (apostrophe courbe)
    ["jusqu'à2", "jusqu'à 2"],                                                  // espace mangé (apostrophe droite)
    ['chiffre de2', 'chiffre de 2'],                                            // espace mangé (verdict)
    ['confiance de élevé sur notre grille', 'confiance élevé sur notre grille'],// artefact strip (sans <strong>)
    ['confiance de <strong>élevé</strong>', 'confiance <strong>élevé</strong>'],// artefact strip (avec <strong>)
    ['Score de confiance modéré (élevé) :', 'Score de confiance modéré :'],     // « modéré (élevé) » contradictoire
  ],
  de: [
    ['bei <strong>74 von 100 Punkten</strong>', '<strong>im oberen Mittelfeld</strong>'], // score en toutes lettres
  ],
  es: [
    ['dato: el2', 'dato: el 2'],                                                // espace mangé
    ['Hasta2', 'Hasta un 2'],                                                   // espace mangé + article
    [' (cripto o efectivo) en crypto', ' (cripto o efectivo)'],                 // redondance
  ],
  it: [
    ['Score di fiducia moderato (alto):', 'Score di fiducia moderato:'],        // « moderato (alto) » contradictoire
    ['score di fiducia di alto, si tratta', 'score di fiducia elevato, si tratta'], // sans <strong>
    ['di fiducia di <strong>alto</strong>', 'di fiducia <strong>elevato</strong>'], // avec <strong>
  ],
};
const lg = l => (l === 'be' ? 'fr' : l === 'at' ? 'de' : l);

(async () => {
  const { data, error } = await sb.from('card_articles').select('id, lang, content').eq('card_id', CARD_ID);
  if (error) { console.error('✗', error.message); process.exit(1); }
  console.log(`\n${APPLY ? '=== APPLICATION ===' : '=== DRY-RUN ==='}\n`);
  for (const row of data) {
    let content = row.content || ''; const log = []; let miss = 0;
    for (const [from, to] of (FIX[lg(row.lang)] || [])) {
      if (content.includes(from)) { content = content.split(from).join(to); log.push(`✓ « ${from.slice(0, 32)}… »`); }
      else { log.push(`⚠ absent: « ${from.slice(0, 32)}… »`); miss++; }
    }
    const op = (content.match(/<strong>/g) || []).length;
    const cl = (content.match(/<\/strong>/g) || []).length;
    const bal = op === cl ? `strong OK (${op})` : `⚠ strong DÉSÉQUILIBRÉ ${op}/${cl}`;
    console.log(`[${row.lang}] ${log.join(' | ') || 'rien'}  → ${bal}${miss ? `  (${miss} absent)` : ''}`);
    if (APPLY && content !== (row.content || '')) {
      const { error: e } = await sb.from('card_articles').update({ content }).eq('id', row.id);
      if (e) console.log(`  ✗ ${e.message}`);
    }
  }
  if (!APPLY) console.log('\nVérifie : aucun ⚠ déséquilibré, puis --apply.');
})();
