import { useEffect, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ExternalLink,
  Shield,
  Star,
  X,
} from 'lucide-react';
import type { CryptoCard } from '../types/card';
import { fetchCardById, fetchCardArticle, fetchCardsByBrand } from '../lib/supabase';
import SmartCardImage from '../components/SmartCardImage';
import CryptoIcon from '../components/CryptoIcon';

import { useAppStore } from '../store/useAppStore';
import { useLocalizedRoute } from '../hooks/useLocalizedRoute';
import { useLanguage } from '../hooks/useLanguage';
import { useSeoMeta } from '../hooks/useSeoMeta';
import MarketInsight from '../components/MarketInsight';
import comparisonAllowlist from '../../scripts/comparison-allowlist.json';
import curatedCards from '../../scripts/curated-cards.json';

// Ne lier que des comparatifs prérendus (allowlist) : lier une paire hors allowlist
// pointe vers une page non prérendue = 404 (Google les recrawle en boucle).
const ALLOWED_PAIRS = new Set(comparisonAllowlist as string[]);
import { useHreflang } from '../hooks/useHreflang';
import Breadcrumb from '../components/Breadcrumb';
import { fmtEUR, fmtPct, translateRestriction, translateBadge } from '../utils/format';
import AffiliateButton from '../components/AffiliateButton';
import { getExtraLabel } from '../i18n/extrasLabels';
import { ROUTE_TRANSLATIONS } from '../i18n/types';
import { THEMATIC_ROUTES } from '../config/routes';
import { generateCardContent } from '../utils/cardContent';
import AutoLinker, { autoLinkHtml } from '../components/AutoLinker';
import { ALT_BRAND_MAP, type AltBrandId } from '../data/alternativesContent';

const CARD_SEGMENT: Record<string, string> = {
  fr: 'cartes', de: 'karten', es: 'tarjetas', it: 'carte', en: 'cards', pt: 'cartoes',
};
const HOME_LABEL: Record<string, string> = {
  fr: 'Accueil', de: 'Startseite', es: 'Inicio', it: 'Home', en: 'Home', pt: 'Início',
};
const OTHER_TIERS_LABEL: Record<string, string> = {
  fr: 'Autres cartes de cette marque',
  de: 'Weitere Karten dieser Marke',
  es: 'Otras tarjetas de esta marca',
  it: 'Altre carte di questo marchio',
  en: 'Other cards from this brand', pt: 'Outros cartões desta marca',
};
const SEE_ALL_TIERS_LABEL: Record<string, string> = {
  fr: 'Voir toutes les cartes',
  de: 'Alle Karten ansehen',
  es: 'Ver todas las tarjetas',
  it: 'Vedi tutte le carte',
  en: 'See all cards', pt: 'Ver todos os cartões',
};
const RELATED_LABEL: Record<string, string> = {
  fr: 'Pages liées', de: 'Verwandte Seiten', es: 'Páginas relacionadas',
  it: 'Pagine correlate', en: 'Related pages', pt: 'Páginas relacionadas',
};
const REVIEW_LINK_LABEL: Record<string, string> = {
  fr: 'Avis complet', de: 'Vollständige Bewertung', es: 'Reseña completa',
  it: 'Recensione completa', en: 'Full review', pt: 'Análise completa',
};
// Brand label for SEO titles (brandId → display). Only 'crypto-com' needs an
// override; other brandIds prettify correctly from the slug. Used to prefix the
// brand on tier/model cards whose name omits it (e.g. "Midnight Blue" →
// "Crypto.com Midnight Blue", "Krak Card" → "Kraken Krak Card") so the SERP
// title matches brand queries ("crypto com midnight blue card", "kraken").
const BRAND_LABEL: Record<string, string> = {
  'crypto-com': 'Crypto.com',
};
function brandedTitleName(name: string, brandId?: string): string {
  if (!brandId) return name;
  const label = BRAND_LABEL[brandId]
    ?? brandId.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
  const firstTok = label.toLowerCase().split(/[\s.]+/)[0];
  return name.toLowerCase().includes(firstTok) ? name : `${label} ${name}`;
}
// ── Generated-content section labels ─────────────────────────────────────────
const OVERVIEW_LABEL: Record<string, string> = {
  fr: 'Présentation', de: 'Beschreibung', es: 'Descripción', it: 'Descrizione', en: 'Overview', pt: 'Apresentação',
};
const FORWHO_LABEL: Record<string, string> = {
  fr: 'Pour qui est cette carte ?',
  de: 'Für wen ist diese Karte?',
  es: '¿Para quién es esta tarjeta?',
  it: 'Per chi è questa carta?',
  en: 'Who is this card for?', pt: 'Para quem é este cartão?',
};
const PROS_LABEL: Record<string, string> = {
  fr: 'Avantages', de: 'Vorteile', es: 'Ventajas', it: 'Vantaggi', en: 'Advantages', pt: 'Vantagens',
};
const CONS_LABEL: Record<string, string> = {
  fr: 'Inconvénients', de: 'Nachteile', es: 'Inconvenientes', it: 'Svantaggi', en: 'Disadvantages', pt: 'Desvantagens',
};
const FAQ_SECTION_LABEL: Record<string, string> = {
  fr: 'Questions fréquentes', de: 'Häufige Fragen', es: 'Preguntas frecuentes',
  it: 'Domande frequenti', en: 'FAQ', pt: 'Perguntas frequentes',
};
const COMPARISON_LABEL: Record<string, string> = {
  fr: 'Analyse comparative', de: 'Vergleichende Analyse', es: 'Análisis comparativo',
  it: 'Analisi comparativa', en: 'Comparative Analysis', pt: 'Análise comparativa',
};

// Editorial comparison pairs per card, used to build sidebar "Compare with..." links
const EDITORIAL_PAIRS = [
  'bingx-metal-card-vs-bybit-card',
  'bingx-metal-card-vs-okx-card',
  'bingx-metal-card-vs-nexo-card',
  'bybit-card-vs-nexo-card',
  'crypto-com-midnight-blue-vs-nexo-card',
  'crypto-com-ruby-steel-vs-nexo-card',
  'nexo-card-vs-wirex-elite',
  'binance-card-vs-bybit-card',
  'bybit-card-vs-crypto-com-midnight-blue',
  'coinbase-card-vs-nexo-card',
  'binance-card-vs-nexo-card',
  'bybit-card-vs-okx-card',
  'bybit-card-vs-wirex-elite',
  'bitpanda-card-vs-coinbase-card',
  'deblock-card-vs-nexo-card',
  'deblock-card-vs-coinbase-card',
  'deblock-card-vs-wirex-elite',
  'nexo-card-vs-revolut-metal',
  'bybit-card-vs-revolut-metal',
  'crypto-com-midnight-blue-vs-revolut-metal',
  'binance-standard-vs-revolut-metal',
  'kraken-krak-card-vs-nexo-card',
  'nexo-card-vs-okx-card',
  'bybit-card-vs-coinbase-card',
  'bitpanda-card-vs-revolut-metal',
  'gnosis-pay-card-vs-nexo-card',
  'gnosis-pay-card-vs-metamask-card',
];

