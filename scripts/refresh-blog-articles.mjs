#!/usr/bin/env node
/**
 * refresh-blog-articles.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Rafraîchit des articles de blog : remonte leur date (created_at) à une date
 * récente (staggered sur les derniers jours) pour qu'ils réapparaissent en tête
 * de la liste chronologique (/{lang}/blog, triée par created_at DESC) et soient
 * perçus comme "nouveaux de novembre". Optionnellement, ajoute un marqueur de
 * fraîcheur visible dans le contenu (idempotent, localisé).
 *
 * On travaille par TOPIC_KEY : toutes les variantes de langue d'un même article
 * reçoivent la MÊME nouvelle date → la liste reste cohérente sur les 8 marchés.
 *
 * Honnêteté SEO : ne bumpe que des articles encore exacts/evergreen. Le bump de
 * date = "revu et toujours d'actualité". Avec --touch, un "Mis à jour : <mois>"
 * réel est ajouté en tête de contenu (preuve de revue).
 *
 * Chargement .env :
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/refresh-blog-articles.mjs --dry-run
 *
 * Options :
 *   --dry-run            n'écrit rien, montre le plan
 *   --count=8            nb de topic_keys à rafraîchir (défaut 8), les plus anciens
 *   --topics=k1,k2,...   liste explicite de topic_keys (prioritaire sur --count)
 *   --touch              ajoute/màj un marqueur "Mis à jour : <mois> <année>" dans le contenu
 *   --spread-days=10     étale les dates sur N jours finissant aujourd'hui (défaut 10)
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
const COUNT = Number((args.find(a => a.startsWith('--count=')) || '').split('=')[1]) || 8;
const SPREAD = Number((args.find(a => a.startsWith('--spread-days=')) || '').split('=')[1]) || 10;
const TOPICS = (args.find(a => a.startsWith('--topics=')) || '').split('=')[1];
const topicFilter = TOPICS ? TOPICS.split(',').map(s => s.trim()).filter(Boolean) : null;

// Marqueur de fraîcheur localisé (ajouté en tête de contenu avec --touch).
const UPDATED_LABEL = {
  fr: 'Mis à jour', de: 'Aktualisiert', es: 'Actualizado',
  it: 'Aggiornato', en: 'Updated', pt: 'Atualizado',
};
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
// Idempotent : retire tout marqueur précédent avant d'en remettre un.
function applyTouch(content, lang, d) {
  const stripped = (content || '').replace(/<p data-freshness="1">.*?<\/p>\s*/s, '');
  return freshnessLine(lang, d) + '\n' + stripped;
}

(async () => {
  const { data: posts, error } = await sb
    .from('blog_posts')
    .select('id, lang, slug, title, topic_key, created_at, content')
    .eq('published', true);
  if (error) { console.error(error.message); process.exit(1); }

  // Grouper par topic_key (ignorer les posts sans topic_key = non groupables)
  const byTopic = new Map();
  for (const p of posts) {
    if (!p.topic_key) continue;
    if (!byTopic.has(p.topic_key)) byTopic.set(p.topic_key, []);
    byTopic.get(p.topic_key).push(p);
  }

  // Choisir les topic_keys à rafraîchir
  let topics;
  if (topicFilter) {
    topics = topicFilter.filter(t => byTopic.has(t));
    const missing = topicFilter.filter(t => !byTopic.has(t));
    if (missing.length) console.warn('⚠️ topic_keys introuvables :', missing.join(', '));
  } else {
    // Les plus "stale" : plus ancienne date max() du groupe, en premier
    topics = [...byTopic.keys()]
      .map(t => ({ t, maxDate: Math.max(...byTopic.get(t).map(p => +new Date(p.created_at))) }))
      .sort((a, b) => a.maxDate - b.maxDate)
      .slice(0, COUNT)
      .map(x => x.t);
  }

  // Dates échelonnées : la plus récente (aujourd'hui) pour le 1er topic, puis -1j, -2j…
  const now = new Date();
  const dateFor = (i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - Math.min(i, SPREAD - 1));
    d.setHours(9, 0, 0, 0);
    return d;
  };

  console.log(`\n${DRY ? '=== DRY-RUN ===' : '=== ÉCRITURE ==='}  topics: ${topics.length}  touch: ${TOUCH}\n`);
  let updated = 0;
  for (let i = 0; i < topics.length; i++) {
    const t = topics[i];
    const d = dateFor(i);
    const group = byTopic.get(t);
    console.log(`• ${t}  →  ${d.toISOString().slice(0,10)}  (${group.length} langues: ${group.map(p=>p.lang).join(',')})`);
    for (const p of group) {
      // created_at → remonte dans la liste blog (tri DESC) + date affichée.
      // updated_at → met à jour le <lastmod> du sitemap-blog (signal de fraîcheur
      //   Google : le générateur utilise updated_at || created_at).
      const patch = { created_at: d.toISOString(), updated_at: d.toISOString() };
      if (TOUCH) patch.content = applyTouch(p.content, p.lang, d);
      if (!DRY) {
        const { error: e } = await sb.from('blog_posts').update(patch).eq('id', p.id);
        if (e) { console.error(`   ✗ ${p.lang}/${p.slug}: ${e.message}`); continue; }
      }
      updated++;
    }
  }
  console.log(`\n${DRY ? 'DRY-RUN — ' : ''}${updated} articles ${DRY ? 'seraient ' : ''}rafraîchis sur ${topics.length} sujets.`);
  if (DRY) console.log('Relance sans --dry-run pour appliquer. Puis commit/push pour régénérer le sitemap-blog + lastmod.');
})();
