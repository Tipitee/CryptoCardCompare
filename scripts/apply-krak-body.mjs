#!/usr/bin/env node
/**
 * apply-krak-body.mjs
 * ─────────────────────────────────────────────────────────────────────────────
 * Finit la mise à jour Krak dans Supabase (card_articles, 6 langues) :
 *   1) corrige le cashback périmé dans le CORPS (« jusqu'à 1% », « 100% cashback »,
 *      « frais de change nuls ») → « jusqu'à 2 % par paliers (crypto ou cash) » + FX honnête.
 *   2) AJOUTE la FAQ (9 Q/R) en fin de contenu, de façon IDEMPOTENTE (ne double pas si déjà là).
 *
 * Étapes :
 *   set -a && source .env && set +a
 *   # 1) voir le texte actuel pour caler les remplacements :
 *   SUPABASE_SERVICE_KEY=$SUPABASE_SERVICE_ROLE_KEY node scripts/apply-krak-body.mjs --show
 *   # 2) tester sans écrire :
 *   ... node scripts/apply-krak-body.mjs --dry-run
 *   # 3) appliquer :
 *   ... node scripts/apply-krak-body.mjs --apply
 */
import { createClient } from '@supabase/supabase-js';

const sb = createClient(
  process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY,
);
const SHOW = process.argv.includes('--show');
const APPLY = process.argv.includes('--apply');
const VERIFY = process.argv.includes('--verify');
const CONTEXT = process.argv.includes('--context');
const DRY = process.argv.includes('--dry-run') || (!SHOW && !APPLY && !VERIFY && !CONTEXT);
const CARD_ID = 'kraken-krak-card';
const FAQ_MARKER = 'data-krak-faq="v1"'; // sentinelle d'idempotence

// Token « 100 % » tolérant : espaces normaux/insécables, et <strong> éventuels autour.
// NE consomme PAS l'espace de fin (sauf s'il précède </strong>), pour ne pas coller au mot suivant.
const WS = '[\\s\\u00a0\\u202f]*';
const P100 = `(?:<strong>)?${WS}100${WS}%(?:${WS}<\\/strong>)?`;
// Consomme aussi un </strong> de fin éventuel (cas où <strong> enveloppe toute l'accroche).
const r = (src) => new RegExp(src + `(?:${WS}<\\/strong>)?`, 'gi');

