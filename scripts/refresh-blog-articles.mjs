#!/usr/bin/env node
/**
 * refresh-blog-articles.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Rafraîchit des articles de blog : remonte leur date (created_at) à une date
 * récente (staggered sur les derniers jours) pour qu'ils réapparaissent en tête
 * de la liste chronologique (/{lang}/blog, triée par created_at DESC) et soient
 * perçus comme "nouveaux". Optionnellement, ajoute un marqueur de fraîcheur
 * visible dans le contenu (idempotent, localisé).
 *
 * On travaille par TOPIC_KEY : toutes les variantes de langue d'un même article
 * reçoivent la MÊME nouvelle date → la liste reste cohérente sur les 8 marchés.
 *
 * ── CONSCIENCE DE L'ANNÉE (anti-incohérence) ────────────────────────────────
 * Redater en nov. 2026 un article titré "… en 2025" est malhonnête et incohérent.
 * Donc :
 *   • Un topic dont le TITRE contient une année périmée (2019..année-courante-1)
 *     n'est PAS redaté en silence. Sans --bump-year il est ÉCARTÉ et listé sous
 *     "⚠️ année périmée". Avec --bump-year il est PRIORISÉ, son année est corrigée
 *     (titre + contenu, toutes langues), PUIS redaté.
 *   • Réécriture conservatrice : dans le TITRE on remplace toute année périmée ;
 *     dans le CONTENU seulement les occurrences "d'édition" (précédées d'un indice
 *     comme meilleur/best/guide/édition/top/classement, ou juste "en/pour/für…").
 *     Jamais d'année future (>= année courante+1) ni ancienne (<= 2018).
 *
 * Honnêteté SEO : ne bumpe que des articles encore exacts/evergreen. Le bump de
 * date = "revu et toujours d'actualité". --touch ajoute un "Mis à jour : <mois>"
 * réel en tête (preuve de revue). --bump-year rend l'édition cohérente.
 *
 * Chargement .env :
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/refresh-blog-articles.mjs --dry-run
 *
 * Options :
 *   --dry-run            n'écrit rien, montre le plan + les réécritures d'année
 *   --count=8            nb de topic_keys à rafraîchir (défaut 8)
 *   --topics=k1,k2,...   liste explicite de topic_keys (prioritaire sur --count)
 *   --touch              ajoute/màj un marqueur "Mis à jour : <mois> <année>"
 *   --spread-days=10     étale les dates sur N jours finissant aujourd'hui
 *   --bump-year          corrige les années périmées (titre + contenu) → --year
 *   --year=2026          année cible (défaut : année courante réelle)
 *   --allow-stale-year   (déconseillé) autorise à redater un titre périmé SANS le corriger
 */
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Manque SUPABASE_URL + SUPABASE_SERVICE_KEY (ou SERVICE_ROLE_KEY).');
  process.exit(1);
}
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const TOUCH = args.includes('--touch');
const BUMP_YEAR = args.includes('--bump-year');
const ALLOW_STALE = args.includes('--allow-stale-year');
const COUNT = Number((args.find(a => a.startsWith('--count=')) || '').split('=')[1]) || 8;
const SPREAD = Number((args.find(a => a.startsWith('--spread-days=')) || '').split('=')[1]) || 10;
const YEAR = Number((args.find(a => a.startsWith('--year=')) || '').split('=')[1]) || new Date().getFullYear();
const TOPICS = (args.find(a => a.startsWith('--topics=')) || '').split('=')[1];
const topicFilter = TOPICS ? TOPICS.split(',').map(s => s.trim()).filter(Boolean) : null;

// ── Conscience de l'année ───────────────────────────────────────────────────
// Années "périmées" = de 2019 à (année cible - 1). Jamais les futures ni ≤2018.
const STALE_YEARS = [];
for (let y = 2019; y < YEAR; y++) STALE_YEARS.push(y);
const STALE_RE = new RegExp(`\\b(${STALE_YEARS.join('|')})\\b`);
const STALE_RE_G = new RegExp(STALE_RE.source, 'g');

