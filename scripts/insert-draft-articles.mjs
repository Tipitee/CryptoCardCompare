#!/usr/bin/env node
/**
 * insert-draft-articles.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Insère des articles de blog depuis des fichiers Markdown "draft" (frontmatter +
 * corps) dans la table Supabase `blog_posts`. Conçu pour les drafts de seo/drafts/
 * (S1 Black Friday, Krak vs banque, etc.).
 *
 * Frontmatter attendu (entre deux lignes ---) :
 *   topic_key, lang, slug, title, meta_title, meta_description, excerpt, tags, category
 *   (les champs `status`, `note` sont ignorés)
 *
 * Par défaut : INSÈRE EN BROUILLON (published:false) → tu relis/publies depuis
 * /admin/blog. Anti-doublon : si le slug existe déjà, on saute (ou --update).
 *
 * Chargement .env :
 *   set -a && source .env && set +a
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/insert-draft-articles.mjs --dry-run
 *
 * Usage :
 *   node scripts/insert-draft-articles.mjs --dry-run                 # tous les seo/drafts/*.md
 *   node scripts/insert-draft-articles.mjs seo/drafts/s1-black-friday-2026-fr.md
 *   node scripts/insert-draft-articles.mjs --publish                 # insère published:true
 *   node scripts/insert-draft-articles.mjs --update                 # met à jour si le slug existe
 */
import { createClient } from '@supabase/supabase-js';
import { readFileSync, readdirSync } from 'node:fs';
import { join, isAbsolute } from 'node:path';

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('Manque SUPABASE_URL + SUPABASE_SERVICE_KEY (ou SERVICE_ROLE_KEY).');
  process.exit(1);
}
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

const args = process.argv.slice(2);
const DRY = args.includes('--dry-run');
const PUBLISH = args.includes('--publish');
const UPDATE = args.includes('--update');
const DRAFTS_DIR = 'seo/drafts';
const fileArgs = args.filter(a => !a.startsWith('--'));

// Colonnes autorisées en base (le reste du frontmatter est ignoré).
const DB_FIELDS = ['topic_key', 'lang', 'slug', 'title', 'meta_title', 'meta_description', 'excerpt', 'tags', 'category'];

// Parseur frontmatter minimal (pas de dépendance yaml). Gère "clé: valeur",
// valeurs entre guillemets, et tags en tableau JSON.
function parseFrontmatter(raw) {
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!m) throw new Error('frontmatter --- … --- introuvable');
  const [, fm, body] = m;
  const data = {};
  for (const line of fm.split('\n')) {
    const mm = line.match(/^([a-zA-Z_]+):\s*(.*)$/);
    if (!mm) continue;
    const key = mm[1];
    let val = mm[2].trim();
    if (val.startsWith('[')) { try { val = JSON.parse(val); } catch { /* laisse la chaîne */ } }
    else if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[key] = val;
  }
  return { data, body: body.trim() };
}

function toRow(data, body) {
  const row = { content: body, published: PUBLISH };
  for (const f of DB_FIELDS) if (data[f] !== undefined) row[f] = data[f];
  if (!row.slug || !row.lang || !row.title) throw new Error(`frontmatter incomplet (slug/lang/title requis) : ${data.slug ?? '?'}`);
  return row;
}

// Résout la liste de fichiers à traiter.
const files = (fileArgs.length ? fileArgs : readdirSync(DRAFTS_DIR).filter(f => f.endsWith('.md')).map(f => join(DRAFTS_DIR, f)))
  .map(f => (isAbsolute(f) ? f : join(process.cwd(), f)));

console.log(`\n${DRY ? '=== DRY-RUN ===' : '=== ÉCRITURE ==='}  fichiers: ${files.length}  published: ${PUBLISH}  update: ${UPDATE}\n`);

let inserted = 0, updated = 0, skipped = 0;
for (const file of files) {
  let row;
  try {
    const { data, body } = parseFrontmatter(readFileSync(file, 'utf8'));
    row = toRow(data, body);
  } catch (e) {
    console.error(`✗ ${file} : ${e.message}`);
    continue;
  }

  // Anti-doublon : slug déjà présent ?
  const { data: existing, error: exErr } = await sb
    .from('blog_posts').select('id, slug').eq('slug', row.slug).maybeSingle();
  if (exErr) { console.error(`✗ ${row.slug} (lookup) : ${exErr.message}`); continue; }

  if (existing && !UPDATE) {
    console.log(`• SKIP (slug existe)   [${row.lang}] ${row.slug}`);
    skipped++; continue;
  }

  if (DRY) {
    console.log(`• ${existing ? 'UPDATE' : 'INSERT'} [${row.lang}] ${row.slug}  topic=${row.topic_key ?? '-'}  tags=${JSON.stringify(row.tags ?? [])}`);
    existing ? updated++ : inserted++;
    continue;
  }

  if (existing) {
    const { error } = await sb.from('blog_posts').update(row).eq('id', existing.id);
    if (error) { console.error(`✗ UPDATE ${row.slug} : ${error.message}`); continue; }
    console.log(`✓ UPDATE [${row.lang}] ${row.slug}`); updated++;
  } else {
    const { error } = await sb.from('blog_posts').insert(row);
    if (error) { console.error(`✗ INSERT ${row.slug} : ${error.message}`); continue; }
    console.log(`✓ INSERT [${row.lang}] ${row.slug}`); inserted++;
  }
}

console.log(`\n${DRY ? 'DRY-RUN — ' : ''}${inserted} insérés, ${updated} mis à jour, ${skipped} sautés.`);
if (!PUBLISH && !DRY) console.log('Articles en BROUILLON → relis et publie depuis /admin/blog (ou relance avec --publish).');
if (!DRY) console.log('Pense à : hero image (edge fn), gen-blog-sitemap, commit/push.');