// Corrige les claims « 100 % cashback » (réel : jusqu'à 2 % par paliers, crypto ou cash).
// Spécifiques d'abord, catch-all ensuite. Regex calées sur le texte RÉEL (cf. --show).
const REPLACEMENTS = {
  fr: [
    [r(`jusqu['’]à${WS}${P100}${WS}(?:de${WS}cashback${WS})?en${WS}crypto(?:monnaies)?`), 'jusqu’à 2 % de cashback par paliers (crypto ou cash)'],
    [r(`(?:un${WS})?cashback${WS}pouvant${WS}atteindre${WS}${P100}(?:${WS}en${WS}cryptomonnaies)?`), 'un cashback pouvant atteindre 2 % par paliers (crypto ou cash)'],
    [r(`atteindre${WS}${P100}${WS}en${WS}crypto(?:monnaies)?`), 'atteindre 2 % par paliers (crypto ou cash)'],
    [r(`${P100}${WS}(?:de${WS}cashback|en${WS}crypto(?:monnaies)?)`), '2 % par paliers (crypto ou cash)'],
  ],
  en: [
    [r(`cashback${WS}rate${WS}of${WS}up${WS}to${WS}${P100}${WS}in${WS}crypto`), 'cashback rate of up to 2% (tiered, in crypto or cash)'],
    [r(`up${WS}to${WS}${P100}${WS}(?:in${WS})?crypto${WS}cashback`), 'up to 2% tiered cashback (crypto or cash)'],
    [r(`up${WS}to${WS}${P100}${WS}in${WS}crypto`), 'up to 2% (tiered, in crypto or cash)'],
    [r(`${P100}${WS}(?:in${WS})?crypto${WS}cashback`), '2% tiered cashback (crypto or cash)'],
  ],
  de: [
    [r(`bis${WS}zu${WS}${P100}${WS}(?:Krypto-)?Cashback`), 'bis zu 2 % gestaffeltes Cashback (Krypto oder bar)'],
    [r(`${P100}${WS}(?:in${WS})?Krypto`), '2 % (gestaffelt, Krypto oder bar)'],
  ],
  es: [
    [r(`cashback${WS}de${WS}hasta${WS}el${WS}${P100}${WS}en${WS}cript\\w*`), 'cashback de hasta el 2 % por niveles (cripto o efectivo)'],
    [r(`hasta${WS}un?${WS}${P100}${WS}(?:de${WS}cashback${WS})?en${WS}cript\\w*`), 'hasta un 2 % de cashback por niveles (cripto o efectivo)'],
    [r(`${P100}${WS}(?:de${WS}cashback|en${WS}cript\\w*)`), '2 % por niveles (cripto o efectivo)'],
  ],
  it: [
    [r(`cashback${WS}in${WS}crypto${WS}fino${WS}al${WS}${P100}`), 'fino al 2 % di cashback a livelli (crypto o contanti)'],
    [r(`cashback${WS}potenzialmente${WS}fino${WS}al${WS}${P100}(?:${WS}in${WS}criptovaluta)?`), 'cashback fino al 2 % a livelli (in crypto o contanti)'],
    [r(`fino${WS}al${WS}${P100}${WS}(?:in${WS})?cript\\w*`), 'fino al 2 % a livelli (in crypto o contanti)'],
    [r(`${P100}${WS}(?:in${WS})?cript\\w*`), '2 % a livelli (crypto o contanti)'],
  ],
  pt: [
    [r(`até${WS}${P100}${WS}(?:de${WS}cashback${WS})?em${WS}cript\\w*`), 'até 2 % de cashback por níveis (cripto ou dinheiro)'],
    [r(`${P100}${WS}(?:de${WS}cashback|em${WS}cript\\w*)`), '2 % por níveis (cripto ou dinheiro)'],
  ],
};

// Excerpt corrigé mot pour mot (vu intégralement via --show). Remplace le champ excerpt.
const EXCERPT_FIX = {
  fr: 'La Krak Card de Kraken est une carte gratuite offrant jusqu’à 2 % de cashback par paliers (crypto ou cash), sans staking. Des frais de change peuvent s’appliquer. Disponible en France et dans l’UE.',
  de: 'Die Krak Card von Kraken ist eine kostenlose Karte mit bis zu 2 % gestaffeltem Cashback (Krypto oder bar), ohne Staking-Pflicht. Unser unabhängiger Test zeigt Stärken und Grenzen.',
  es: 'La Krak Card de Kraken ofrece 0 € de cuota anual y hasta un 2 % de cashback por niveles (cripto o efectivo), sin exigir staking. Pueden aplicarse comisiones de cambio.',
  it: 'La Krak Card di Kraken offre fino al 2 % di cashback a livelli (crypto o contanti), senza canone annuale e senza staking obbligatorio. Possono applicarsi commissioni di cambio.',
  en: 'The Krak Card by Kraken offers up to 2% tiered cashback (crypto or cash) with zero annual fees and no staking required — a solid contender in the European crypto card space.',
};