const COMPARE_WITH_LABEL: Record<string, string> = {
  fr: 'Comparatifs', de: 'Vergleiche', es: 'Comparativas', it: 'Confronti', en: 'Comparisons', pt: 'Comparativos',
};

// Propagate be→fr and at→de aliases for all CardDetail maps
[CARD_SEGMENT, HOME_LABEL, OTHER_TIERS_LABEL, SEE_ALL_TIERS_LABEL,
 RELATED_LABEL, REVIEW_LINK_LABEL, OVERVIEW_LABEL, FORWHO_LABEL,
 PROS_LABEL, CONS_LABEL, FAQ_SECTION_LABEL, COMPARISON_LABEL, COMPARE_WITH_LABEL,
].forEach(m => { if (!m.be && m.fr) m.be = m.fr; if (!m.at && m.de) m.at = m.de; });

function pairToLabel(slug: string): string {
  return slug.split('-vs-').map(part =>
    part.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  ).join(' vs ');
}

// Valid market code keys for restriction display
const VALID_MARKET_KEYS = new Set(['fr', 'de', 'es', 'it', 'en', 'uk', 'us']);
// Map card id prefix → review slug (for "Full review" link)
const CARD_REVIEW_SLUG: Record<string, string> = {
  'bingx': 'bingx-metal-card',
  'crypto-com': 'crypto-com-visa-card',
  'nexo': 'nexo-card',
  'binance': 'binance-card',
  'bybit': 'bybit-card',
  'wirex': 'wirex-card',
  'bitpanda': 'bitpanda-card',
  'okx': 'okx-card',
  'coinbase': 'coinbase-card',
  'revolut': 'revolut-card',
  'kraken': 'kraken-card',
  'brighty': 'brighty-card',
  'gnosis': 'gnosis-pay-card',
  'metamask': 'metamask-card',
  'ledger': 'ledger-card',
  'trade-republic': 'trade-republic-card',
  'plutus': 'plutus-card',
  'deblock': 'deblock-card',
  'bleap': 'bleap-card',
};

/**
 * Indexation des fiches cartes (révisé 2026-11, récup. core update) :
 * Après le November 2026 Core Update, le stock de fiches minces/obscures (émetteurs
 * inconnus, trust < 40, contenu généré, aucune revue) tire la qualité du site vers
 * le bas. On NOINDEX ces fiches pour concentrer l'autorité sur les pages à vraie
 * valeur. Règle : thin = trust_score < threshold ET absente de la liste curatée
 * (cartes revues / marques hub) — définie dans scripts/curated-cards.json (source
 * unique, partagée avec le générateur de sitemaps). Les fiches curatées restent
 * indexées même à trust bas. (be/at restent noindex via useSeoMeta = doublons fr/de ;
 * les cartes indisponibles rendent "notFound" = noindex.)
 */
const CURATED_CARDS = new Set(curatedCards.curated as string[]);

// Cartes DISCONTINUÉES mais très recherchées (marque forte) : fiche gardée INDEXABLE
// avec traitement honnête « arrêtée + alternatives ». Source unique : curated-cards.json
// (partagée avec gen-card-sitemaps). Les autres cartes arrêtées restent noindex.
const DISCONTINUED_INDEXABLE = new Set((curatedCards as { discontinuedIndexable?: string[] }).discontinuedIndexable ?? []);

/**
 * Maps bad "card IDs" that were generated by AI in article links (e.g. /cartes/cashback)
 * to the correct thematic page slug for each language.
 */
const THEMATIC_SLUGS: Record<string, Record<string, string>> = {
  cashback:     { fr: 'carte-crypto-cashback',        de: 'krypto-karte-cashback',        es: 'tarjeta-cripto-cashback',          it: 'carta-cripto-cashback',        en: 'crypto-card-cashback', pt: 'cartao-crypto-cashback' },
  comparatif:   { fr: 'meilleure-carte-crypto',        de: 'beste-krypto-karte',            es: 'mejor-tarjeta-cripto',             it: 'migliore-carta-cripto',        en: 'best-crypto-card', pt: 'melhor-cartao-crypto' },
  meilleure:    { fr: 'meilleure-carte-crypto',        de: 'beste-krypto-karte',            es: 'mejor-tarjeta-cripto',             it: 'migliore-carta-cripto',        en: 'best-crypto-card', pt: 'melhor-cartao-crypto' },
  best:         { fr: 'meilleure-carte-crypto',        de: 'beste-krypto-karte',            es: 'mejor-tarjeta-cripto',             it: 'migliore-carta-cripto',        en: 'best-crypto-card', pt: 'melhor-cartao-crypto' },
  'sans-frais': { fr: 'carte-crypto-sans-frais',       de: 'krypto-karte-ohne-jahresgebuehr', es: 'tarjeta-cripto-sin-comisiones',  it: 'carta-cripto-senza-commissioni', en: 'crypto-card-no-fees', pt: 'cartao-crypto-sem-taxas' },
  'no-fees':    { fr: 'carte-crypto-sans-frais',       de: 'krypto-karte-ohne-jahresgebuehr', es: 'tarjeta-cripto-sin-comisiones',  it: 'carta-cripto-senza-commissioni', en: 'crypto-card-no-fees', pt: 'cartao-crypto-sem-taxas' },
  'sans-staking': { fr: 'carte-crypto-sans-staking',   de: 'krypto-karte-ohne-staking',      es: 'tarjeta-cripto-sin-staking',      it: 'carta-cripto-senza-staking',   en: 'crypto-card-no-staking', pt: 'cartao-crypto-sem-staking' },
  'no-staking': { fr: 'carte-crypto-sans-staking',    de: 'krypto-karte-ohne-staking',      es: 'tarjeta-cripto-sin-staking',      it: 'carta-cripto-senza-staking',   en: 'crypto-card-no-staking', pt: 'cartao-crypto-sem-staking' },
  virtuelle:    { fr: 'carte-crypto-virtuelle',        de: 'virtuelle-krypto-karte',         es: 'tarjeta-crypto-virtual',          it: 'carta-crypto-virtuale',        en: 'virtual-crypto-card', pt: 'cartao-crypto-virtual' },
  virtual:      { fr: 'carte-crypto-virtuelle',        de: 'virtuelle-krypto-karte',         es: 'tarjeta-crypto-virtual',          it: 'carta-crypto-virtuale',        en: 'virtual-crypto-card', pt: 'cartao-crypto-virtual' },
  debutant:     { fr: 'cartes-crypto-debutant',        de: 'krypto-karten-einsteiger',       es: 'tarjetas-crypto-principiante',    it: 'carte-crypto-principiante',    en: 'beginner-crypto-cards', pt: 'cartao-crypto-iniciantes' },
  beginner:     { fr: 'cartes-crypto-debutant',        de: 'krypto-karten-einsteiger',       es: 'tarjetas-crypto-principiante',    it: 'carte-crypto-principiante',    en: 'beginner-crypto-cards', pt: 'cartao-crypto-iniciantes' },
  france:       { fr: 'cartes-crypto-france',          de: 'krypto-karten-deutschland',      es: 'tarjetas-crypto-espana',          it: 'carte-crypto-italia',          en: 'crypto-cards-europe', pt: 'cartoes-crypto-portugal' },
};