// Indices "forte édition" (fenêtre large, 45 car. avant l'année).
// On N'UTILISE PAS de connecteurs faibles (en/pour/…) dans le CORPS : "en 2021"
// peut être un fait historique → on ne touche le corps qu'à proximité d'un vrai
// indice d'édition. Le TITRE, lui, est corrigé inconditionnellement (contexte édition).
const STRONG_CUE = /(meilleur|best|mejor|migliori|beste|melhor|guide|gu[ií]a|guida|leitfaden|[ée]dition|edici[oó]n|edizione|edi[çc][ãa]o|classement|ranking|comparatif|comparativ|vergleich|confronto|\btop\b|aktuell|actuali|atuali|mis[eà] ?[àa] ?jour)/i;

function hasStaleYearInTitle(title) {
  return STALE_RE.test(title || '');
}
// Titre : contexte d'édition → on remplace toutes les années périmées.
function bumpTitle(title) {
  let n = 0;
  const out = (title || '').replace(STALE_RE_G, () => { n++; return String(YEAR); });
  return { out, n };
}
// Contenu : remplacement ciblé (édition seulement), occurrence par occurrence.
function bumpBody(text) {
  let n = 0;
  const src = text || '';
  const out = src.replace(STALE_RE_G, (m, _y, offset) => {
    const before = src.slice(Math.max(0, offset - 45), offset);
    if (STRONG_CUE.test(before)) { n++; return String(YEAR); }
    return m;
  });
  return { out, n };
}

// Marqueur de fraîcheur localisé (ajouté en tête de contenu avec --touch).
const UPDATED_LABEL = { fr: 'Mis à jour', de: 'Aktualisiert', es: 'Actualizado', it: 'Aggiornato', en: 'Updated', pt: 'Atualizado' };
const MONTHS = {
  fr: ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],
  de: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
  es: ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],
  it: ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],
  en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  pt: ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'],
};
function freshnessLine(lang, d) {
  const l = lang === 'be' ? 'fr' : lang === 'at' ? 'de' : lang;
  const label = UPDATED_LABEL[l] ?? 'Updated';
  const month = (MONTHS[l] ?? MONTHS.en)[d.getMonth()];
  return `<p data-freshness="1"><em>${label} : ${month} ${d.getFullYear()}</em></p>`;
}
function applyTouch(content, lang, d) {
  const stripped = (content || '').replace(/<p data-freshness="1">.*?<\/p>\s*/s, '');
  return freshnessLine(lang, d) + '\n' + stripped;
}