// FAQ par langue (HTML, cohérent avec le reste du contenu). Sentinelle FAQ_MARKER sur le wrapper.
const Q = (q, a) => `<p><strong>${q}</strong> ${a}</p>`;
const FAQ = {
  fr: [
    ['La carte Krak est-elle gratuite ?', 'Oui — aucun frais annuel ni mensuel. Des frais de change peuvent s’appliquer sur les dépenses en devise étrangère (spread variable) ; vérifiez la grille dans l’app.'],
    ['Combien rapporte le cashback de la carte Krak ?', 'Jusqu’à 2 %, par paliers selon votre solde (Krak + Kraken + Kraken Pro). Il démarre à 0 % et la plupart des utilisateurs touchent 0-1 % ; le 2 % exige un solde élevé. Versé en crypto (BTC) ou en cash.'],
    ['La carte Krak fonctionne-t-elle à l’international ?', 'Oui, partout où son réseau (Visa/Mastercard) est accepté. Un spread de change peut s’appliquer à l’étranger.'],
    ['La carte Krak a-t-elle des frais de change ?', 'Possible — un spread FX variable selon la région. Aucun frais annuel. Vérifiez les frais à jour dans l’app.'],
    ['Krak Card vs Kraken Card, quelle différence ?', 'Aucune : « Krak » est le nom de marque de la carte Kraken. C’est le même produit.'],
    ['La carte Krak est-elle fiable / sûre ?', 'Elle vient de Kraken (Payward), actif depuis 2011 sans hack majeur et avec Proof-of-Reserves. Ce n’est pas une banque ; pas de garantie des dépôts.'],
    ['Comment Krak gagne-t-il de l’argent si la carte est gratuite ?', 'Surtout via les spreads de change, les frais de trading et son écosystème — pas via un abonnement carte.'],
    ['Krak est-il bien pour voyager / vivre entre deux pays ?', 'Pratique pour dépenser crypto ou cash à l’étranger ; tenez compte du spread de change et du fait que ce n’est pas un compte bancaire complet.'],
    ['Existe-t-il une carte Krak à 4 % ?', 'Oui, mais c’est la Krak Credit Card, réservée aux États-Unis, sur liste d’attente, avec abonnement Krakpass payant — non disponible en Europe.'],
  ],
  en: [
    ['Is the Krak Card free?', 'Yes — no annual or monthly fee. Foreign-exchange fees may apply on spending in another currency (a variable spread), so check the in-app fee schedule.'],
    ['How much cashback does the Krak Card give?', 'Up to 2%, in tiers based on your balance across Krak, Kraken and Kraken Pro. It starts at 0% and most users earn 0-1%; 2% needs a large balance. Paid in the crypto of your choice (BTC) or cash.'],
    ['Does the Krak Card work internationally?', 'Yes, anywhere its card network (Visa/Mastercard) is accepted. A foreign-exchange spread may apply abroad.'],
    ['Does the Krak Card have foreign transaction fees?', 'It can — a variable FX spread may apply by region. There is no annual fee. Confirm current fees in the app.'],
    ['Krak Card vs Kraken Card — what’s the difference?', 'None: "Krak" is Kraken’s brand name for its card. They are the same product.'],
    ['Is the Krak Card legit / safe?', 'It’s from Kraken (Payward), operating since 2011 with no major hack and Proof-of-Reserves. It is not a bank; balances are not covered by a deposit-guarantee scheme.'],
    ['How does Krak make money if the card is free?', 'Mainly via FX spreads, exchange trading fees and its broader ecosystem — not a monthly card fee.'],
    ['Is Krak good for travelling / living between two countries?', 'It’s convenient for spending crypto or cash abroad; factor in the FX spread and that it’s not a full bank account.'],
    ['Is there a 4% Krak card?', 'Yes, but that’s the Krak Credit Card, US-only, on a waitlist, and it requires a paid Krakpass membership — not available in Europe.'],
  ],
  de: [
    ['Ist die Krak Card kostenlos?', 'Ja — keine Jahres- oder Monatsgebühr. Bei Ausgaben in Fremdwährung können Wechselkursgebühren anfallen (variabler Spread); prüfen Sie die Gebühren in der App.'],
    ['Wie viel Cashback gibt die Krak Card?', 'Bis zu 2 %, gestaffelt nach Ihrem Guthaben (Krak + Kraken + Kraken Pro). Start bei 0 %, die meisten Nutzer erhalten 0-1 %; 2 % erfordert ein hohes Guthaben. Ausgezahlt in Krypto (BTC) oder bar.'],
    ['Funktioniert die Krak Card international?', 'Ja, überall wo ihr Kartennetzwerk (Visa/Mastercard) akzeptiert wird. Im Ausland kann ein Wechselkurs-Spread anfallen.'],
    ['Hat die Krak Card Fremdwährungsgebühren?', 'Möglich — je nach Region ein variabler FX-Spread. Keine Jahresgebühr. Aktuelle Gebühren in der App prüfen.'],
    ['Krak Card vs. Kraken Card — der Unterschied?', 'Keiner: „Krak" ist Krakens Markenname für die Karte. Es ist dasselbe Produkt.'],
    ['Ist die Krak Card seriös / sicher?', 'Sie stammt von Kraken (Payward), aktiv seit 2011 ohne größeren Hack und mit Proof-of-Reserves. Keine Bank; keine Einlagensicherung.'],
    ['Wie verdient Krak Geld, wenn die Karte gratis ist?', 'Vor allem über FX-Spreads, Handelsgebühren und das Ökosystem — nicht über eine Kartengebühr.'],
    ['Ist Krak gut für Reisen / Leben zwischen zwei Ländern?', 'Praktisch, um Krypto oder Bargeld im Ausland auszugeben; beachten Sie den FX-Spread und dass es kein vollwertiges Bankkonto ist.'],
    ['Gibt es eine Krak-Karte mit 4 %?', 'Ja, aber das ist die Krak Credit Card, nur in den USA, auf Warteliste, mit kostenpflichtigem Krakpass — in Europa nicht verfügbar.'],
  ],
  es: [
    ['¿La tarjeta Krak es gratuita?', 'Sí — sin cuota anual ni mensual. Pueden aplicarse comisiones de cambio al gastar en otra divisa (spread variable); consulta las tarifas en la app.'],
    ['¿Cuánto cashback da la tarjeta Krak?', 'Hasta 2 %, por niveles según tu saldo (Krak + Kraken + Kraken Pro). Empieza en 0 % y la mayoría gana 0-1 %; el 2 % requiere un saldo alto. Se paga en cripto (BTC) o efectivo.'],
    ['¿La tarjeta Krak funciona internacionalmente?', 'Sí, en cualquier lugar donde se acepte su red (Visa/Mastercard). En el extranjero puede aplicarse un spread de cambio.'],
    ['¿La tarjeta Krak tiene comisiones por cambio de divisa?', 'Puede — un spread FX variable según la región. Sin cuota anual. Confirma las tarifas vigentes en la app.'],
    ['Krak Card vs Kraken Card, ¿qué diferencia hay?', 'Ninguna: «Krak» es el nombre de marca de la tarjeta de Kraken. Es el mismo producto.'],
    ['¿La tarjeta Krak es fiable / segura?', 'Es de Kraken (Payward), activo desde 2011 sin hackeos importantes y con Proof-of-Reserves. No es un banco; sin garantía de depósitos.'],
    ['¿Cómo gana dinero Krak si la tarjeta es gratis?', 'Sobre todo con spreads de cambio, comisiones de trading y su ecosistema — no con una cuota de tarjeta.'],
    ['¿Krak es bueno para viajar / vivir entre dos países?', 'Cómodo para gastar cripto o efectivo en el extranjero; ten en cuenta el spread de cambio y que no es una cuenta bancaria completa.'],
    ['¿Existe una tarjeta Krak al 4 %?', 'Sí, pero es la Krak Credit Card, solo EE. UU., en lista de espera y con suscripción Krakpass de pago — no disponible en Europa.'],
  ],
  it: [
    ['La carta Krak è gratuita?', 'Sì — nessuna quota annuale o mensile. Possono applicarsi commissioni di cambio sulle spese in valuta estera (spread variabile); verifica le tariffe nell’app.'],
    ['Quanto cashback dà la carta Krak?', 'Fino al 2 %, a livelli in base al saldo (Krak + Kraken + Kraken Pro). Parte da 0 % e la maggior parte ottiene 0-1 %; il 2 % richiede un saldo elevato. Pagato in cripto (BTC) o contanti.'],
    ['La carta Krak funziona a livello internazionale?', 'Sì, ovunque sia accettato il suo circuito (Visa/Mastercard). All’estero può applicarsi uno spread di cambio.'],
    ['La carta Krak ha commissioni di cambio valuta?', 'Può — uno spread FX variabile secondo la regione. Nessuna quota annuale. Verifica le tariffe aggiornate nell’app.'],
    ['Krak Card vs Kraken Card, che differenza c’è?', 'Nessuna: «Krak» è il nome commerciale della carta Kraken. È lo stesso prodotto.'],
    ['La carta Krak è affidabile / sicura?', 'È di Kraken (Payward), attivo dal 2011 senza hack importanti e con Proof-of-Reserves. Non è una banca; nessuna garanzia sui depositi.'],
    ['Come guadagna Krak se la carta è gratuita?', 'Soprattutto con spread di cambio, commissioni di trading e il suo ecosistema — non con un canone carta.'],
    ['Krak è adatta per viaggiare / vivere tra due Paesi?', 'Comoda per spendere cripto o contanti all’estero; considera lo spread di cambio e che non è un conto bancario completo.'],
    ['Esiste una carta Krak al 4 %?', 'Sì, ma è la Krak Credit Card, solo USA, in lista d’attesa e con abbonamento Krakpass a pagamento — non disponibile in Europa.'],
  ],
  pt: [
    ['O cartão Krak é gratuito?', 'Sim — sem taxa anual ou mensal. Podem aplicar-se taxas de câmbio ao gastar noutra moeda (spread variável); verifique as tarifas na app.'],
    ['Quanto cashback dá o cartão Krak?', 'Até 2 %, por níveis consoante o seu saldo (Krak + Kraken + Kraken Pro). Começa em 0 % e a maioria ganha 0-1 %; os 2 % exigem saldo elevado. Pago em cripto (BTC) ou dinheiro.'],
    ['O cartão Krak funciona internacionalmente?', 'Sim, onde a sua rede (Visa/Mastercard) for aceite. No estrangeiro pode aplicar-se um spread de câmbio.'],
    ['O cartão Krak tem taxas de câmbio?', 'Pode — um spread FX variável consoante a região. Sem taxa anual. Confirme as tarifas atuais na app.'],
    ['Krak Card vs Kraken Card — qual a diferença?', 'Nenhuma: «Krak» é o nome de marca do cartão da Kraken. É o mesmo produto.'],
    ['O cartão Krak é fiável / seguro?', 'É da Kraken (Payward), ativa desde 2011 sem hacks importantes e com Proof-of-Reserves. Não é um banco; sem garantia de depósitos.'],
    ['Como é que a Krak ganha dinheiro se o cartão é grátis?', 'Sobretudo via spreads de câmbio, comissões de trading e o seu ecossistema — não via uma mensalidade do cartão.'],
    ['A Krak é boa para viajar / viver entre dois países?', 'Prática para gastar cripto ou dinheiro no estrangeiro; conte com o spread de câmbio e que não é uma conta bancária completa.'],
    ['Existe um cartão Krak de 4 %?', 'Sim, mas é o Krak Credit Card, só nos EUA, em lista de espera e com subscrição Krakpass paga — indisponível na Europa.'],
  ],
};
const FAQ_TITLE = { fr: 'Questions fréquentes', en: 'Frequently asked questions', de: 'Häufige Fragen', es: 'Preguntas frecuentes', it: 'Domande frequenti', pt: 'Perguntas frequentes' };
const lg = l => (l === 'be' ? 'fr' : l === 'at' ? 'de' : l);
function faqHtml(lang) {
  const k = lg(lang); const items = FAQ[k] || FAQ.en;
  return `\n<div ${FAQ_MARKER}>\n<h2>${FAQ_TITLE[k] || FAQ_TITLE.en}</h2>\n${items.map(([q, a]) => Q(q, a)).join('\n')}\n</div>`;
}

