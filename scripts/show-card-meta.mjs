import { createClient } from '@supabase/supabase-js';
const sb = createClient(process.env.SUPABASE_URL||process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY);
const id = process.argv[2];
const { data, error } = await sb.from('card_articles').select('card_id, lang, meta_title, meta_description').eq('card_id', id);
if (error) { console.error(error.message); process.exit(1); }
for (const a of data.sort((x,y)=>x.lang.localeCompare(y.lang))) {
  console.log(`\n[${a.lang}]`);
  console.log(`  title: ${a.meta_title||''}`);
  console.log(`  desc : ${a.meta_description||''}`);
}