(async () => {
  const { data: posts, error } = await sb
    .from('blog_posts')
    .select('id, lang, slug, title, meta_title, meta_description, topic_key, created_at, content')
    .eq('published', true);
  if (error) { console.error(error.message); process.exit(1); }

  const byTopic = new Map();
  for (const p of posts) {
    if (!p.topic_key) continue;
    if (!byTopic.has(p.topic_key)) byTopic.set(p.topic_key, []);
    byTopic.get(p.topic_key).push(p);
  }

  // Un topic est "périmé" si une de ses variantes a une année périmée dans le titre.
  const topicStale = (t) => byTopic.get(t).some(p => hasStaleYearInTitle(p.title));
  const titleOf = (t) => (byTopic.get(t).find(p => p.lang === 'fr') || byTopic.get(t)[0]).title;

  // Sélection
  let topics;
  if (topicFilter) {
    topics = topicFilter.filter(t => byTopic.has(t));
    const missing = topicFilter.filter(t => !byTopic.has(t));
    if (missing.length) console.warn('⚠️ topic_keys introuvables :', missing.join(', '));
  } else {
    const ranked = [...byTopic.keys()].map(t => ({
      t,
      stale: topicStale(t),
      maxDate: Math.max(...byTopic.get(t).map(p => +new Date(p.created_at))),
    }));
    // Priorité : d'abord les périmés (ils ont le plus besoin d'une revue),
    // puis les plus anciens. Les périmés ne seront inclus que si on peut les corriger.
    ranked.sort((a, b) => (b.stale - a.stale) || (a.maxDate - b.maxDate));
    topics = ranked.map(x => x.t);
  }

  // Écarter les périmés non corrigibles (sauf override explicite).
  const skippedStale = [];
  if (!BUMP_YEAR && !ALLOW_STALE) {
    topics = topics.filter(t => {
      if (topicStale(t)) { skippedStale.push(t); return false; }
      return true;
    });
  }
  if (!topicFilter) topics = topics.slice(0, COUNT);

  const now = new Date();
  const dateFor = (i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - Math.min(i, SPREAD - 1));
    d.setHours(9, 0, 0, 0);
    return d;
  };

  console.log(`\n${DRY ? '=== DRY-RUN ===' : '=== ÉCRITURE ==='}  topics: ${topics.length}  touch: ${TOUCH}  bump-year→${YEAR}: ${BUMP_YEAR}\n`);

  let updated = 0, yearFixes = 0;
  for (let i = 0; i < topics.length; i++) {
    const t = topics[i];
    const d = dateFor(i);
    const group = byTopic.get(t);
    const staleTag = topicStale(t) ? (BUMP_YEAR ? '  🔧 année corrigée' : '  ⚠️ année périmée (non corrigée)') : '';
    console.log(`• ${t}  →  ${d.toISOString().slice(0,10)}  (${group.length}L: ${group.map(p=>p.lang).join(',')})${staleTag}`);
    for (const p of group) {
      const patch = { created_at: d.toISOString(), updated_at: d.toISOString() };
      let content = p.content;

      if (BUMP_YEAR) {
        const tt = bumpTitle(p.title);
        const bb = bumpBody(content);
        if (tt.n) { patch.title = tt.out; yearFixes += tt.n; console.log(`    [${p.lang}] titre: « ${p.title} » → « ${tt.out} »`); }
        if (bb.n) { content = bb.out; yearFixes += bb.n; console.log(`    [${p.lang}] contenu: ${bb.n} année(s) d'édition corrigée(s)`); }
        // meta_title / meta_description = contexte SEO d'édition → on corrige aussi.
        if (p.meta_title) { const mt = bumpTitle(p.meta_title); if (mt.n) { patch.meta_title = mt.out; yearFixes += mt.n; console.log(`    [${p.lang}] meta_title: « ${p.meta_title} » → « ${mt.out} »`); } }
        if (p.meta_description) { const md = bumpTitle(p.meta_description); if (md.n) { patch.meta_description = md.out; yearFixes += md.n; console.log(`    [${p.lang}] meta_description corrigée`); } }
      }
      if (TOUCH) content = applyTouch(content, p.lang, d);
      if ('title' in patch || content !== p.content) patch.content = content;

      if (!DRY) {
        const { error: e } = await sb.from('blog_posts').update(patch).eq('id', p.id);
        if (e) { console.error(`   ✗ ${p.lang}/${p.slug}: ${e.message}`); continue; }
      }
      updated++;
    }
  }

  if (skippedStale.length) {
    console.log(`\n⚠️ ÉCARTÉS — année périmée dans le titre (relance avec --bump-year pour corriger+redater) : ${skippedStale.length}`);
    for (const t of skippedStale.slice(0, 40)) console.log(`   • ${t}   « ${titleOf(t)} »`);
  }

  console.log(`\n${DRY ? 'DRY-RUN — ' : ''}${updated} articles ${DRY ? 'seraient ' : ''}rafraîchis sur ${topics.length} sujets. ${BUMP_YEAR ? `${yearFixes} correction(s) d'année.` : ''}`);
  if (DRY) console.log('Relance sans --dry-run pour appliquer. Puis commit/push pour régénérer le sitemap-blog + lastmod.');
})();
