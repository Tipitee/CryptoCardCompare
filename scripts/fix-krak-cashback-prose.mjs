#!/usr/bin/env node
/**
 * fix-krak-cashback-prose.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Réécrit les blocs d'explication « cashback » des 5 fiches Krak (card_articles).
 * Ces paragraphes étaient bâtis sur un malentendu de l'article d'origine (2025) :
 * « 100 % EN CRYPTO » (= récompense versée à 100 % en crypto) lu comme « 100 % de
 * cashback ». Résultat : explications fausses + HTML DE abîmé par une passe regex
 * antérieure. On remplace chaque bloc entier par une version correcte et honnête
 * (jusqu'à 2 % par paliers, démarre à 0 %, la plupart 0-1 %, crypto/cash, sans staking).
 *
 * Ciblage par ancres STABLES (début … fin) → remplacement du bloc complet. Idempotent
 * (la fin du remplacement ≠ ancre de fin, donc une 2e passe ne matche plus).
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/fix-krak-cashback-prose.mjs --dry-run
 *   ... node scripts/fix-krak-cashback-prose.mjs --apply
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const APPLY = process.argv.includes('--apply');
const CARD_ID = 'kraken-krak-card';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const span = (start, end) => new RegExp(esc(start) + '[\\s\\S]*?' + esc(end));

// [ancre début, ancre fin, remplacement du bloc complet]. Un seul match attendu par entrée.
const FIXES = {
  fr: [
    ['<p>Le cashback à 100', 'point de vigilance.</p>',
     '<p>Le cashback réel va <strong>jusqu’à 2 %</strong>, attribué <strong>par paliers</strong> selon votre solde cumulé sur Krak, Kraken et Kraken Pro. Il démarre à <strong>0 %</strong> : la plupart des utilisateurs se situent entre 0 et 1 %, et le palier 2 % demande un solde élevé. Il est versé en crypto (BTC) ou en cash, sans staking. L’ancien taux fixe de 1 % était une promotion de lancement, terminée le 31 mars 2026. Au quotidien, mieux vaut tabler sur 0 à 1 % et vérifier les paliers en vigueur dans l’application.</p>'],
    ['<li><strong>Manque de transparence sur les taux de cashback réels', 'déception.</li>',
     '<li><strong>Cashback modeste pour la plupart des profils :</strong> le taux monte jusqu’à 2 % mais par paliers selon le solde — l’entrée est à 0 % et la plupart des utilisateurs restent entre 0 et 1 %.</li>'],
  ],
  de: [
    ['<p>Das Cashback-Programm der Krak Card', 'Basiswert zu erreichen.</p>',
     '<p>Das Cashback-Programm der Krak Card ist eines ihrer Hauptargumente. Der beworbene Satz beträgt <strong>bis zu 2 % – gestaffelt nach Guthaben</strong> (kumuliert über Krak, Kraken und Kraken Pro) und wird in Krypto (BTC) oder bar ausgezahlt. Der Einstieg liegt bei <strong>0 %</strong>; die meisten Nutzer erreichen 0–1 %, die vollen 2 % erfordern ein hohes Guthaben. Ein Staking-Modell ist nicht nötig. Der frühere feste Satz von 1 % war eine Einführungsaktion und endete am 31. März 2026.</p>'],
    ['<p>Allerdings ist das Wort', 'nachgelesen werden.</p>',
     '<p>Wichtig zur Einordnung: Die 2 % sind ein Höchstsatz, kein garantierter Wert für jede Zahlung. Der tatsächliche Prozentsatz hängt von Ihrer Guthaben-Stufe ab und sollte in der App bzw. im Kartenvertrag geprüft werden. Zudem können bei Ausgaben in Fremdwährung Wechselkursgebühren (variabler Spread) anfallen.</p>'],
    ['<li><strong>Cashback in Krypto</strong>', 'ausgezahlt</li>',
     '<li><strong>Cashback in Krypto oder bar</strong> – die Prämien werden in Krypto (BTC) oder in bar ausgezahlt, ohne Staking-Pflicht</li>'],
    ['<li><strong>Kein transparentes Cashback-Prozentsatz</strong>', 'der Ausgaben</li>',
     '<li><strong>Gestaffelter Satz</strong> – bis zu 2 % je nach Guthaben; Einstieg bei 0 %, die meisten Nutzer bei 0–1 %</li>'],
    ['<li><strong>Was bedeutet', 'nachgelesen werden.</li>',
     '<li><strong>Wie hoch ist das Cashback der Krak Card?</strong> Bis zu 2 %, gestaffelt nach Ihrem Guthaben über Krak, Kraken und Kraken Pro. Es startet bei 0 %, die meisten erhalten 0–1 %, und 2 % erfordern ein hohes Guthaben. Ausgezahlt in Krypto (BTC) oder bar, ohne Staking.</li>'],
  ],
  es: [
    ['<li><strong>Detalles del cashback poco claros</strong>', 'de forma pública.</li>',
     '<li><strong>Cashback modesto para la mayoría</strong>: el tipo llega hasta el 2 % pero por niveles según el saldo — empieza en 0 % y la mayoría de usuarios se queda entre 0 y 1 %.</li>'],
  ],
  it: [
    ['<p>Il punto di forza più pubblicizzato della Krak Card', 'e il 5%.</p>',
     '<p>Il punto di forza più pubblicizzato della Krak Card è il suo sistema di <strong>cashback in criptovaluta</strong>. Il tasso reale arriva <strong>fino al 2 %</strong>, assegnato <strong>a livelli</strong> in base al saldo cumulato su Krak, Kraken e Kraken Pro, ed è pagato in crypto (BTC) o in contanti. Parte da 0 %: la maggior parte degli utenti si colloca tra lo 0 e l’1 %, mentre il 2 % richiede un saldo elevato. Il vecchio tasso fisso dell’1 % era una promozione di lancio, terminata il 31 marzo 2026.</p>'],
    ['<p>È importante, tuttavia', 'del prodotto.</p>',
     '<p>Va letta con attenzione: il 2 % è un massimo, non un valore garantito su ogni acquisto. La percentuale effettiva dipende dal livello di saldo e andrebbe verificata nell’app. Inoltre, sulle spese in valuta estera possono applicarsi commissioni di cambio (spread variabile).</p>'],
    ['<li><strong>Cashback potenzialmente elevato:</strong>', 'categorie di spesa.</li>',
     '<li><strong>Cashback in crypto o contanti:</strong> fino al 2 % a livelli, versato in crypto (BTC) o in contanti senza staking.</li>'],
    ['<li><strong>Cashback al 100% condizionato:</strong>', 'su tutti gli acquisti.</li>',
     '<li><strong>Cashback a livelli:</strong> parte da 0 % e per la maggior parte degli utenti resta tra 0 e 1 %; il 2 % richiede un saldo elevato.</li>'],
    ['<li><strong>Come funziona il cashback del 100% in crypto?</strong>', 'utente.</li>',
     '<li><strong>Quanto rende il cashback della Krak Card?</strong> Fino al 2 %, a livelli in base al saldo su Krak, Kraken e Kraken Pro. Parte da 0 %, la maggior parte ottiene 0-1 % e il 2 % richiede un saldo elevato. Accreditato in crypto (BTC) o in contanti, senza staking.</li>'],
  ],
  en: [
    ['<p>The most eye-catching feature of the Krak Card', 'demands scrutiny.</p>',
     '<p>The most eye-catching feature of the Krak Card is its <strong>cashback programme</strong>. The real rate goes <strong>up to 2%</strong>, awarded <strong>in tiers</strong> based on your combined balance across Krak, Kraken and Kraken Pro, and paid in crypto (BTC) or cash. It starts at <strong>0%</strong>: most users land between 0 and 1%, and the full 2% requires a large balance. The former flat 1% was a launch promotion that ended on 31 March 2026.</p>'],
    ['<p>It is important to understand that a 100% cashback rate', 'conditions set by Kraken.</p>',
     '<p>Read it carefully: the 2% is a maximum, not a guaranteed rate on every purchase. The actual percentage depends on your balance tier and should be checked in the app. On top of that, a variable foreign-exchange spread may apply when you spend in another currency.</p>'],
    ['<li><strong>Cashback rate details are unclear</strong>', 'careful verification.</li>',
     '<li><strong>Cashback is tiered:</strong> it starts at 0% and most users stay between 0 and 1%; the 2% ceiling needs a large balance, so verify your tier in the app.</li>'],
    ['<li><strong>What does', 'directly with Kraken.</li>',
     '<li><strong>How much cashback does the Krak Card give?</strong> Up to 2%, in tiers based on your balance across Krak, Kraken and Kraken Pro. It starts at 0% and most users earn 0-1%; 2% needs a large balance. Paid in crypto (BTC) or cash, with no staking.</li>'],
  ],
};
const lg = l => (l === 'be' ? 'fr' : l === 'at' ? 'de' : l);

(async () => {
  const { data, error } = await sb.from('card_articles').select('id, lang, content').eq('card_id', CARD_ID);
  if (error) { console.error('✗', error.message); process.exit(1); }
  console.log(`\n${APPLY ? '=== APPLICATION ===' : '=== DRY-RUN ==='}\n`);
  for (const row of data) {
    const fixes = FIXES[lg(row.lang)] || [];
    let content = row.content || ''; const log = []; let miss = 0;
    for (const [start, end, repl] of fixes) {
      const re = span(start, end);
      const m = content.match(re);
      if (!m) { log.push(`⚠ ancre introuvable: « ${start.slice(0, 40)}… »`); miss++; continue; }
      content = content.replace(re, () => repl);
      log.push(`✓ bloc réécrit: « ${start.slice(0, 40)}… »`);
    }
    const left = (content.match(/100[\s  ]*%/gi) || []).length; // attendu: 1 (fr: « Carte 100 % gratuite »)
    console.log(`[${row.lang}] ${log.join(' | ')}  → « 100% » restants après: ${left}${miss ? '  ⚠ ' + miss + ' ancre(s) ratée(s)' : ''}`);
    if (APPLY && content !== (row.content || '')) {
      const { error: e } = await sb.from('card_articles').update({ content }).eq('id', row.id);
      if (e) console.log(`  ✗ ${e.message}`);
    }
  }
  if (!APPLY) console.log('\nSi les ancres matchent toutes (pas de ⚠) et « 100% » restants = 1 (fr) / 0 (autres), relance --apply.');
})();
