#!/usr/bin/env node
/**
 * audit-card-data.mjs — audit QUALITÉ DES DONNÉES (lecture seule) de la table `cards`
 * et de `card_articles`. Signale les valeurs aberrantes (du même genre que le cashback
 * ×100 côté affichage, mais ici côté base) pour décider des corrections ensuite.
 *
 * Ne modifie RIEN. Regroupe les problèmes par catégorie, avec les id concernés.
 *
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/audit-card-data.mjs
 *   ... node scripts/audit-card-data.mjs --verbose   # liste toutes les cartes de chaque catégorie
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const VERBOSE = process.argv.includes('--verbose');

const num = v => (v == null || v === '' ? null : Number(v));
const has = (row, k) => Object.prototype.hasOwnProperty.call(row, k);
const list = (arr, n = 12) => arr.slice(0, n).join(', ') + (arr.length > n ? ` … (+${arr.length - n})` : '');

(async () => {
  const { data: cards, error } = await sb.from('cards').select('*');
  if (error) { console.error('✗ cards:', error.message); process.exit(1); }
  console.log(`\n=== AUDIT cards (${cards.length} cartes) ===\n`);
  const cols = cards[0] ? Object.keys(cards[0]) : [];
  console.log('Colonnes:', cols.join(', '), '\n');

  const flags = {};
  const add = (cat, id, detail) => { (flags[cat] ||= []).push(detail ? `${id} (${detail})` : id); };

  // Repère les colonnes présentes (tolérant au schéma)
  const F = {
    base: ['cashback_base'].find(k => cols.includes(k)),
    prem: ['cashback_premium'].find(k => cols.includes(k)),
    nost: ['cashback_no_staking'].find(k => cols.includes(k)),
    trust: ['trust_score'].find(k => cols.includes(k)),
    aff: ['affiliate_link', 'affiliate_url'].find(k => cols.includes(k)),
    img: ['image_url', 'image', 'card_image', 'image_hero'].find(k => cols.includes(k)),
    markets: ['markets'].find(k => cols.includes(k)),
    annual: ['annual_fee', 'annual_fees'].find(k => cols.includes(k)),
    avail: ['available', 'is_available'].find(k => cols.includes(k)),
  };

  for (const c of cards) {
    const id = c.id || c.slug || c.name || '??';
    const base = F.base ? num(c[F.base]) : null;
    const prem = F.prem ? num(c[F.prem]) : null;
    const nost = F.nost ? num(c[F.nost]) : null;
    const trust = F.trust ? num(c[F.trust]) : null;

    // 1) cashback hors norme (>20 % = quasi sûrement une erreur de saisie / d'échelle)
    for (const [k, v] of [[F.base, base], [F.prem, prem], [F.nost, nost]]) {
      if (k && v != null) {
        if (v > 20) add('Cashback aberrant (>20 %)', id, `${k}=${v}`);
        else if (v < 0) add('Cashback négatif', id, `${k}=${v}`);
        else if (v > 0 && v < 1) add('Cashback suspect (0<x<1, fraction au lieu de %)', id, `${k}=${v}`);
      }
    }
    // 2) premium < base (incohérent : le premium doit être ≥ base)
    if (base != null && prem != null && prem > 0 && base > 0 && prem < base)
      add('Premium < base', id, `base=${base} prem=${prem}`);

    // 3) trust score hors bornes
    if (F.trust && trust != null && (trust < 0 || trust > 100))
      add('Trust score hors [0,100]', id, `${trust}`);

    // 4) champs d'identité vides
    if (!c.name || String(c.name).trim() === '') add('Nom vide', id);
    if (has(c, 'issuer') && (!c.issuer || String(c.issuer).trim() === '')) add('Issuer vide', id);

    // 5) marchés
    if (F.markets) {
      const m = c[F.markets];
      const empty = m == null || (Array.isArray(m) && m.length === 0) || (typeof m === 'string' && m.trim() === '');
      if (empty) add('Aucun marché (markets vide)', id);
    }

    // 6) lien affilié manquant (sur carte a priori active)
    if (F.aff) {
      const linkEmpty = !c[F.aff] || String(c[F.aff]).trim() === '';
      const activeish = F.avail ? c[F.avail] !== false : true;
      if (linkEmpty && activeish) add('Lien affilié manquant', id);
    }

    // 7) image manquante
    if (F.img && (!c[F.img] || String(c[F.img]).trim() === '')) add('Image manquante', id);
  }

  // 8) doublons de nom
  const byName = {};
  for (const c of cards) { const n = (c.name || '').toLowerCase().trim(); if (n) (byName[n] ||= []).push(c.id); }
  for (const [n, ids] of Object.entries(byName)) if (ids.length > 1) add('Nom en doublon', `"${n}"`, ids.join(' / '));

  // ── Rapport cards ──
  const cats = Object.keys(flags).sort((a, b) => flags[b].length - flags[a].length);
  if (!cats.length) console.log('✅ Aucun problème détecté sur cards.');
  for (const cat of cats) {
    console.log(`\n⚠ ${cat} — ${flags[cat].length}`);
    console.log('  ' + list(flags[cat], VERBOSE ? 9999 : 12));
  }

  // ── card_articles : meta périmée (scores /100 figés, "100%" cashback, année passée) ──
  const { data: arts, error: e2 } = await sb.from('card_articles').select('card_id, lang, meta_title, meta_description');
  if (!e2 && arts) {
    console.log(`\n\n=== AUDIT card_articles meta (${arts.length} lignes) ===`);
    const m = { '"100%" dans meta': [], 'Score /100 figé dans meta': [], 'Année périmée (2024/2025) dans meta': [], 'meta_description vide': [], 'meta_description trop longue (>160)': [] };
    for (const a of arts) {
      const t = `${a.meta_title || ''} ${a.meta_description || ''}`;
      const tag = `${a.card_id}/${a.lang}`;
      if (/100\s*%/.test(t)) m['"100%" dans meta'].push(tag);
      if (/\b\d{1,3}\s*\/\s*100\b/.test(t)) m['Score /100 figé dans meta'].push(tag);
      if (/\b(2024|2025)\b/.test(t)) m['Année périmée (2024/2025) dans meta'].push(tag);
      if (!a.meta_description || !a.meta_description.trim()) m['meta_description vide'].push(tag);
      else if (a.meta_description.length > 160) m['meta_description trop longue (>160)'].push(`${tag}:${a.meta_description.length}`);
    }
    for (const [k, v] of Object.entries(m)) if (v.length) console.log(`\n⚠ ${k} — ${v.length}\n  ${list(v, VERBOSE ? 9999 : 15)}`);
    if (Object.values(m).every(v => !v.length)) console.log('\n✅ Metas card_articles OK.');
  }
  console.log('\n(audit lecture seule — rien modifié. --verbose pour tout lister.)');
})();
