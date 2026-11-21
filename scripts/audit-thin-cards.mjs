#!/usr/bin/env node
/**
 * audit-thin-cards.mjs  (LECTURE SEULE)
 * ─────────────────────────────────────────────────────────────────────────────
 * Liste les fiches cartes « minces » candidates au noindex (plan #1, récup. core
 * update). Critère : trust_score < SEUIL, non discontinuée, et PAS dans l'ensemble
 * curaté (cartes revues / marques hub qu'on garde indexées).
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/audit-thin-cards.mjs
 *   ... node scripts/audit-thin-cards.mjs --threshold=50
 *
 * N'écrit RIEN. Sert à valider le seuil + la liste avant d'appliquer le noindex en code.
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const THRESHOLD = Number((process.argv.find(a => a.startsWith('--threshold=')) || '').split('=')[1]) || 40;

// Cartes à TOUJOURS garder indexées (revues éditoriales + cartes des marques hub).
// À garder synchronisé avec cardReviews.ts / brandConfig.ts (source de vérité code).
const CURATED = new Set([
  'bingx-card', 'bingx-metal-card',
  'crypto-com-midnight-blue', 'crypto-com-ruby-steel', 'crypto-com-jade-green',
  'crypto-com-royal-indigo', 'crypto-com-frosted-rose', 'crypto-com-icy-white', 'crypto-com-obsidian',
  'binance-card', 'bybit-card', 'okx-card', 'coinbase-card', 'nexo-card', 'bitpanda-card',
  'wirex-standard', 'wirex-elite', 'wirex-card', 'ledger-cl-card', 'ledger-card',
  'revolut-metal', 'revolut-crypto-card', 'bleap-crypto-card', 'plutus-card',
  'gnosis-pay-card', 'trade-republic-card', 'deblock-card', 'kraken-krak-card',
  'metamask-card', 'ether-fi-cash', 'bitget-card', 'kucard', 'young-platform-card',
  'bit2me-card', 'brighty-card', 'whitebit-nova', 'gate-card',
]);

const { data: cards, error } = await sb
  .from('cards')
  .select('id, name, issuer, trust_score, markets, status');
if (error) { console.error('✗', error.message); process.exit(1); }

const live = cards.filter(c => c.status !== 'discontinued');
const thin = live.filter(c =>
  (c.trust_score ?? 0) < THRESHOLD && !CURATED.has(c.id));
const keptLowTrust = live.filter(c => (c.trust_score ?? 0) < THRESHOLD && CURATED.has(c.id));

thin.sort((a, b) => (a.trust_score ?? 0) - (b.trust_score ?? 0));

console.log(`\nSeuil trust < ${THRESHOLD}`);
console.log(`Cartes live (non discontinuées) : ${live.length}`);
console.log(`\n🟥 CANDIDATES NOINDEX (minces, hors curaté) : ${thin.length}`);
for (const c of thin) {
  const mk = Array.isArray(c.markets) ? c.markets.join(',') : '-';
  console.log(`   trust ${String(c.trust_score ?? '?').padStart(3)}  ${c.id.padEnd(28)} ${(c.issuer ?? '').slice(0, 22).padEnd(22)} [${mk}]`);
}
console.log(`\n🟩 Gardées malgré trust bas (curaté) : ${keptLowTrust.length}`);
for (const c of keptLowTrust) console.log(`   trust ${String(c.trust_score ?? '?').padStart(3)}  ${c.id}`);

console.log(`\n→ Resteraient indexées : ${live.length - thin.length} / ${live.length} fiches.`);
console.log(`Ajuste le seuil avec --threshold=N. Quand la liste te convient, on applique le noindex (CardDetail + sitemaps).`);
