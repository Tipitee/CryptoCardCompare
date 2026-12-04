/**
 * gen-card-sitemaps.mjs  (Supabase-driven, market-aware)
 *
 * Génère les 8 sitemaps de fiches cartes (fr/be/de/at/es/it/en/pt) en ne listant,
 * POUR CHAQUE MARCHÉ, que les cartes réellement disponibles dans ce marché
 * (cards.markets contient le code marché) ET non discontinuées (status ≠ discontinued).
 * Le hreflang de chaque carte ne pointe que vers les marchés où elle est dispo.
 *
 * → aligne le sitemap sur ce que le site rend réellement (200 + contenu),
 *   ce qui élimine les 404 / soft-404 "carte non dispo dans ce marché".
 *
 * Usage :
 *   set -a && source .env && set +a
 *   node scripts/gen-card-sitemaps.mjs
 *
 * Env : SUPABASE_URL (ou VITE_SUPABASE_URL), SUPABASE_SERVICE_KEY (ou ANON en secours).
 */

import { createClient } from '@supabase/supabase-js';
import { writeFileSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, '..', 'public');
// Récup. core update : on exclut les fiches minces (trust < seuil, non curatées) —
// même règle que le noindex on-page (src/pages/CardDetail.tsx), source commune.
const { threshold: THIN_THRESHOLD, curated: CURATED_LIST, discontinuedIndexable: DISC_LIST = [] } =
  JSON.parse(readFileSync(join(__dirname, 'curated-cards.json'), 'utf8'));
const CURATED = new Set(CURATED_LIST);
const BASE = 'https://topcryptocards.eu';
const TODAY = new Date().toISOString().slice(0, 10);

const SURL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SKEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
if (!SURL || !SKEY) { console.error('❌ env manquant : SUPABASE_URL + (SERVICE ou ANON) key'); process.exit(1); }
const sb = createClient(SURL, SKEY);

// Segment URL des fiches par marché + code hreflang BCP 47.
const SEG = { fr: 'cartes', be: 'cartes', de: 'karten', at: 'karten', es: 'tarjetas', it: 'carte', en: 'cards', pt: 'cartoes' };
const BCP47 = { fr: 'fr', be: 'fr-BE', de: 'de', at: 'de-AT', es: 'es', it: 'it', en: 'en-GB', pt: 'pt-PT' }; // aligne sur useHreflang.ts (hook on-page)
const LANGS = ['fr', 'be', 'de', 'at', 'es', 'it', 'en', 'pt'];

async function main() {
  const { data, error } = await sb
    .from('cards')
    .select('id, markets, status, trust_score')
    .neq('status', 'discontinued');
  if (error) { console.error('Fetch error:', error.message); process.exit(1); }

  // Pour chaque marché : liste des slugs dispo. Et pour chaque slug : marchés dispo (hreflang).
  const byMarket = Object.fromEntries(LANGS.map(l => [l, []]));
  const marketsForSlug = new Map();

  let thinExcluded = 0;
  for (const c of data || []) {
    const mk = Array.isArray(c.markets) ? c.markets.filter(m => LANGS.includes(m)) : [];
    if (mk.length === 0) continue; // carte sans marché → n'apparaît nulle part (évite les soft-404)
    // Fiche mince (récup. core update) : trust bas + non curatée → noindex on-page,
    // donc hors sitemap (ne pas soumettre à Google une URL qu'on noindexe).
    if ((c.trust_score ?? 0) < THIN_THRESHOLD && !CURATED.has(c.id)) { thinExcluded++; continue; }
    marketsForSlug.set(c.id, mk);
    for (const m of mk) byMarket[m].push(c.id);
  }
  console.log(`Fiches minces exclues (trust < ${THIN_THRESHOLD}, non curatées) : ${thinExcluded}`);

  // Cartes ARRÊTÉES mais indexables (marque forte, cf. curated-cards.json) : exclues de la
  // requête (status=discontinued) et sans marché → ré-injectées manuellement sur les langues
  // de CONTENU (fr/de/es/it/en/pt ; be/at restent des doublons noindex). La fiche affiche
  // « arrêtée + alternatives » (CardDetail) et reste index,follow pour capter la recherche.
  const CONTENT_LANGS = ['fr', 'de', 'es', 'it', 'en', 'pt'];
  for (const id of DISC_LIST) {
    marketsForSlug.set(id, CONTENT_LANGS);
    for (const m of CONTENT_LANGS) byMarket[m].push(id);
  }
  if (DISC_LIST.length) console.log(`Cartes arrêtées ré-indexées (marque forte) : ${DISC_LIST.length} × ${CONTENT_LANGS.length} marchés`);

  let totalUrls = 0;
  for (const lang of LANGS) {
    const slugs = byMarket[lang].sort();
    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;
    for (const slug of slugs) {
      const avail = marketsForSlug.get(slug);            // marchés où la carte existe
      const hreflangs = avail
        .map(l => `    <xhtml:link rel="alternate" hreflang="${BCP47[l]}" href="${BASE}/${l}/${SEG[l]}/${slug}"/>`)
        .join('\n');
      const xdefault = avail.includes('fr') ? 'fr' : avail[0];
      xml += `  <url>
    <loc>${BASE}/${lang}/${SEG[lang]}/${slug}</loc>
${hreflangs}
    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE}/${xdefault}/${SEG[xdefault]}/${slug}"/>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
`;
    }
    xml += `</urlset>`;
    writeFileSync(join(PUBLIC, `sitemap-cards-${lang}.xml`), xml, 'utf8');
    console.log(`✓ sitemap-cards-${lang}.xml — ${slugs.length} cartes`);
    totalUrls += slugs.length;
  }
  console.log(`\nTotal : ${totalUrls} URL de fiches sur ${LANGS.length} marchés.`);
}

main();