export default function CardDetail() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation(['cards', 'common']);
  const { getRoute } = useLocalizedRoute();
  const lang = useLanguage();
  // be → fr content, at → de content (no blog articles in be/at)
  const contentLang = ({ be: 'fr', at: 'de' } as Record<string, string>)[lang] ?? lang;
  const dl = contentLang as 'fr' | 'de' | 'es' | 'it' | 'en';
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);

  const [card, setCard] = useState<CryptoCard | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [article, setArticle] = useState<any>(null);
  const [brandSiblings, setBrandSiblings] = useState<CryptoCard[]>([]);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setNotFound(false);
    fetchCardById(id, lang)
      .then((c) => {
        if (!c) setNotFound(true);
        else setCard(c);
      })
      .finally(() => setLoading(false));
  }, [id, lang]);

  useEffect(() => {
    if (id && contentLang) fetchCardArticle(id, contentLang).then(setArticle);
  }, [id, lang]);

  // Fetch other tiers from the same brand
  useEffect(() => {
    if (!card?.brandId) { setBrandSiblings([]); return; }
    fetchCardsByBrand(card.brandId, lang).then(all => {
      setBrandSiblings(all.filter(c => c.id !== card.id));
    });
  }, [card?.brandId, card?.id, lang]);

  // ── SEO: centralized via useSeoMeta ──────────────────────────────────────────
  const year = new Date().getFullYear();
  const FREE_LABEL: Record<string, string> = { fr: 'gratuit', de: 'kostenlos', es: 'gratis', it: 'gratuito', en: 'free', pt: 'grátis' };
  const DESC_TPL: Record<string, (name: string, issuer: string, cb: number, fees: number) => string> = {
    fr: (name, _issuer, cb, fees) => `${name} ${year} : ${cb > 0 ? `${cb}% de cashback` : 'sans cashback'}, ${fees === 0 ? '0€/an' : fees + ' €/an'}. Avis complet, test indépendant, avantages et limites. Comparateur gratuit ✓`,
    de: (name, _issuer, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% Cashback` : 'kein Cashback'}, ${fees === 0 ? FREE_LABEL.de : fees + ' €/Jahr'}. Vollständige Bewertung, Vor- und Nachteile, unabhängiges Fazit ✓`,
    es: (name, _issuer, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'sin cashback'}, ${fees === 0 ? FREE_LABEL.es : fees + ' €/año'}. Análisis completo, ventajas, inconvenientes y veredicto independiente ✓`,
    it: (name, _issuer, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'senza cashback'}, ${fees === 0 ? FREE_LABEL.it : fees + ' €/anno'}. Recensione completa, pro, contro e verdetto indipendente ✓`,
    en: (name, _issuer, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'no cashback'}, ${fees === 0 ? 'no annual fee' : fees + ' €/year'}. Full review, pros, cons, our verdict. Independent comparison ✓`,
    pt: (name, _issuer, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'sem cashback'}, ${fees === 0 ? FREE_LABEL.pt : fees + ' €/ano'}. Análise completa, prós, contras e veredicto independente ✓`,
  };
  // Benefit-led title (CTR): lead with cashback % or "free" + year, not a flat "Name, Review 2026".
  const TITLE_TPL: Record<string, (name: string, cb: number, fees: number) => string> = {
    fr: (name, cb, fees) => `${name} ${year} : ${cb > 0 ? `${cb}% cashback` : 'avis & frais'}, ${fees === 0 ? 'sans frais' : fees + '€/an'} | TopCryptoCards`,
    de: (name, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% Cashback` : 'Test & Gebühren'}, ${fees === 0 ? 'kostenlos' : fees + '€/Jahr'} | TopCryptoCards`,
    es: (name, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'opinión y comisiones'}, ${fees === 0 ? 'sin comisiones' : fees + '€/año'} | TopCryptoCards`,
    it: (name, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'recensione e costi'}, ${fees === 0 ? 'senza costi' : fees + '€/anno'} | TopCryptoCards`,
    en: (name, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'review & fees'}, ${fees === 0 ? 'no annual fee' : fees + '€/year'} | TopCryptoCards`,
    pt: (name, cb, fees) => `${name} ${year}: ${cb > 0 ? `${cb}% cashback` : 'análise e taxas'}, ${fees === 0 ? 'sem taxas' : fees + '€/ano'} | TopCryptoCards`,
  };
  // Headline cashback = the honest rate a user actually gets WITHOUT staking
  // (never the conditional premium tier) → consistent, no hype in the SERP snippet.
  const headlineCb = card ? (card.cashbackNoStaking || card.cashbackBase || 0) : 0;
  // Title: prefer the data-driven, benefit-led template over the (more generic,
  // sometimes stale) Supabase meta_title → consistent CTR snippet across all cards.
  const titleName = card ? brandedTitleName(card.name, card.brandId) : '';
  // Carte arrêtée : titre/desc honnêtes « arrêtée — alternatives » (capte la recherche de marque).
  const isDiscontinued = !!card && card.status === 'discontinued';
  const discontinuedIndexable = isDiscontinued && DISCONTINUED_INDEXABLE.has(card!.id);
  const DISC_TITLE: Record<string, (n: string) => string> = {
    fr: n => `${n} : carte arrêtée en ${year} — alternatives | TopCryptoCards`,
    de: n => `${n} ${year} eingestellt — Alternativen | TopCryptoCards`,
    es: n => `${n}: descatalogada en ${year} — alternativas | TopCryptoCards`,
    it: n => `${n}: carta dismessa nel ${year} — alternative | TopCryptoCards`,
    en: n => `${n} discontinued in ${year} — best alternatives | TopCryptoCards`,
    pt: n => `${n}: descontinuada em ${year} — alternativas | TopCryptoCards`,
  };
  const DISC_DESC: Record<string, (n: string) => string> = {
    fr: n => `La ${n} n'est plus disponible. Découvrez les meilleures alternatives de cartes crypto en ${year} : cashback, frais et disponibilité comparés.`,
    de: n => `Die ${n} ist nicht mehr verfügbar. Die besten Krypto-Karten-Alternativen ${year}: Cashback, Gebühren und Verfügbarkeit im Vergleich.`,
    es: n => `La ${n} ya no está disponible. Descubre las mejores alternativas de tarjetas cripto en ${year}: cashback, comisiones y disponibilidad.`,
    it: n => `La ${n} non è più disponibile. Scopri le migliori alternative di carte crypto nel ${year}: cashback, costi e disponibilità a confronto.`,
    en: n => `The ${n} is no longer available. Discover the best crypto card alternatives in ${year}: cashback, fees and availability compared.`,
    pt: n => `O ${n} já não está disponível. Descobre as melhores alternativas de cartões crypto em ${year}: cashback, taxas e disponibilidade.`,
  };
  const seoTitle = !card
    ? 'TopCryptoCards'
    : isDiscontinued
      ? (DISC_TITLE[contentLang] ?? DISC_TITLE.en)(card.name)
      : (TITLE_TPL[contentLang] ?? TITLE_TPL.en)(titleName, headlineCb, card.annualFees);
  const seoDesc = !card
    ? ''
    : isDiscontinued
      ? (DISC_DESC[contentLang] ?? DISC_DESC.en)(card.name)
      : (article?.meta_description || (DESC_TPL[contentLang] ?? DESC_TPL.en)(card.name, card.issuer, headlineCb, card.annualFees));
  // be/at auto-noindex via useSeoMeta (fr/de duplicates); notFound → noindex.
  // Fiche mince (récup. core update) : trust bas + non curatée → noindex.
  // Carte arrêtée : noindex SAUF si marque à fort trafic (allowlist) → page honnête « arrêtée + alternatives ».
  const isThinCard = !!card && card.trustScore != null && card.trustScore < curatedCards.threshold && !CURATED_CARDS.has(card.id);
  useSeoMeta({ title: seoTitle, description: seoDesc, image: card?.realCardImage || undefined, type: 'article', lang, noindex: notFound || isThinCard || (isDiscontinued && !discontinuedIndexable) || undefined });

  // ── Hreflang ─────────────────────────────────────────────────────────────────
  useHreflang(
    card ? l => `https://topcryptocards.eu/${l}/${CARD_SEGMENT[l as keyof typeof CARD_SEGMENT] || 'cards'}/${card.id}` : null,
    [card?.id],
  );

  // ── Schema.org FinancialProduct + AggregateRating ────────────────────────────
  useEffect(() => {
    if (!card) return;

    const schema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'FinancialProduct',
      name: card.name,
      inLanguage: lang,
      description: article?.excerpt || seoDesc,
      url: `https://topcryptocards.eu/${lang}/${CARD_SEGMENT[lang] || 'cards'}/${card.id}`,
      image: card.realCardImage || '',
      provider: { '@type': 'Organization', name: card.issuer },
      feesAndCommissionsSpecification: card.annualFees > 0
        ? `${card.annualFees} ${{ fr: '€/an', de: '€/Jahr', es: '€/año', it: '€/anno', en: '€/year' }[dl] ?? '€/year'}`
        : ({ fr: 'Gratuit', de: 'Kostenlos', es: 'Gratis', it: 'Gratuito', en: 'Free' }[dl] ?? 'Free'),
      offers: {
        '@type': 'Offer',
        price: String(card.annualFees || 0),
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
      },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Cashback', value: `${headlineCb}%` },
        { '@type': 'PropertyValue', name: 'Network', value: card.cardNetwork || 'Visa/Mastercard' },
      ],
    };

    document.getElementById('schema-financial-product')?.remove();
    const schemaEl = document.createElement('script');
    schemaEl.id = 'schema-financial-product';
    schemaEl.type = 'application/ld+json';
    schemaEl.textContent = JSON.stringify(schema);
    document.head.appendChild(schemaEl);

    return () => {
      document.getElementById('schema-financial-product')?.remove();
    };
  }, [card, article, lang, seoDesc]);

  // ── Schema.org FAQPage, uses generateCardContent for rich 5-question FAQ ───
  useEffect(() => {
    if (!card) return;

    const { faq } = generateCardContent(card, lang);
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    };

    document.getElementById('schema-faq-card')?.remove();
    const faqEl = document.createElement('script');
    faqEl.id = 'schema-faq-card';
    faqEl.type = 'application/ld+json';
    faqEl.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(faqEl);

    return () => { document.getElementById('schema-faq-card')?.remove(); };
  }, [card, lang]);

  // BreadcrumbList schema is emitted by the <Breadcrumb> component (single source).

  if (loading) {
    return (
      <div className="container-app py-12 max-w-4xl">
        <div className="animate-pulse space-y-6">
          <div className="h-6 bg-bg-elevated rounded w-32" />
          <div className="flex gap-6">
            <div className="h-48 w-72 bg-bg-elevated rounded-2xl shrink-0" />
            <div className="flex-1 space-y-3">
              <div className="h-8 bg-bg-elevated rounded w-1/2" />
              <div className="h-5 bg-bg-elevated rounded w-1/3" />
              <div className="h-24 bg-bg-elevated rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !card) {
    // If the ID is a known thematic keyword (e.g. /cartes/cashback from AI-generated links),
    // silently redirect to the correct thematic page instead of showing "not found".
    if (id && THEMATIC_SLUGS[id]) {
      const slug = THEMATIC_SLUGS[id][lang] || THEMATIC_SLUGS[id].en;
      return <Navigate to={`/${lang}/${slug}`} replace />;
    }
    return (
      <div className="container-app py-24 text-center">
        <Shield className="w-14 h-14 text-slate-500 mx-auto mb-4" />
        <h1 className="text-3xl font-display font-bold text-white mb-2">
          {t('common:card_not_found_title')}
        </h1>
        <p className="text-slate-400 mb-8">{t('common:card_not_found_desc')}</p>
        <Link to={getRoute('compare')} className="btn-primary">
          <ArrowLeft className="w-4 h-4" />
          {t('common:btn_back')}
        </Link>
      </div>
    );
  }

  const isFav = favorites.includes(card.id);

  // Only show the restriction for the CURRENT page language's market.
  // Keys like note_fr, note_en, vip_only, cashback_standard are meta-data, not market flags.
  // Showing FR restrictions on a DE page (and vice-versa) is confusing and irrelevant.
  const restrictionEntries = Object.entries(card.marketRestrictions)
    .filter(([k, v]) => k === lang && VALID_MARKET_KEYS.has(k) && typeof v === 'string' && v.length > 0);

  // Localized card-level note (from note_fr, note_de, note_en…)
  const localNote: string | undefined =
    (card.marketRestrictions[`note_${lang}`] as string | undefined) ||
    (card.marketRestrictions['note_en'] as string | undefined) ||
    undefined;

  // Review slug for this card (keyed by brand prefix)
  const reviewSlugKey = Object.keys(CARD_REVIEW_SLUG).find(prefix => card.id.startsWith(prefix));
  const reviewSlug = reviewSlugKey ? CARD_REVIEW_SLUG[reviewSlugKey] : undefined;

  // Split article content into 3 parts:
  // 1. Pure article body (before thematic links)
  // 2. Thematic + comparison injected links
  // 3. FAQ (rendered last)
  const content = article?.content || '';
  const thematicSep = '<div class="see-also-thematic"';
  const faqSep = '<div data-faq="v1"';
  const thematicIdx = content.indexOf(thematicSep);
  const faqIdx = content.indexOf(faqSep);
  const rawArticleBodyHtml = thematicIdx > 0 ? content.slice(0, thematicIdx) : content;
  const brandsSlugForAutoLink = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS]?.brands ?? 'brands';
  const articleBodyHtml = rawArticleBodyHtml
    ? autoLinkHtml(rawArticleBodyHtml, lang, brandsSlugForAutoLink)
    : rawArticleBodyHtml;
  const injectedLinksHtml = thematicIdx > 0
    ? (faqIdx > 0 ? content.slice(thematicIdx, faqIdx) : content.slice(thematicIdx))
    : '';
  const articleFaqHtml = faqIdx > 0 ? content.slice(faqIdx) : '';

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="container-app pt-6 pb-2">
        <Breadcrumb items={[
          { label: HOME_LABEL[lang] || 'Home', href: `/${lang}` },
          { label: t('common:card_detail_back'), href: getRoute('compare') },
          { label: card.name },
        ]} />
      </div>

      {/* Carte arrêtée : bandeau honnête + alternatives (récupère la recherche de marque). */}
      {isDiscontinued && (() => {
        const altCfg = card.brandId ? ALT_BRAND_MAP[card.brandId as AltBrandId] : undefined;
        const altSlug = altCfg ? (altCfg.slugs[lang] ?? altCfg.slugs['fr']) : undefined;
        const B: Record<string, { t: string; b: string; alt: string; cmp: string }> = {
          fr: { t: `La ${card.name} n'est plus disponible`, b: `Cette carte a été arrêtée. Voici des alternatives crypto actives en ${year}.`, alt: altCfg ? `Alternatives à ${altCfg.displayName}` : '', cmp: 'Comparer toutes les cartes' },
          de: { t: `Die ${card.name} ist nicht mehr verfügbar`, b: `Diese Karte wurde eingestellt. Hier sind aktive Krypto-Alternativen ${year}.`, alt: altCfg ? `${altCfg.displayName} Alternativen` : '', cmp: 'Alle Karten vergleichen' },
          es: { t: `La ${card.name} ya no está disponible`, b: `Esta tarjeta fue descatalogada. Aquí tienes alternativas cripto activas en ${year}.`, alt: altCfg ? `Alternativas a ${altCfg.displayName}` : '', cmp: 'Comparar todas las tarjetas' },
          it: { t: `La ${card.name} non è più disponibile`, b: `Questa carta è stata dismessa. Ecco alternative crypto attive nel ${year}.`, alt: altCfg ? `Alternative a ${altCfg.displayName}` : '', cmp: 'Confronta tutte le carte' },
          en: { t: `The ${card.name} is no longer available`, b: `This card has been discontinued. Here are active crypto alternatives in ${year}.`, alt: altCfg ? `${altCfg.displayName} alternatives` : '', cmp: 'Compare all cards' },
          pt: { t: `O ${card.name} já não está disponível`, b: `Este cartão foi descontinuado. Eis alternativas crypto ativas em ${year}.`, alt: altCfg ? `Alternativas ao ${altCfg.displayName}` : '', cmp: 'Comparar todos os cartões' },
        };
        const c = B[contentLang] ?? B.en;
        return (
          <div className="container-app pt-2">
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
              <p className="font-semibold text-amber-300">⚠ {c.t}</p>
              <p className="text-sm text-amber-200/80 mt-1">{c.b}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {altSlug && c.alt && (
                  <Link to={`/${lang}/${altSlug}`} className="btn-primary text-sm">🔄 {c.alt}</Link>
                )}
                <Link to={getRoute('compare')} className="btn-secondary text-sm">{c.cmp}</Link>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${card.colorPrimary}18 0%, ${card.colorSecondary}10 100%)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg/80 pointer-events-none" />
        <div className="container-app py-10 relative">
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <SmartCardImage card={card} size="lg" className="mx-auto md:mx-0 shrink-0" priority />
            <div className="flex-1 min-w-0">
              {card.badge && (
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3 border"
                  style={{
                    color: card.colorPrimary,
                    borderColor: `${card.colorPrimary}40`,
                    background: `${card.colorPrimary}12`,
                  }}
                >
                  {translateBadge(card.badge, lang)}
                </span>
              )}
              <h1 className="text-4xl font-display font-bold text-white mb-1">
                {card.name}
              </h1>
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="text-slate-400 text-lg">{card.issuer}</span>
                {card.brandId && (() => {
                  const brandsSlug = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS]?.brands ?? 'brands';
                  return (
                    <Link
                      to={`/${lang}/${brandsSlug}/${card.brandId}`}
                      className="inline-flex items-center gap-1 text-sm text-cyan-accent hover:underline font-medium"
                    >
                      {brandSiblings.length > 0
                        ? SEE_ALL_TIERS_LABEL[lang] || 'See all tiers'
                        : t('common:brand_page')}
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  );
                })()}
              </div>

              {card.virtualOnly && (
                <div className="mb-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  {t('cards:virtual_only_warning')}
                </div>
              )}

              {restrictionEntries.length > 0 && (
                <div className="mb-4 space-y-1">
                  {restrictionEntries.map(([market, reason]) => (
                    <div
                      key={market}
                      className="inline-flex items-start gap-2 px-3 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs mr-2"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>
                        <span className="font-semibold uppercase">{market}</span>, {translateRestriction(reason, lang)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
              {localNote && (
                <div className="mb-4 flex items-start gap-2 px-4 py-3 rounded-xl bg-amber-500/8 border border-amber-500/25 text-amber-300 text-sm max-w-xl">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{localNote}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => toggleFavorite(card.id)}
                  className={`btn-secondary ${isFav ? 'border-green-accent/50 text-green-accent' : ''}`}
                >
                  <Star className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                  {t('common:nav_favorites')}
                </button>
                <AffiliateButton card={card} lang={lang} label={t('common:quiz_see_offer')} source="card_detail" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-app py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main column */}
          <div className="lg:col-span-2 space-y-8">

            {/* Key stats */}
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                {t('cards:card_extras')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <StatCard label={t('cards:cashback_base')} value={fmtPct(card.cashbackBase)} />
                <StatCard
                  label={t('cards:cashback_premium')}
                  value={fmtPct(card.cashbackPremium)}
                  highlight
                  color={card.colorPrimary}
                />
                <StatCard
                  label={t('cards:card_fees')}
                  value={card.annualFees === 0 ? t('common:home_card_free') : fmtEUR(card.annualFees)}
                />
                <StatCard
                  label={t('cards:card_staking')}
                  value={card.stakingRequired === 0 ? t('common:compare_stat_none') : fmtEUR(card.stakingRequired)}
                />
                <StatCard label={t('cards:card_daily_limit')} value={fmtEUR(card.dailyLimit)} />
                <StatCard label={t('cards:card_network')} value={card.cardNetwork} />
              </div>
            </section>

            {/* ── Generated content (when no Supabase article) ─────────────── */}
            {!articleBodyHtml && (() => {
              const gen = generateCardContent(card, lang);
              return (
                <>
                  {/* Intro */}
                  <section>
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                      {OVERVIEW_LABEL[lang] || 'Overview'}
                    </h2>
                    <div className="card-surface p-6 rounded-2xl space-y-3">
                      {gen.intro.map((para, i) => (
                        <p key={i} className="text-slate-300 leading-relaxed">
                          <AutoLinker text={para} lang={lang} />
                        </p>
                      ))}
                    </div>
                  </section>

                  {/* Pour qui */}
                  {gen.forWhom.length > 0 && (
                    <section>
                      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                        {FORWHO_LABEL[lang] || 'Who is this card for?'}
                      </h2>
                      <div className="card-surface p-5 rounded-2xl mb-4">
                        <ul className="space-y-2.5">
                          {gen.forWhom.map((item, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                              <span className="text-cyan-accent font-bold shrink-0 mt-0.5">→</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Pros / Cons */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        {gen.pros.length > 0 && (
                          <div className="card-surface p-5 rounded-2xl">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-green-accent mb-3">
                              {PROS_LABEL[lang] || 'Advantages'}
                            </h3>
                            <ul className="space-y-2">
                              {gen.pros.map((pro, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                  <Check className="w-4 h-4 text-green-accent shrink-0 mt-0.5" />
                                  <span>{pro}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {gen.cons.length > 0 && (
                          <div className="card-surface p-5 rounded-2xl">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-red-400 mb-3">
                              {CONS_LABEL[lang] || 'Disadvantages'}
                            </h3>
                            <ul className="space-y-2">
                              {gen.cons.map((con, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                                  <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                                  <span>{con}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </section>
                  )}

                  {/* Comparative analysis paragraph */}
                  {gen.comparison && (
                    <section>
                      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                        {COMPARISON_LABEL[lang] || 'Comparative Analysis'}
                      </h2>
                      <div className="card-surface p-6 rounded-2xl">
                        <p className="text-slate-300 leading-relaxed">
                          <AutoLinker text={gen.comparison} lang={lang} />
                        </p>
                        {/* Thematic links inline based on card properties */}
                        {(() => {
                          const thematicLinks: { theme: string; label: string }[] = [];
                          if (card.annualFees === 0) thematicLinks.push({ theme: 'no-fees', label: { fr: 'cartes sans frais annuels', de: 'Karten ohne Jahresgebühr', es: 'tarjetas sin comisiones', it: 'carte senza commissioni', en: 'no annual fee cards' }[dl] ?? 'no-fee cards' });
                          if (card.cashbackBase > 0) thematicLinks.push({ theme: 'cashback', label: { fr: 'meilleures cartes cashback', de: 'beste Cashback-Karten', es: 'mejores tarjetas cashback', it: 'migliori carte cashback', en: 'best cashback cards' }[dl] ?? 'cashback cards' });
                          if (card.stakingRequired === 0) thematicLinks.push({ theme: 'no-staking', label: { fr: 'cartes sans staking', de: 'Karten ohne Staking', es: 'tarjetas sin staking', it: 'carte senza staking', en: 'no-staking cards' }[dl] ?? 'no-staking cards' });
                          if (card.extras?.includes('virtual_only')) thematicLinks.push({ theme: 'virtual', label: { fr: 'cartes virtuelles', de: 'virtuelle Karten', es: 'tarjetas virtuales', it: 'carte virtuali', en: 'virtual cards' }[dl] ?? 'virtual cards' });
                          if (card.extras?.some(e => ['lounge_access', 'travel_insurance'].includes(e))) thematicLinks.push({ theme: 'travel', label: { fr: 'cartes de voyage', de: 'Reisekarten', es: 'tarjetas de viaje', it: 'carte da viaggio', en: 'travel cards' }[dl] ?? 'travel cards' });

                          const validLinks = thematicLinks
                            .filter(({ theme }) => THEMATIC_ROUTES[theme]?.[lang as keyof (typeof THEMATIC_ROUTES)[string]])
                            .slice(0, 3);

                          if (validLinks.length === 0) return null;
                          const prefix: Record<string, string> = {
                            fr: 'Voir aussi :',
                            pt: 'Ver também:',
                            de: 'Siehe auch:',
                            es: 'Ver también:',
                            it: 'Vedi anche:',
                            en: 'See also:',
                          };
                          return (
                            <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                              {prefix[dl] ?? prefix.en}{' '}
                              {validLinks.map(({ theme, label }, i) => {
                                const slug = THEMATIC_ROUTES[theme]?.[lang as keyof (typeof THEMATIC_ROUTES)[string]];
                                return (
                                  <span key={theme}>
                                    {i > 0 && ', '}
                                    <Link to={`/${lang}/${slug}`} className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors">
                                      {label}
                                    </Link>
                                  </span>
                                );
                              })}
                              {'.'}
                            </p>
                          );
                        })()}
                      </div>
                    </section>
                  )}
                </>
              );
            })()}

            {/* Article body (pure content, no links, no FAQ), Supabase articles */}
            <style>{`
              .card-article h2 { font-size: 1.5rem; font-weight: 700; color: #ffffff; margin: 2rem 0 0.75rem; }
              .card-article h3 { font-size: 1.2rem; font-weight: 600; color: #e2e8f0; margin: 1.5rem 0 0.5rem; }
              .card-article p  { margin-bottom: 1rem; line-height: 1.7; }
              .card-article ul, .card-article ol { margin: 0.75rem 0 1rem 1.5rem; }
              .card-article li { margin-bottom: 0.4rem; }
            `}</style>
            {articleBodyHtml && (
              <div
                className="card-surface card-article p-6"
                dangerouslySetInnerHTML={{ __html: articleBodyHtml }}
              />
            )}

            {/* Availability */}
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                {t('common:card_detail_availability')}
              </h2>
              <div className="grid grid-cols-2 gap-2">
                <Pill ok={card.availableFrance} label={t('cards:card_available_france')} />
                <Pill ok={card.availableEU} label={t('cards:card_available_eu')} />
                <Pill ok={card.freeWithdrawals} label={t('cards:card_free_withdrawals')} />
                <Pill ok={card.stakingRequired === 0} label={t('common:filter_no_staking')} />
              </div>
            </section>

            {/* Market-specific info (regulator, currency, local crypto tax) */}
            <MarketInsight lang={lang} subject={card.name} />

            {/* Extras */}
            {card.extras.filter((e) => e !== 'virtual_only').length > 0 && (
              <section>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                  {t('cards:card_extras')}
                </h2>
                <ul className="space-y-2">
                  {card.extras
                    .filter((e) => e !== 'virtual_only')
                    .map((e) => (
                      <li key={e} className="flex items-start gap-2 text-slate-300">
                        <Check className="w-4 h-4 text-green-accent shrink-0 mt-0.5" />
                        <span>{getExtraLabel(e, lang)}</span>
                      </li>
                    ))}
                </ul>
              </section>
            )}

            {/* Supported cryptos */}
            {card.cryptos.length > 0 && (
              <section>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                  {t('cards:card_cryptos')}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {card.cryptos.map((c) => {
                    const sym = c.toLowerCase();
                    const hasCryptoPage = ['btc','eth','xrp','bnb','sol','ada','avax','doge','usdt','usdc'].includes(sym);
                    const badge = (
                      <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-bg-elevated border border-bg-border hover:border-cyan-accent/40 transition-colors">
                        <CryptoIcon symbol={c} size={16} />
                        <span className="text-sm text-slate-300 font-medium">{c}</span>
                      </div>
                    );
                    return hasCryptoPage ? (
                      <Link key={c} to={`/${lang}/cryptos/${sym}`} title={c}>
                        {badge}
                      </Link>
                    ) : (
                      <div key={c}>{badge}</div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Thematic + comparison links, after card detail sections */}
            {injectedLinksHtml && (
              <div
                className="card-surface card-article p-6"
                dangerouslySetInnerHTML={{ __html: injectedLinksHtml }}
              />
            )}

            {/* FAQ, Generated (no article) */}
            {!articleBodyHtml && (() => {
              const { faq } = generateCardContent(card, lang);
              return (
                <section>
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                    {FAQ_SECTION_LABEL[lang] || 'FAQ'}
                  </h2>
                  <div className="space-y-2">
                    {faq.map((item, i) => (
                      <details key={i} className="card-surface rounded-xl overflow-hidden group">
                        <summary className="px-5 py-4 cursor-pointer flex items-center justify-between text-white font-medium text-sm hover:text-cyan-accent transition-colors list-none select-none">
                          <span>{item.q}</span>
                          <span className="text-slate-400 ml-4 shrink-0 transition-transform group-open:rotate-180">▾</span>
                        </summary>
                        <div className="px-5 pb-4 pt-3 text-sm text-slate-400 leading-relaxed border-t border-bg-border">
                          {item.a}
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              );
            })()}

            {/* FAQ, from Supabase article */}
            {articleFaqHtml && (
              <div
                className="card-surface card-article p-6"
                dangerouslySetInnerHTML={{ __html: articleFaqHtml }}
              />
            )}

          </div>

          {/* Sidebar */}
          <div className="space-y-6">

            {/* Other tiers from this brand */}
            {brandSiblings.length > 0 && (() => {
              const brandsSlug = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS]?.brands ?? 'brands';
              const cardsSlugSidebar = CARD_SEGMENT[lang] || 'cards';
              return (
                <div className="p-5 rounded-2xl border border-bg-border bg-bg-elevated space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {OTHER_TIERS_LABEL[lang] || 'Other tiers'}
                  </h3>
                  <div className="space-y-2">
                    {brandSiblings.map(sibling => {
                      const maxCb = Math.max(sibling.cashbackBase, sibling.cashbackNoStaking, sibling.cashbackPremium);
                      return (
                        <Link
                          key={sibling.id}
                          to={`/${lang}/${cardsSlugSidebar}/${sibling.id}`}
                          className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-bg-border/50 transition-colors group"
                        >
                          <SmartCardImage card={sibling} size="xs" className="shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-white truncate group-hover:text-cyan-accent transition-colors">
                              {sibling.tierLabel || sibling.name}
                            </div>
                            <div className="text-xs text-slate-400 flex gap-2">
                              {maxCb > 0 && <span className="text-green-accent">{maxCb}%</span>}
                              <span>
                                {sibling.annualFees === 0
                                  ? FREE_LABEL[lang] || 'Free'
                                  : `${sibling.annualFees}${{ fr: '€/an', de: '€/J.', es: '€/año', it: '€/anno', en: '€/yr' }[dl] ?? '€/yr'}`}
                              </span>
                            </div>
                          </div>
                          <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-slate-400 shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                  {card.brandId && (
                    <Link
                      to={`/${lang}/${brandsSlug}/${card.brandId}`}
                      className="block text-center text-xs text-cyan-accent hover:underline pt-1"
                    >
                      {SEE_ALL_TIERS_LABEL[lang] || 'See all tiers'} →
                    </Link>
                  )}
                </div>
              );
            })()}

            {/* ── Related pages ─────────────────────────────────── */}
            {(() => {
              const brandsSlug = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS]?.brands ?? 'brands';
              const reviewsSlug = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS]?.reviews ?? 'reviews';
              const hasCashback = card.cashbackPremium > 0 || card.cashbackBase > 0;
              const noFees = card.annualFees === 0;
              const noStaking = card.stakingRequired === 0;

              const isVirtual = card.virtualOnly === true;
              const isBeginnerFriendly = noFees && noStaking;

              const links: Array<{ to: string; icon: string; label: string }> = [];
              // Only add brand link here if the "Other tiers" box above is NOT shown
              // (to avoid the same link appearing twice in the sidebar)
              if (card.brandId && brandSiblings.length === 0)
                links.push({ to: `/${lang}/${brandsSlug}/${card.brandId}`, icon: '🏷️', label: t('common:brand_page') });
              if (reviewSlug)
                links.push({ to: `/${lang}/${reviewsSlug}/${reviewSlug}`, icon: '⭐', label: REVIEW_LINK_LABEL[lang] || 'Full review' });
              if (hasCashback)
                links.push({ to: `/${lang}/${THEMATIC_ROUTES.cashback[lang as keyof typeof THEMATIC_ROUTES.cashback] ?? 'crypto-card-cashback'}`, icon: '💰', label: t('common:cashback_cards') });
              if (noFees)
                links.push({ to: `/${lang}/${THEMATIC_ROUTES['no-fees'][lang as keyof typeof THEMATIC_ROUTES['no-fees']] ?? 'crypto-card-no-fees'}`, icon: '🆓', label: t('common:no_fee_cards') });
              if (noStaking)
                links.push({ to: `/${lang}/${THEMATIC_ROUTES['no-staking'][lang as keyof typeof THEMATIC_ROUTES['no-staking']] ?? 'crypto-card-no-staking'}`, icon: '🔓', label: t('common:no_staking_cards') });
              if (isVirtual)
                links.push({ to: `/${lang}/${THEMATIC_ROUTES.virtual[lang as keyof typeof THEMATIC_ROUTES.virtual] ?? 'virtual-crypto-card'}`, icon: '📱', label: t('common:virtual_cards') });
              if (isBeginnerFriendly)
                links.push({ to: `/${lang}/${THEMATIC_ROUTES.beginner[lang as keyof typeof THEMATIC_ROUTES.beginner] ?? 'beginner-crypto-cards'}`, icon: '🎯', label: t('common:beginner_cards') });
              if (hasCashback && !isVirtual)
                links.push({ to: `/${lang}/${THEMATIC_ROUTES.rewards[lang as keyof typeof THEMATIC_ROUTES.rewards] ?? 'crypto-card-rewards'}`, icon: '🎁', label: t('common:rewards_cards') });
              // Bitcoin guide link (connects to the enriched "bitcoin card" cluster).
              if (hasCashback && THEMATIC_ROUTES.bitcoin?.[lang as keyof typeof THEMATIC_ROUTES.bitcoin]) {
                const BTC_LABEL: Record<string, string> = {
                  fr: 'Cartes bitcoin', be: 'Cartes bitcoin', de: 'Bitcoin-Karten', at: 'Bitcoin-Karten',
                  es: 'Tarjetas bitcoin', it: 'Carte bitcoin', en: 'Bitcoin cards', pt: 'Cartões bitcoin',
                };
                links.push({ to: `/${lang}/${THEMATIC_ROUTES.bitcoin[lang as keyof typeof THEMATIC_ROUTES.bitcoin]}`, icon: '₿', label: BTC_LABEL[lang] ?? 'Bitcoin cards' });
              }
              if (!isVirtual)
                links.push({ to: `/${lang}/${THEMATIC_ROUTES.travel[lang as keyof typeof THEMATIC_ROUTES.travel] ?? 'crypto-card-travel'}`, icon: '✈️', label: t('common:travel_cards') });
              links.push({ to: `/${lang}/${THEMATIC_ROUTES['2026'][lang as keyof typeof THEMATIC_ROUTES['2026']] ?? 'best-crypto-card-2026'}`, icon: '🚀', label: t('common:cards_2026') });

              // Alternatives link
              if (card.brandId && ALT_BRAND_MAP[card.brandId as AltBrandId]) {
                const altConfig = ALT_BRAND_MAP[card.brandId as AltBrandId];
                const altSlug = altConfig.slugs[lang] ?? altConfig.slugs['fr'];
                const ALT_CD_LABEL: Record<string, string> = {
                  fr: `Alternatives à ${altConfig.displayName}`, be: `Alternatives à ${altConfig.displayName}`,
                  de: `${altConfig.displayName} Alternativen`, at: `${altConfig.displayName} Alternativen`,
                  es: `Alternativas a ${altConfig.displayName}`, it: `Alternative a ${altConfig.displayName}`,
                  en: `${altConfig.displayName} Alternatives`,
                };
                links.push({ to: `/${lang}/${altSlug}`, icon: '🔄', label: ALT_CD_LABEL[lang] ?? `${altConfig.displayName} Alternatives` });
              }

              // Calculator tools
              const rt2 = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS] ?? ROUTE_TRANSLATIONS.en;
              const CB_CALC_LABEL: Record<string, string> = { fr: 'Calculateur cashback', be: 'Calculateur cashback', de: 'Cashback-Rechner', at: 'Cashback-Rechner', es: 'Calculadora cashback', it: 'Calcolatore cashback', en: 'Cashback Calculator', pt: 'Calculadora de cashback' };
              const FEE_CALC_LABEL: Record<string, string> = { fr: 'Calculateur de frais', be: 'Calculateur de frais', de: 'Gebühren-Rechner', at: 'Gebühren-Rechner', es: 'Calculadora de tarifas', it: 'Calcolatore costi', en: 'Fee Calculator', pt: 'Calculadora de taxas' };
              links.push({ to: `/${lang}/${rt2.cashbackCalculator ?? 'crypto-card-cashback-calculator'}`, icon: '💰', label: CB_CALC_LABEL[lang] ?? 'Cashback Calculator' });
              links.push({ to: `/${lang}/${rt2.feeCalculator ?? 'crypto-card-fee-calculator'}`, icon: '📊', label: FEE_CALC_LABEL[lang] ?? 'Fee Calculator' });

              if (links.length === 0) return null;
              return (
                <div className="p-5 rounded-2xl border border-bg-border bg-bg-elevated space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    {RELATED_LABEL[lang] || 'Related pages'}
                  </h3>
                  {links.map(({ to, icon, label }) => (
                    <Link
                      key={to}
                      to={to}
                      className="flex items-center gap-2.5 py-2 px-2 rounded-lg hover:bg-bg-border/50 text-sm text-slate-300 hover:text-white transition-colors group"
                    >
                      <span className="text-base">{icon}</span>
                      <span className="flex-1 leading-tight">{label}</span>
                      <Check className="w-3 h-3 text-slate-500 group-hover:text-cyan-accent transition-colors" />
                    </Link>
                  ))}
                </div>
              );
            })()}

            {/* Trust score, hidden (enable when needed)
            {card && card.trustScore !== undefined && (
              <div className="p-5 rounded-2xl bg-bg-elevated border border-bg-border">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
                  {t('common:trust_score')}
                </h3>
                <TrustBadge card={card} variant="detail" />
              </div>
            )} */}

            {/* Comparison pair links */}
            {(() => {
              const cardId = card.id;
              const pairs = EDITORIAL_PAIRS.filter(pair => {
                const [a, b] = pair.split('-vs-');
                return (a === cardId || b === cardId) && ALLOWED_PAIRS.has(pair);
              }).slice(0, 4);
              if (pairs.length === 0) return null;
              const rt = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS] ?? ROUTE_TRANSLATIONS.en;
              const compSeg = rt.comparisons ?? 'compare';
              return (
                <div className="p-5 rounded-2xl border border-bg-border bg-bg-elevated space-y-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                    {COMPARE_WITH_LABEL[lang] || 'Comparisons'}
                  </h3>
                  {pairs.map(slug => (
                    <Link
                      key={slug}
                      to={`/${lang}/${compSeg}/${slug}`}
                      className="flex items-center gap-2.5 py-2 px-2 rounded-lg hover:bg-bg-border/50 text-sm text-slate-300 hover:text-cyan-accent transition-colors group"
                    >
                      <span className="text-base shrink-0">⚖️</span>
                      <span className="flex-1 leading-tight">{pairToLabel(slug)}</span>
                    </Link>
                  ))}
                </div>
              );
            })()}

            {/* CTA */}
            <div className="p-5 rounded-2xl border border-bg-border bg-bg-elevated">
              <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                {t('common:card_detail_cta_desc')}
              </p>
              <AffiliateButton card={card} lang={lang} label={t('common:quiz_see_offer')} source="card_detail" className="btn-primary w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight,
  color,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  color?: string;
}) {
  return (
    <div className="p-4 rounded-xl bg-bg-elevated border border-bg-border">
      <div className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">{label}</div>
      <div
        className={`text-lg font-semibold ${highlight ? '' : 'text-white'}`}
        style={highlight && color ? { color } : undefined}
      >
        {value}
      </div>
    </div>
  );
}

function Pill({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div
      className={`px-3 py-2 rounded-lg flex items-center gap-2 border text-sm ${
        ok
          ? 'bg-green-accent/5 border-green-accent/30 text-green-accent'
          : 'bg-bg-elevated border-bg-border text-slate-400'
      }`}
    >
      {ok ? <Check className="w-3.5 h-3.5 shrink-0" /> : <X className="w-3.5 h-3.5 shrink-0" />}
      {label}
    </div>
  );
}