(async () => {
  const { data, error } = await sb.from('card_articles').select('id, lang, content, excerpt').eq('card_id', CARD_ID);
  if (error) { console.error('✗', error.message); process.exit(1); }
  if (!data.length) { console.log('Aucune ligne card_articles pour', CARD_ID); return; }

  for (const row of data) {
    const k = lg(row.lang);
    if (SHOW) {
      console.log(`\n───── [${row.lang}] ${row.id} ─────`);
      console.log('EXCERPT:', (row.excerpt || '').slice(0, 300));
      console.log('CONTENT:', (row.content || '').slice(0, 1200));
      console.log(`… (${(row.content || '').length} car. au total) — FAQ déjà présente : ${(row.content || '').includes(FAQ_MARKER) ? 'OUI' : 'non'}`);
      continue;
    }
    if (VERIFY) {
      const c = (row.content || '').match(/100[\s  ]*%/gi) || [];
      const e = (row.excerpt || '').match(/100[\s  ]*%/gi) || [];
      const faq = (row.content || '').includes(FAQ_MARKER);
      console.log(`[${row.lang}] « 100% » restants → content: ${c.length}, excerpt: ${e.length} | FAQ: ${faq ? 'OUI' : 'NON'}`);
      continue;
    }
    if (CONTEXT) {
      const txt = row.content || ''; const re = /100[\s  ]*%/gi; let m;
      const seen = new Set();
      console.log(`\n═════ [${row.lang}] ${row.id} ═════`);
      while ((m = re.exec(txt))) {
        const start = Math.max(txt.lastIndexOf('<p', m.index), txt.lastIndexOf('<li', m.index), txt.lastIndexOf('<h2', m.index), txt.lastIndexOf('<h3', m.index));
        const ends = ['</p>', '</li>', '</h2>', '</h3>'].map(t => { const j = txt.indexOf(t, m.index); return j < 0 ? Infinity : j + t.length; });
        const end = Math.min(...ends);
        const key = start + ':' + end;
        if (seen.has(key)) continue; seen.add(key);
        console.log(`\n  ▸ ${txt.slice(start < 0 ? 0 : start, end === Infinity ? m.index + 120 : end).replace(/\s+/g, ' ').trim()}`);
      }
      continue;
    }
    let content = row.content || '';
    let excerpt = row.excerpt || '';
    const patch = {}; const changes = [];
    for (const [re, to] of (REPLACEMENTS[k] || [])) {
      const n = (content.match(re) || []).length;
      if (n) { content = content.replace(re, to); changes.push(`${n}× claim 100%→2%`); }
    }
    if (EXCERPT_FIX[k] && excerpt !== EXCERPT_FIX[k]) { excerpt = EXCERPT_FIX[k]; patch.excerpt = excerpt; changes.push('excerpt corrigé'); }
    if (!content.includes(FAQ_MARKER)) { content += faqHtml(row.lang); changes.push('+ FAQ (9 Q/R)'); }
    if (content !== (row.content || '')) patch.content = content;
    if (!changes.length) { console.log(`• [${row.lang}] rien à changer`); continue; }
    if (DRY) { console.log(`• [dry][${row.lang}] ${changes.join(' ; ')}`); continue; }
    const { error: e } = await sb.from('card_articles').update(patch).eq('id', row.id);
    console.log(e ? `✗ [${row.lang}] ${e.message}` : `✓ [${row.lang}] ${changes.join(' ; ')}`);
  }
  if (DRY && !SHOW && !VERIFY) console.log('\nDry-run. Puis --apply pour écrire, et --verify pour contrôler.');
})();
