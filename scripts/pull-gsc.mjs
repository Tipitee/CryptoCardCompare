#!/usr/bin/env node
/**
 * Pull Google Search Console → seo/gsc-data/ (remplace l'export manuel).
 * L'API GSC est 100% gratuite et sans quota.
 *
 * SETUP UNIQUE (gratuit, ~10 min) :
 *   1. https://console.cloud.google.com → nouveau projet → active "Search Console API"
 *   2. Crée un "compte de service" → génère une clé JSON → enregistre-la
 *      dans le repo sous scripts/gsc-service-account.json (déjà git-ignoré, voir plus bas)
 *   3. Dans Google Search Console → Paramètres → Utilisateurs → ajoute l'email
 *      du compte de service (…@….iam.gserviceaccount.com) en "Lecture complète"
 *   4. npm i -D googleapis
 *
 * Lancer :  node scripts/pull-gsc.mjs
 * Env optionnels : GSC_SITE_URL (défaut https://topcryptocards.eu/),
 *                  GSC_SA_KEY (chemin clé JSON, défaut scripts/gsc-service-account.json)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { google } from 'googleapis';

// Propriété domaine (sc-domain:) — c'est elle qui est vérifiée dans GSC.
const SITE = process.env.GSC_SITE_URL || 'sc-domain:topcryptocards.eu';
const KEY_PATH = process.env.GSC_SA_KEY || new URL('./gsc-service-account.json', import.meta.url);

let creds;
// GitHub Actions : la clé arrive en secret (contenu JSON) via GSC_SA_JSON.
try { creds = JSON.parse(process.env.GSC_SA_JSON || readFileSync(KEY_PATH, 'utf8')); }
catch { console.error('❌ Clé compte de service introuvable. Voir le SETUP en tête de ce fichier.'); process.exit(1); }

const auth = new google.auth.GoogleAuth({
  credentials: creds,
  scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
});
const webmasters = google.webmasters({ version: 'v3', auth });

// Diagnostic d'accès (ni secret ni jeton affichés) : quel compte, quelles propriétés il voit.
console.log(`Compte de service : ${creds.client_email} (projet ${creds.project_id})`);
{
  const { data } = await webmasters.sites.list();
  const sites = (data.siteEntry || []).map(s => `${s.siteUrl} [${s.permissionLevel}]`);
  console.log(`Propriétés visibles par ce compte : ${sites.length ? sites.join(', ') : 'AUCUNE'}`);
  if (!(data.siteEntry || []).some(s => s.siteUrl === SITE)) {
    console.error(`❌ ${SITE} n'est pas accessible à ${creds.client_email}. Search Console → propriété Domaine → Paramètres → Utilisateurs et autorisations → ajouter EXACTEMENT cette adresse.`);
    process.exit(1);
  }
}

const end = new Date();
const start = new Date(Date.now() - 90 * 864e5);
const fmt = d => d.toISOString().slice(0, 10);

async function pull(dimensions, { rowLimit = 5000, from = start } = {}) {
  const res = await webmasters.searchanalytics.query({
    siteUrl: SITE,
    requestBody: { startDate: fmt(from), endDate: fmt(end), dimensions, rowLimit },
  });
  return res.data.rows || [];
}

const q = v => { const s = String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
// En-têtes identiques à l'export GSC (Top queries / Top pages…) : les agents les lisent tels quels.
function toCsv(rows, labels) {
  const head = [...labels, 'Clicks', 'Impressions', 'CTR', 'Position'].join(',');
  const body = rows.map(r => [...r.keys.map(q), r.clicks, r.impressions,
    `${(r.ctr * 100).toFixed(2)}%`, r.position.toFixed(2)].join(',')).join('\n');
  return head + '\n' + body + '\n';
}
const out = (name, csv) => {
  writeFileSync(new URL(`../seo/gsc-data/${name}`, import.meta.url), csv);
};

const queries = await pull(['query']);
out('queries.csv', toCsv(queries, ['Top queries']));
console.log(`✓ seo/gsc-data/queries.csv — ${queries.length} requêtes (90 j)`);

const pages = await pull(['page']);
out('pages.csv', toCsv(pages, ['Top pages']));
console.log(`✓ seo/gsc-data/pages.csv — ${pages.length} pages (90 j)`);

// Série quotidienne 16 mois max (A14 Traffic-Drop + courbe du dashboard).
const daily = await pull(['date'], { from: new Date(Date.now() - 480 * 864e5) });
out('daily.csv', toCsv(daily, ['Date']));
console.log(`✓ seo/gsc-data/daily.csv — ${daily.length} jours`);

// Requête × page (cannibalisation, striking distance) et pays (segmentation marché), 28 j.
const d28 = new Date(Date.now() - 28 * 864e5);
const qp = await pull(['query', 'page'], { rowLimit: 25000, from: d28 });
out('query-page-28d.csv', toCsv(qp, ['Query', 'Page']));
const country = await pull(['country'], { from: d28 });
out('countries-28d.csv', toCsv(country, ['Country']));
console.log(`✓ query-page-28d.csv (${qp.length}) + countries-28d.csv (${country.length})`);

console.log('\nA5 (decay) et A6 (striking-distance) peuvent maintenant tourner sur ces données.');
