#!/usr/bin/env node
/**
 * secret-scan.mjs — garde anti-fuite de secrets, zéro dépendance.
 * Scanne les fichiers SUIVIS par git (ou ceux passés en argument) à la recherche de
 * secrets en clair. Code de sortie ≠ 0 si un secret est trouvé → à brancher en hook
 * pre-commit et/ou en CI.
 *
 *   node scripts/secret-scan.mjs            # scanne tous les fichiers suivis
 *   node scripts/secret-scan.mjs f1 f2 …    # scanne une liste (ex. fichiers staged)
 *
 * Hook pre-commit (une fois) :
 *   printf '#!/bin/sh\nnode scripts/secret-scan.mjs $(git diff --cached --name-only --diff-filter=ACM)\n' > .git/hooks/pre-commit
 *   chmod +x .git/hooks/pre-commit
 */
import { execSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';

const PATTERNS = [
  ['Clé API Anthropic', /sk-ant-[a-z0-9-]{20,}/i],
  ['Clé secrète Supabase (sb_secret)', /sb_secret_[A-Za-z0-9]{10,}/],
  ['JWT Supabase (anon/service_role en clair)', /eyJhbGciOi[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/],
  ['Clé Together AI', /tgp_v1_[A-Za-z0-9_-]{20,}/],
  ['Clé HuggingFace', /hf_[A-Za-z0-9]{30,}/],
  ['Token OpenAI', /sk-[A-Za-z0-9]{32,}/],
  ['Token GitHub', /gh[pousr]_[A-Za-z0-9]{30,}/],
  ['Clé AWS', /AKIA[0-9A-Z]{16}/],
  ['Clé privée PEM', /-----BEGIN (RSA |EC |OPENSSH |PRIVATE) ?KEY-----/],
];

// .env.example autorisé (placeholders) ; binaires ignorés.
const SKIP = /(^|\/)(node_modules|dist|\.git)\//;
const ALLOW = /(^|\/)\.env\.example$/;

let files = process.argv.slice(2).filter(Boolean);
if (!files.length) {
  try { files = execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter(Boolean); }
  catch { console.error('Pas un dépôt git et aucun fichier fourni.'); process.exit(2); }
}

const hits = [];
for (const f of files) {
  if (SKIP.test(f) || ALLOW.test(f)) continue;
  let buf;
  try { if (statSync(f).size > 2_000_000) continue; buf = readFileSync(f); } catch { continue; }
  if (buf.includes(0)) continue; // binaire
  const text = buf.toString('utf8');
  for (const [name, re] of PATTERNS) {
    const m = text.match(re);
    if (!m) continue;
    // Ignore les placeholders de doc : « xxxx », « your-key », « example », « ... », caractère répété.
    const v = m[0];
    const isPlaceholder = /x{4,}|your[-_ ]?|example|placeholder|\.\.\.|<[^>]+>/i.test(v) || /(.)\1{6,}/.test(v);
    if (isPlaceholder) continue;
    hits.push({ f, name, sample: v.slice(0, 12) + '…' });
  }
}

if (hits.length) {
  console.error('\n⛔ SECRET(S) POTENTIEL(S) DÉTECTÉ(S) — commit bloqué :\n');
  for (const h of hits) console.error(`  ${h.f}  →  ${h.name} (${h.sample})`);
  console.error('\nRetire le secret, mets-le dans une variable d’environnement / secret Supabase, puis recommence.');
  process.exit(1);
}
console.log(`✓ secret-scan : aucun secret en clair (${files.length} fichier(s)).`);
