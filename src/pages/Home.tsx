import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { computeTrustScore } from '../utils/trustScore';
import {
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  Heart,
  Plus,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Star,
  X,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useLocalizedRoute } from '../hooks/useLocalizedRoute';
import { useLanguage } from '../hooks/useLanguage';
import { useSeoMeta } from '../hooks/useSeoMeta';
import { useHreflang } from '../hooks/useHreflang';
import { fmtEUR, fmtPct, translateBadge } from '../utils/format';
import { BRAND_CONFIG } from '../data/brandConfig';
const YEAR = new Date().getFullYear();
const COMPARE_PREFIX: Record<string, string> = {
  fr: 'comparer', be: 'comparer', de: 'vergleichen', at: 'vergleichen', es: 'comparar', it: 'confrontare', en: 'compare', pt: 'comparar',
};
const HOME_SEO: Record<string, { title: string; desc: string }> = {
  fr: { title: `Meilleure Carte Crypto France ${YEAR}, Cashback | TopCryptoCards`, desc: `Comparez 80+ cartes crypto en France ${YEAR} : jusqu'à 8 % cashback, sans frais annuels. Crypto.com, Nexo, Bybit, Revolut. Comparateur gratuit ✓` },
  be: { title: `Meilleure Carte Crypto Belgique ${YEAR}, Cashback | TopCryptoCards`, desc: `Comparez 80+ cartes crypto en Belgique ${YEAR} : cashback, frais, staking. Crypto.com, Nexo, Bybit, Gnosis Pay. Comparateur gratuit ✓` },
  de: { title: `Beste Krypto Karte Deutschland ${YEAR}, Cashback | TopCryptoCards`, desc: `80+ Krypto-Karten für Deutschland ${YEAR}: Bitcoin Karte, bis zu 8% Cashback, ohne Jahresgebühr, kein Staking. Gnosis Pay, Crypto.com, Nexo verglichen. Kostenlos ✓` },
  at: { title: `Beste Krypto Karte Österreich ${YEAR}, Cashback | TopCryptoCards`, desc: `80+ Krypto-Karten für Österreich ${YEAR}: Bitcoin Karte, bis zu 8% Cashback, kein Staking. Bitpanda, Crypto.com, Nexo, Gnosis Pay verglichen. Kostenlos ✓` },
  es: { title: `Tarjeta Criptomonedas España ${YEAR}, Cashback | TopCryptoCards`, desc: `Compara 80+ tarjetas cripto en España ${YEAR}: hasta 8% cashback en BTC, sin cuota anual, sin staking. Gnosis Pay, Crypto.com, Nexo. Gratis ✓` },
  it: { title: `Migliore Carta Crypto Italia ${YEAR}, Top 10 | TopCryptoCards`, desc: `Migliore carta crypto in Italia nel ${YEAR}: carta bitcoin, fino all'8% cashback, 0€/anno, senza staking. Crypto.com, Nexo, Gnosis Pay confrontate. Confronto gratuito ✓` },
  en: { title: `Best Crypto Card UK ${YEAR}, Cashback | TopCryptoCards`, desc: `Compare 80+ crypto cards in the UK ${YEAR}: bitcoin card, up to 8% cashback, no annual fees, no staking. Gnosis Pay, Crypto.com, Nexo compared. Free ✓` },
  pt: { title: `Melhor Cartão Crypto Portugal ${YEAR}, Cashback | TopCryptoCards`, desc: `Compara 80+ cartões crypto em Portugal ${YEAR}: cartão bitcoin, até 8% cashback, sem anuidade, sem staking. Gnosis Pay, Crypto.com, Nexo comparados. Grátis ✓` },
};
import SmartCardImage from '../components/SmartCardImage';
import CardDetailDrawer from '../components/CardDetailDrawer';
import TrustBadge from '../components/TrustBadge';
import { ROUTE_TRANSLATIONS, displayLang } from '../i18n/types';
import { THEMATIC_ROUTES } from '../config/routes';

// Section "Explorer par type de carte", 11 thèmes × 5 langues
const THEME_GRID: Record<string, {
  title: string;
  items: { key: string; emoji: string; label: string; desc: string }[];
}> = {
  fr: {
    title: 'Explorer par type de carte',
    items: [
      { key: 'best',       emoji: '⭐', label: 'Meilleures cartes',        desc: 'Notre classement des meilleures cartes crypto du marché en 2026.' },
      { key: 'cashback',   emoji: '💰', label: 'Cashback élevé',            desc: 'Jusqu\'à 8 % de cashback en crypto sur vos dépenses quotidiennes.' },
      { key: 'no-fees',    emoji: '🆓', label: 'Sans frais annuels',        desc: 'MetaMask, Gnosis Pay, Brighty, gratuites et sans engagement.' },
      { key: 'no-staking', emoji: '🔓', label: 'Sans staking requis',       desc: 'Gagnez du cashback sans immobiliser de capital.' },
      { key: 'travel',     emoji: '✈️', label: 'Voyage & étranger',         desc: '0 % de frais de change et retraits DAB gratuits à l\'international.' },
      { key: 'rewards',    emoji: '🎁', label: 'Avantages & récompenses',   desc: 'Lounge aéroport, Netflix, Airbnb, les cartes les plus généreuses.' },
      { key: 'virtual',    emoji: '💳', label: 'Cartes virtuelles',         desc: 'Activables en moins de 5 minutes, compatible Apple Pay & Google Pay.' },
      { key: 'beginner',   emoji: '🌱', label: 'Pour les débutants',        desc: 'Inscription simple, zéro condition, idéal pour commencer.' },
      { key: '2026',       emoji: '🚀', label: 'Meilleures en 2026',        desc: 'Les cartes qui dominent le marché cette année.' },
      { key: 'no-kyc',     emoji: '🛡️', label: 'Sans KYC strict',          desc: 'Moins de vérifications, plus de rapidité d\'accès.' },
      { key: 'france',     emoji: '🇫🇷', label: 'Disponibles en France',   desc: 'Toutes les cartes conformes et accessibles depuis la France.' },
    ],
  },
  de: {
    title: 'Nach Kartentyp entdecken',
    items: [
      { key: 'best',       emoji: '⭐', label: 'Beste Karten',              desc: 'Unser Ranking der besten Krypto-Karten 2026.' },
      { key: 'cashback',   emoji: '💰', label: 'Hoher Cashback',            desc: 'Bis zu 8 % Cashback in Krypto auf Alltagsausgaben.' },
      { key: 'no-fees',    emoji: '🆓', label: 'Ohne Jahresgebühr',         desc: 'MetaMask, Gnosis Pay, Brighty, kostenlos und unverbindlich.' },
      { key: 'no-staking', emoji: '🔓', label: 'Ohne Staking',              desc: 'Cashback ohne Kapitalbindung durch Staking.' },
      { key: 'travel',     emoji: '✈️', label: 'Reise & Ausland',           desc: '0 % Wechselgebühren und kostenlose Geldautomaten-Abhebungen weltweit.' },
      { key: 'rewards',    emoji: '🎁', label: 'Prämien & Vorteile',        desc: 'Flughafen-Lounge, Netflix, Airbnb, die großzügigsten Karten.' },
      { key: 'virtual',    emoji: '💳', label: 'Virtuelle Karten',          desc: 'In unter 5 Minuten aktivierbar, mit Apple Pay & Google Pay.' },
      { key: 'beginner',   emoji: '🌱', label: 'Für Einsteiger',            desc: 'Einfache Registrierung, keine Bedingungen, ideal zum Starten.' },
      { key: '2026',       emoji: '🚀', label: 'Beste 2026',                desc: 'Die Karten, die den Markt dieses Jahr dominieren.' },
      { key: 'no-kyc',     emoji: '🛡️', label: 'Ohne strenges KYC',        desc: 'Weniger Prüfungen, schnellerer Zugang.' },
      { key: 'france',     emoji: '🇩🇪', label: 'In Deutschland verfügbar', desc: 'Alle konformen Karten für den deutschen Markt.' },
    ],
  },
  es: {
    title: 'Explorar por tipo de tarjeta',
    items: [
      { key: 'best',       emoji: '⭐', label: 'Mejores tarjetas',          desc: 'Nuestro ranking de las mejores tarjetas crypto de 2026.' },
      { key: 'cashback',   emoji: '💰', label: 'Alto cashback',             desc: 'Hasta un 8 % de cashback en crypto en tus gastos diarios.' },
      { key: 'no-fees',    emoji: '🆓', label: 'Sin comisiones anuales',    desc: 'MetaMask, Gnosis Pay, Brighty, gratuitas y sin compromiso.' },
      { key: 'no-staking', emoji: '🔓', label: 'Sin staking requerido',     desc: 'Gana cashback sin inmovilizar capital.' },
      { key: 'travel',     emoji: '✈️', label: 'Viaje & extranjero',        desc: '0 % de comisiones de cambio y retiros gratuitos en cajeros.' },
      { key: 'rewards',    emoji: '🎁', label: 'Ventajas & recompensas',    desc: 'Sala VIP, Netflix, Airbnb, las tarjetas más generosas.' },
      { key: 'virtual',    emoji: '💳', label: 'Tarjetas virtuales',        desc: 'Activables en menos de 5 minutos, compatible con Apple Pay.' },
      { key: 'beginner',   emoji: '🌱', label: 'Para principiantes',        desc: 'Registro sencillo, sin condiciones, ideal para empezar.' },
      { key: '2026',       emoji: '🚀', label: 'Mejores en 2026',           desc: 'Las tarjetas que dominan el mercado este año.' },
      { key: 'no-kyc',     emoji: '🛡️', label: 'Sin KYC estricto',         desc: 'Menos verificaciones, acceso más rápido.' },
      { key: 'france',     emoji: '🇪🇸', label: 'Disponibles en España',   desc: 'Todas las tarjetas conformes y accesibles desde España.' },
    ],
  },
  pt: {
    title: 'Explorar por tipo de cartão',
    items: [
      { key: 'best',       emoji: '⭐', label: 'Melhores cartões',         desc: 'O nosso ranking dos melhores cartões crypto de 2026.' },
      { key: 'cashback',   emoji: '💰', label: 'Cashback alto',            desc: 'Até 8 % de cashback em crypto nos teus gastos do dia a dia.' },
      { key: 'no-fees',    emoji: '🆓', label: 'Sem anuidade',             desc: 'MetaMask, Gnosis Pay, Brighty, gratuitos e sem compromisso.' },
      { key: 'no-staking', emoji: '🔓', label: 'Sem staking exigido',      desc: 'Ganha cashback sem imobilizar capital.' },
      { key: 'travel',     emoji: '✈️', label: 'Viagem & estrangeiro',     desc: '0 % de taxas de câmbio e levantamentos gratuitos no estrangeiro.' },
      { key: 'rewards',    emoji: '🎁', label: 'Vantagens & recompensas',  desc: 'Lounge de aeroporto, Netflix, Airbnb, os cartões mais generosos.' },
      { key: 'virtual',    emoji: '💳', label: 'Cartões virtuais',         desc: 'Ativáveis em menos de 5 minutos, compatível com Apple Pay.' },
      { key: 'beginner',   emoji: '🌱', label: 'Para iniciantes',          desc: 'Registo simples, sem condições, ideal para começar.' },
      { key: '2026',       emoji: '🚀', label: 'Melhores em 2026',         desc: 'Os cartões que dominam o mercado este ano.' },
      { key: 'no-kyc',     emoji: '🛡️', label: 'Sem KYC rigoroso',        desc: 'Menos verificações, acesso mais rápido.' },
      { key: 'france',     emoji: '🇵🇹', label: 'Disponíveis em Portugal',  desc: 'Todos os cartões conformes e acessíveis a partir de Portugal.' },
    ],
  },
  it: {
    title: 'Esplora per tipo di carta',
    items: [
      { key: 'best',       emoji: '⭐', label: 'Migliori carte',            desc: 'La nostra classifica delle migliori carte crypto del 2026.' },
      { key: 'cashback',   emoji: '💰', label: 'Alto cashback',             desc: 'Fino all\'8 % di cashback in crypto sulle spese quotidiane.' },
      { key: 'no-fees',    emoji: '🆓', label: 'Senza costi annuali',       desc: 'MetaMask, Gnosis Pay, Brighty, gratuite e senza impegno.' },
      { key: 'no-staking', emoji: '🔓', label: 'Senza staking richiesto',   desc: 'Guadagna cashback senza immobilizzare capitale.' },
      { key: 'travel',     emoji: '✈️', label: 'Viaggio & estero',          desc: '0 % di commissioni di cambio e prelievi ATM gratuiti.' },
      { key: 'rewards',    emoji: '🎁', label: 'Vantaggi & premi',          desc: 'Lounge aeroporto, Netflix, Airbnb, le carte più generose.' },
      { key: 'virtual',    emoji: '💳', label: 'Carte virtuali',            desc: 'Attivabili in meno di 5 minuti, compatibili con Apple Pay.' },
      { key: 'beginner',   emoji: '🌱', label: 'Per principianti',          desc: 'Registrazione semplice, nessuna condizione, ideale per iniziare.' },
      { key: '2026',       emoji: '🚀', label: 'Migliori nel 2026',         desc: 'Le carte che dominano il mercato quest\'anno.' },
      { key: 'no-kyc',     emoji: '🛡️', label: 'Senza KYC rigido',         desc: 'Meno verifiche, accesso più rapido.' },
      { key: 'france',     emoji: '🇮🇹', label: 'Disponibili in Italia',   desc: 'Tutte le carte conformi e accessibili dall\'Italia.' },
    ],
  },
  en: {
    title: 'Explore by card type',
    items: [
      { key: 'best',       emoji: '⭐', label: 'Best cards',                desc: 'Our ranking of the best crypto cards on the market in 2026.' },
      { key: 'cashback',   emoji: '💰', label: 'High cashback',             desc: 'Up to 8% cashback in crypto on your everyday spending.' },
      { key: 'no-fees',    emoji: '🆓', label: 'No annual fees',            desc: 'MetaMask, Gnosis Pay, Brighty, free and commitment-free.' },
      { key: 'no-staking', emoji: '🔓', label: 'No staking required',       desc: 'Earn cashback without locking up capital.' },
      { key: 'travel',     emoji: '✈️', label: 'Travel & abroad',           desc: '0% foreign exchange fees and free ATM withdrawals worldwide.' },
      { key: 'rewards',    emoji: '🎁', label: 'Rewards & perks',           desc: 'Airport lounge, Netflix, Airbnb, the most generous cards.' },
      { key: 'virtual',    emoji: '💳', label: 'Virtual cards',             desc: 'Activated in under 5 minutes, compatible with Apple Pay.' },
      { key: 'beginner',   emoji: '🌱', label: 'For beginners',             desc: 'Simple sign-up, no conditions, perfect to start.' },
      { key: '2026',       emoji: '🚀', label: 'Best in 2026',              desc: 'The cards dominating the market this year.' },
      { key: 'no-kyc',     emoji: '🛡️', label: 'No strict KYC',            desc: 'Fewer checks, faster access.' },
      { key: 'france',     emoji: '🇬🇧', label: 'Available in Europe',     desc: 'All compliant cards accessible across Europe.' },
    ],
  },
};
// BE: same as FR but with 'france' item replaced by 'belgium'
if (THEME_GRID.fr && !THEME_GRID.be) {
  THEME_GRID.be = {
    title: THEME_GRID.fr.title,
    items: THEME_GRID.fr.items.map(item =>
      item.key === 'france'
        ? { key: 'belgium', emoji: '🇧🇪', label: 'Disponibles en Belgique', desc: 'Toutes les cartes conformes et accessibles depuis la Belgique.' }
        : item
    ),
  };
}
// AT: same as DE but with 'france' item replaced by 'austria'
if (THEME_GRID.de && !THEME_GRID.at) {
  THEME_GRID.at = {
    title: THEME_GRID.de.title,
    items: THEME_GRID.de.items.map(item =>
      item.key === 'france'
        ? { key: 'austria', emoji: '🇦🇹', label: 'In Österreich verfügbar', desc: 'Alle konformen Karten für den österreichischen Markt.' }
        : item
    ),
  };
}
import type { CryptoCard } from '../types/card';

type FilterKey = 'all' | 'no_fees' | 'high_cashback' | 'no_staking' | 'france';

// ── Phase 3: brand-grouping labels ───────────────────────────────────────────
const TIERS_LABEL: Record<string, string> = {
  fr: 'cartes', be: 'cartes', de: 'Karten', at: 'Karten', es: 'tarjetas', it: 'carte', en: 'cards', pt: 'cartões',
};
const ABOUT_LABEL: Record<string, string> = {
  fr: 'À propos de', be: 'À propos de', de: 'Über', at: 'Über', es: 'Sobre', it: 'Su', en: 'About', pt: 'Sobre',
};
const UP_TO: Record<string, string> = {
  fr: "Jusqu'à", be: "Jusqu'à", de: 'Bis zu', at: 'Bis zu', es: 'Hasta', it: 'Fino a', en: 'Up to', pt: 'Até',
};
const FROM_LABEL: Record<string, string> = {
  fr: 'Dès', be: 'Dès', de: 'Ab', at: 'Ab', es: 'Desde', it: 'Da', en: 'From', pt: 'Desde',
};
export default function Home() {
  const cards = useAppStore((s) => s.cards);
  const selectedMarket = useAppStore((s) => s.selectedMarket);
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const compareSelection = useAppStore((s) => s.compareSelection);
  const toggleCompare = useAppStore((s) => s.toggleCompare);
  const clearCompare = useAppStore((s) => s.clearCompare);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [minTrust, setMinTrust] = useState<0 | 50 | 75>(0);
  const [sortBy, setSortBy] = useState<'trust' | 'cashback' | 'fees'>('trust');
  const [visibleCount, setVisibleCount] = useState(24);
  const [detail, setDetail] = useState<CryptoCard | null>(null);
  const navigate = useNavigate();
  const { t } = useTranslation('common');
  const { getRoute } = useLocalizedRoute();
  const lang = useLanguage();
  const dl = displayLang(lang); // be→fr, at→de for UI text/content
  // SEO meta is per-MARKET (lang), not per content-language: /be must say Belgique
  // (not France) and /at Österreich (not Deutschland), even though they reuse fr/de UI.
  const homeSeo = HOME_SEO[lang] || HOME_SEO[dl] || HOME_SEO.en;
  const brandsSlug = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS]?.brands ?? 'brands';
  // be/at homepage is the market front door (market filter + MarketInsight) → keep indexed.
  // /at and /be homepages: noindex since 2026-12-08 (Google treated /de as a
  // duplicate of /at and dropped /de); hreflang de-AT / fr-BE now point to /de and /fr.
  useSeoMeta({ title: homeSeo.title, description: homeSeo.desc, lang });

  // ── Hreflang ─────────────────────────────────────────────────────────────────
  useHreflang(l => `https://topcryptocards.eu/${l}`, []);

  useEffect(() => {
    const BASE = 'https://topcryptocards.eu';
    // WebSite schema with Sitelinks Searchbox
    const websiteSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'TopCryptoCards',
      url: `${BASE}/${lang}`,
      description: homeSeo.desc,
      inLanguage: lang,
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${BASE}/${lang}?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    };
    // Brand-voice one-liner — la phrase canonique que les modèles IA doivent
    // reprendre pour « qu'est-ce que TopCryptoCards » (cf. seo/your-site/brand-voice.md
    // + ai-visibility/perception.md). Présente verbatim dans le schema Organization
    // = description d'entité lue par ChatGPT/Perplexity/Gemini. Compte cohérent (80+).
    const ONELINER = {
      fr: "TopCryptoCards est un comparateur indépendant de cartes crypto couvrant 8 marchés européens, avec les frais réels, le cashback et la disponibilité par pays de plus de 80 cartes, vérifiés à la main et mis à jour en continu.",
      de: "TopCryptoCards ist ein unabhängiger Krypto-Karten-Vergleich für 8 europäische Märkte, mit echten Gebühren, Cashback und länderspezifischer Verfügbarkeit von über 80 Karten – handgeprüft und laufend aktualisiert.",
      es: "TopCryptoCards es un comparador independiente de tarjetas cripto que cubre 8 mercados europeos, con las comisiones reales, el cashback y la disponibilidad por país de más de 80 tarjetas, verificados a mano y actualizados de forma continua.",
      it: "TopCryptoCards è un comparatore indipendente di carte crypto che copre 8 mercati europei, con commissioni reali, cashback e disponibilità per paese di oltre 80 carte, verificati a mano e aggiornati di continuo.",
      en: "TopCryptoCards is an independent crypto card comparison site covering 8 European markets, with the real fees, cashback and country-by-country availability of 80+ cards, hand-checked and continuously updated.",
      pt: "A TopCryptoCards é um comparador independente de cartões crypto que cobre 8 mercados europeus, com as taxas reais, o cashback e a disponibilidade por país de mais de 80 cartões, verificados à mão e atualizados continuamente.",
    };
    const olLang = (dl === 'be' ? 'fr' : dl === 'at' ? 'de' : dl) as keyof typeof ONELINER;
    const oneLiner = ONELINER[olLang] || ONELINER.en;
    // Organization schema
    const orgSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'TopCryptoCards',
      url: BASE,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE}/logo.png`,
        width: 200,
        height: 60,
      },
      description: oneLiner,
      slogan: oneLiner,
      knowsAbout: ['Crypto cards', 'Cashback', 'Crypto debit cards', 'MiCA regulation', 'Staking'],
      areaServed: ['FR', 'BE', 'DE', 'AT', 'ES', 'IT', 'PT', 'GB'],
      sameAs: ['https://x.com/cryptocards_eu'],
    };
    // Dataset schema for GEO / AI crawlers
    const datasetSchema = {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: `TopCryptoCards, Crypto Card Comparison Dataset (${lang.toUpperCase()})`,
      description: homeSeo.desc,
      url: `${BASE}/${lang}`,
      inLanguage: lang,
      publisher: { '@type': 'Organization', name: 'TopCryptoCards', url: BASE },
      creator: { '@type': 'Organization', name: 'TopCryptoCards', url: BASE },
      license: 'https://creativecommons.org/licenses/by/4.0/',
      dateModified: new Date().toISOString().split('T')[0],
      variableMeasured: ['Cashback rate', 'Annual fees', 'Staking required', 'ATM withdrawal', 'Card network'],
      isAccessibleForFree: true,
      sameAs: `${BASE}/llms-full.txt`,
    };
    document.getElementById('schema-org-home')?.remove();
    const el = document.createElement('script');
    el.id = 'schema-org-home';
    el.type = 'application/ld+json';
    el.textContent = JSON.stringify([websiteSchema, orgSchema, datasetSchema]);
    document.head.appendChild(el);
    return () => { document.getElementById('schema-org-home')?.remove(); };
  }, [lang, homeSeo.desc]);
  const FILTERS: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t('filter_all') },
    { key: 'no_fees', label: t('filter_no_fees') },
    { key: 'high_cashback', label: t('filter_high_cashback') },
    { key: 'no_staking', label: t('filter_no_staking') },
    { key: 'france', label: t('filter_france') },
  ];
  const selectedCards = cards.filter((c) => compareSelection.includes(c.id));
  const goCompare = () => {
    if (compareSelection.length === 0) return;
    if (compareSelection.length === 2) {
      const prefix = COMPARE_PREFIX[lang] ?? 'compare';
      const [a, b] = compareSelection;
      navigate(`/${lang}/${prefix}/${a}-vs-${b}`);
    } else {
      navigate(`${getRoute('compare')}?selected=${compareSelection.join(',')}`);
    }
  };
  // Slot 1: highest cashback premium among trusted cards (computed score >= 50)
  const topCashback = [...cards]
    .filter((c) => computeTrustScore(c) >= 50)
    .sort((a, b) => {
      const diff = b.cashbackPremium - a.cashbackPremium;
      if (Math.abs(diff) > 0.001) return diff;
      return a.stakingRequired - b.stakingRequired;
    })[0];
  // Slot 2: best no-staking / no-fees card, sorted by real base rate, then premium
  const topNoFees = [...cards]
    .filter((c) => c.annualFees === 0 && c.stakingRequired === 0)
    .sort((a, b) => {
      const diff = b.cashbackNoStaking - a.cashbackNoStaking;
      if (Math.abs(diff) > 0.001) return diff;
      return b.cashbackPremium - a.cashbackPremium;
    })[0];
  // Slot 3: balanced pick, real base rate (cashbackNoStaking) minus fee drag.
  const topBalanced = [...cards]
    .filter((c) => c.annualFees < 100)
    .sort((a, b) => {
      const scoreA = a.cashbackNoStaking - a.annualFees / 100;
      const scoreB = b.cashbackNoStaking - b.annualFees / 100;
      const diff = scoreB - scoreA;
      if (Math.abs(diff) > 0.001) return diff;
      return b.cashbackPremium - a.cashbackPremium;
    })[0];
  const usedIds = new Set<string>();
  const podium: CryptoCard[] = [];
  for (const candidate of [topCashback, topNoFees, topBalanced]) {
    if (candidate && !usedIds.has(candidate.id)) {
      usedIds.add(candidate.id);
      podium.push(candidate);
    } else if (candidate && usedIds.has(candidate.id)) {
      const fallback = [...cards]
        .filter((c) => !usedIds.has(c.id))
        .sort((a, b) => b.cashbackNoStaking - a.cashbackNoStaking)[0];
      if (fallback) {
        usedIds.add(fallback.id);
        podium.push(fallback);
      }
    }
  }
  // Guarantee: at least one Crypto.com card must appear in the podium.
  const hasCryptoCom = podium.some((c) => c.issuer === 'Crypto.com');
  if (!hasCryptoCom) {
    // Best Crypto.com card by cashbackPremium
    const bestCryptoCom = [...cards]
      .filter((c) => c.issuer === 'Crypto.com')
      .sort((a, b) => b.cashbackPremium - a.cashbackPremium)[0];
    if (bestCryptoCom) {
      // Replace last slot if it's not already Crypto.com; drop the previous occupant
      podium[podium.length - 1] = bestCryptoCom;
    }
  }
  // ── Phase 3: group cards by brand, one representative per brand ──────────
  const brandReps = useMemo(() => {
    const groups: Record<string, CryptoCard[]> = {};
    for (const card of cards) {
      const key = card.brandId ?? `__single__${card.id}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(card);
    }
    return Object.entries(groups).map(([key, brandCards]) => {
      // Best representative = highest cashbackPremium, tie-break by computed trust score
      const representative = [...brandCards].sort((a, b) => {
        const diff = b.cashbackPremium - a.cashbackPremium;
        if (Math.abs(diff) > 0.001) return diff;
        return computeTrustScore(b) - computeTrustScore(a);
      })[0];
      const isSingle = key.startsWith('__single__');
      return {
        card: representative,
        tierCount: isSingle ? 1 : brandCards.length,
        brandId: isSingle ? null : key,
        minFees: Math.min(...brandCards.map((c) => c.annualFees)),
        maxCashback: Math.max(...brandCards.map((c) => c.cashbackPremium)),
        hasNoStaking: brandCards.some((c) => c.stakingRequired === 0),
      };
    });
  }, [cards]);

  const filtered = useMemo(() => {
    let result = brandReps;
    switch (filter) {
      case 'no_fees':
        result = result.filter(({ minFees }) => minFees === 0);
        break;
      case 'high_cashback':
        result = result.filter(({ maxCashback }) => maxCashback >= 3);
        break;
      case 'no_staking':
        result = result.filter(({ hasNoStaking }) => hasNoStaking);
        break;
      case 'france':
        result = result.filter(({ card }) => card.markets.includes(selectedMarket ?? lang));
        break;
    }
    if (minTrust > 0) {
      result = result.filter(({ card }) => computeTrustScore(card) >= minTrust);
    }
    return [...result].sort((a, b) => {
      if (sortBy === 'cashback') return b.maxCashback - a.maxCashback;
      if (sortBy === 'fees') return a.minFees - b.minFees;
      return computeTrustScore(b.card) - computeTrustScore(a.card);
    });
  }, [brandReps, filter, minTrust, sortBy]);
  const heroCards = cards.slice(0, 3);
  useEffect(() => {
    if (cards.length === 0) return;
    const segment = { fr: 'cartes', be: 'cartes', de: 'karten', at: 'karten', es: 'tarjetas', it: 'carte', en: 'cards', pt: 'cartoes' }[lang] || 'cards';
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: homeSeo.title,
      description: homeSeo.desc,
      url: window.location.href,
      numberOfItems: Math.min(cards.length, 10),
      itemListElement: cards.slice(0, 10).map((card, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: card.name,
        url: `https://topcryptocards.eu/${lang}/${segment}/${card.id}`,
        image: card.realCardImage || '',
      })),
    };
    document.getElementById('schema-item-list')?.remove();
    const schemaEl = document.createElement('script');
    schemaEl.id = 'schema-item-list';
    schemaEl.type = 'application/ld+json';
    schemaEl.textContent = JSON.stringify(schema);
    document.head.appendChild(schemaEl);
    return () => { document.getElementById('schema-item-list')?.remove(); };
  }, [cards, lang, homeSeo]);
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(closest-side, #00D4FF, transparent)' }}
        />
        <div className="relative container-app pt-16 md:pt-24 pb-10 grid lg:grid-cols-2 gap-10 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bg-elevated border border-bg-border text-xs text-slate-300 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-green-accent animate-pulse" />
              {cards.length} {t('home_hero_badge')}
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight text-balance mb-6 animate-slide-up">
              {t('home_hero_title_1')} <span className="text-cyan-accent">{t('home_hero_title_2')}</span>
              <br />
              {t('home_hero_title_3')}
            </h1>
            <p className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 mb-8 text-balance">
              {t('home_hero_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link to={getRoute('compare')} className="btn-primary">
                {t('home_hero_btn_compare')}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to={getRoute('recommendation')} className="btn-secondary">
                <Sparkles className="w-4 h-4" />
                {t('home_hero_btn_quiz')}
              </Link>
            </div>
          </div>
          {/* Hero card stack, desktop only. No priority/eager loading: the
              container is hidden on mobile so we must not pre-load these images
              on mobile. On desktop they are visible and load normally (lazy but
              immediately in-viewport). The real LCP on desktop is heroCards[0]
              which the browser will detect and load first anyway. */}
          <div className="relative h-[340px] sm:h-[400px] hidden lg:block">
            {heroCards[2] && (
              <div
                className="absolute top-6 right-20 opacity-60 blur-[0.5px]"
                style={{ transform: 'rotate(-10deg) scale(0.85)' }}
              >
                <SmartCardImage card={heroCards[2]} size="lg" tilt={false} />
              </div>
            )}
            {heroCards[1] && (
              <div
                className="absolute top-16 right-32 opacity-85"
                style={{ transform: 'rotate(-4deg)' }}
              >
                <SmartCardImage card={heroCards[1]} size="lg" tilt={false} />
              </div>
            )}
            {heroCards[0] && (
              <div
                className="absolute top-28 right-10"
                style={{ transform: 'rotate(5deg)' }}
              >
                <SmartCardImage card={heroCards[0]} size="lg" />
              </div>
            )}
          </div>
        </div>
        <div className="relative container-app pb-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: t('home_stats_cards'), value: `${cards.length}` },
              { label: t('home_stats_cryptos'), value: '15+' },
              { label: t('home_stats_criteria'), value: '10' },
              { label: t('home_stats_free'), value: '100%' },
            ].map((stat) => (
              <div key={stat.label} className="card-surface p-4 text-left">
                <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="container-app py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {t('home_top3_title')}
            </h2>
            <p className="text-slate-400">{t('home_top3_desc')}</p>
          </div>
          <Link to={getRoute('compare')} className="btn-ghost hidden sm:inline-flex">
            {t('home_top3_view_all')}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {podium.slice(0, 3).map((card, idx) => {
            const labels = [
              { title: t('home_top3_cashback'), icon: TrendingUp, color: 'text-green-accent' },
              { title: t('home_top3_no_fees'), icon: ShieldCheck, color: 'text-cyan-accent' },
              { title: t('home_top3_balanced'), icon: Wallet, color: 'text-cyan-accent' },
            ];
            const l = labels[idx];
            return (
              <button
                key={card.id}
                onClick={() => setDetail(card)}
                className="card-surface p-6 text-left hover:border-cyan-accent/40 hover:shadow-glow transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-semibold mb-4">
                  <l.icon className={`w-4 h-4 ${l.color}`} />
                  <span className={l.color}>{l.title}</span>
                </div>
                <div className="flex justify-center mb-5">
                  {/* First podium card is the LCP element on mobile */}
                  <SmartCardImage card={card} size="md" priority={idx === 0} />
                </div>
                <div className="font-display font-bold text-white text-lg">{card.name}</div>
                <div className="text-xs text-slate-400 mb-4">{card.issuer}</div>
                <dl className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <dt className="text-slate-400">Cashback</dt>
                    <dd className="text-white font-semibold">{fmtPct(card.cashbackPremium)}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">{t('home_card_fees_label')}</dt>
                    <dd className="text-white font-semibold">
                      {card.annualFees === 0 ? t('home_card_free') : fmtEUR(card.annualFees)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">{t('home_card_staking')}</dt>
                    <dd className="text-white font-semibold">
                      {card.stakingRequired === 0 ? t('compare_stat_none') : fmtEUR(card.stakingRequired)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm text-cyan-accent group-hover:gap-2.5 transition-all">
                  {t('btn_details')}
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>
      <section className="container-app py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
              {t('home_all_title')}
            </h2>
            <p className="text-slate-400">
              {t('home_all_desc')}
            </p>
            {t('home_seo_intro') && (
              <p className="text-xs text-slate-400 mt-2 max-w-2xl leading-relaxed">
                {t('home_seo_intro')}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => { setFilter(f.key); setVisibleCount(24); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  filter === f.key
                    ? 'bg-cyan-accent/15 border-cyan-accent text-cyan-accent'
                    : 'bg-bg-elevated border-bg-border text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs text-slate-400 shrink-0">{t('sort_by')} :</span>
          <div className="flex gap-1.5">
            {([
              { key: 'trust', label: t('sort_trust') },
              { key: 'cashback', label: t('sort_cashback') },
              { key: 'fees', label: t('sort_fees') },
            ] as const).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => { setSortBy(key); setVisibleCount(24); }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                  sortBy === key
                    ? 'bg-cyan-accent/15 border-cyan-accent text-cyan-accent'
                    : 'bg-bg-elevated border-bg-border text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 mb-8">
          <span className="text-xs text-slate-400 shrink-0">{t('trust_min_filter')}</span>
          <div className="flex gap-1.5">
            {([0, 50, 75] as const).map((v) => (
              <button
                key={v}
                onClick={() => setMinTrust(v)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
                  minTrust === v
                    ? v === 0
                      ? 'bg-slate-700/60 border-slate-500 text-white'
                      : v === 50
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-300'
                      : 'bg-green-accent/10 border-green-accent/40 text-green-accent'
                    : 'bg-bg-elevated border-bg-border text-slate-400 hover:text-white hover:border-slate-600'
                }`}
              >
                {v === 0 ? t('trust_filter_all') : v === 50 ? `≥50 ${t('trust_moderate')}` : `≥75 ${t('trust_very_reliable')}`}
              </button>
            ))}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.slice(0, visibleCount).map(({ card, tierCount, brandId, maxCashback, minFees }) => {
            const isFav = favorites.includes(card.id);
            const inCompare = compareSelection.includes(card.id);
            const isMultiTier = tierCount > 1;
            const tiersLbl = TIERS_LABEL[lang] ?? 'tiers';
            const displayName = card.name.toLowerCase().includes(card.issuer.toLowerCase())
              ? card.name
              : `${card.name} (${card.issuer})`;

            return (
              <div
                key={card.id}
                className={`card-surface p-5 relative group transition-all flex flex-col ${
                  inCompare
                    ? 'border-cyan-accent shadow-glow'
                    : 'hover:border-cyan-accent/40 hover:shadow-glow'
                }`}
              >
                {/* Tier badge, top left, absolute so it doesn't affect layout */}
                {isMultiTier && (
                  <Link
                    to={`/${lang}/${brandsSlug}/${brandId}`}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-brand-accent/10 border border-brand-accent/30 text-brand-accent text-[10px] font-bold px-2 py-0.5 rounded-full hover:bg-brand-accent/20 transition-colors"
                  >
                    <span>{tierCount}</span>
                    <span>{tiersLbl}</span>
                  </Link>
                )}

                {/* Fav + Compare, top right, absolute */}
                <div className="absolute top-3 right-3 z-10 flex gap-1.5">
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleCompare(card.id); }}
                    aria-label={inCompare ? t('home_compare_remove_label') : t('home_compare_add_label')}
                    aria-pressed={inCompare}
                    className={`p-2 rounded-lg transition-all ${
                      inCompare
                        ? 'bg-cyan-accent text-bg-base shadow-glow'
                        : 'bg-bg-elevated/70 text-slate-400 hover:text-white hover:bg-cyan-accent/20'
                    }`}
                  >
                    {inCompare ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleFavorite(card.id); }}
                    aria-label={isFav ? t('home_fav_remove_label') : t('home_fav_add_label')}
                    className={`p-2 rounded-lg transition-colors ${
                      isFav
                        ? 'text-green-accent bg-green-accent/10'
                        : 'text-slate-400 hover:text-white bg-bg-elevated/70'
                    }`}
                  >
                    <Star className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* ── Clickable card body, flex-1 so it fills the card ── */}
                {/* pt-8 reserves space for the absolute-positioned badges above the image, same for every card */}
                <button onClick={() => setDetail(card)} className="w-full text-left flex flex-col flex-1 pt-8">
                  {/* Image, natural size (size="md" = w-72 h-44), centered */}
                  <div className="flex justify-center mb-4">
                    <SmartCardImage card={card} size="md" />
                  </div>

                  {/* Name + badge */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="font-display font-semibold text-white leading-snug">{displayName}</div>
                    {card.badge && (
                      <span className="badge-accent shrink-0">{translateBadge(card.badge, lang)}</span>
                    )}
                  </div>

                  {/* Stats */}
                  <dl className="grid grid-cols-3 gap-2 text-xs border-t border-bg-border pt-3">
                    <div>
                      <dt className="text-slate-400">Cashback</dt>
                      <dd className="text-white font-semibold">
                        {maxCashback > 0
                          ? <><span className="text-slate-400 text-[10px]">{UP_TO[lang] ?? 'Up to'} </span>{fmtPct(maxCashback)}</>
                          : '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">{t('home_card_fees')}</dt>
                      <dd className="text-white font-semibold">
                        {minFees === 0
                          ? t('home_card_free')
                          : <><span className="text-slate-400 text-[10px]">{FROM_LABEL[lang] ?? 'From'} </span>{fmtEUR(minFees)}</>}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">{t('home_card_staking')}</dt>
                      <dd className="text-white font-semibold">
                        {card.stakingRequired === 0 ? t('home_card_staking_none') : fmtEUR(card.stakingRequired)}
                      </dd>
                    </div>
                  </dl>

                  {/* Spacer, pushes trust badge to the bottom of the button area */}
                  <div className="flex-1" />

                  {/* Trust badge, pinned to bottom, always same position across cards */}
                  <div className="mt-3 pt-3 border-t border-bg-border flex justify-end min-h-[2rem] items-center">
                    {card.trustScore !== undefined && <TrustBadge card={card} />}
                  </div>
                </button>

                {/* CTA, pinned at card bottom, same height whether present or not */}
                <div className="mt-2 h-8 flex items-center">
                  {brandId && (
                    <Link
                      to={`/${lang}/${brandsSlug}/${brandId}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-1.5 w-full h-full text-xs rounded-lg transition-colors text-brand-accent/80 hover:text-brand-accent border border-brand-accent/20 hover:border-brand-accent/40"
                    >
                      <span className="truncate">
                        {ABOUT_LABEL[lang] ?? 'About'} {(brandId && BRAND_CONFIG[brandId]?.displayName) ?? card.issuer}
                      </span>
                      <ArrowRight className="w-3 h-3 shrink-0" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="col-span-full card-surface p-10 text-center text-slate-400">
              {t('home_no_results')}
            </div>
          )}
        </div>
        {visibleCount < filtered.length && (
          <div className="flex justify-center mt-8">
            <button
              onClick={() => setVisibleCount((n) => n + 24)}
              className="btn-secondary"
            >
              {t('home_show_more')}
              <span className="ml-1 text-slate-400 text-xs">({filtered.length - visibleCount} {t('home_remaining')})</span>
            </button>
          </div>
        )}
      </section>
      {/* Section "Explorer par type de carte", internal links to all thematic pages */}
      {(() => {
        const grid = THEME_GRID[dl] ?? THEME_GRID.en;
        return (
          <section className="container-app py-14 border-t border-bg-border">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
              {grid.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-3">
              {grid.items.map(({ key, emoji, label, desc }) => {
                const slug = THEMATIC_ROUTES[key]?.[lang as keyof typeof THEMATIC_ROUTES['best']] ?? THEMATIC_ROUTES[key]?.en;
                if (!slug) return null;
                return (
                  <Link
                    key={key}
                    to={`/${lang}/${slug}`}
                    className="card-surface p-4 hover:border-cyan-accent/40 hover:shadow-glow transition-all group"
                  >
                    <span className="text-2xl mb-2 block" aria-hidden="true">{emoji}</span>
                    <h3 className="font-semibold text-white text-sm mb-1 group-hover:text-cyan-accent transition-colors">{label}</h3>
                    <p className="text-xs text-slate-400 leading-snug">{desc}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* ── Hub links: Blog · Cryptos · Reviews ────────────────────────────── */}
      {(() => {
        const rt = ROUTE_TRANSLATIONS[lang as keyof typeof ROUTE_TRANSLATIONS] ?? ROUTE_TRANSLATIONS.en;
        const HUB_LINKS: Record<string, { blog: string; cryptos: string; reviews: string }> = {
          fr: { blog: 'Blog crypto', cryptos: 'Guide cryptomonnaies', reviews: 'Avis cartes' },
          de: { blog: 'Krypto-Blog', cryptos: 'Krypto-Guide', reviews: 'Kartenbewertungen' },
          es: { blog: 'Blog cripto', cryptos: 'Guía criptomonedas', reviews: 'Reseñas tarjetas' },
          it: { blog: 'Blog crypto', cryptos: 'Guida criptovalute', reviews: 'Recensioni carte' },
          en: { blog: 'Crypto blog', cryptos: 'Crypto guide', reviews: 'Card reviews' },
          pt: { blog: 'Blog cripto', cryptos: 'Guia de criptomoedas', reviews: 'Análises de cartões' },
        };
        const labels = HUB_LINKS[dl] ?? HUB_LINKS.en;
        return (
          <div className="container-app pb-4 flex flex-wrap justify-center gap-3">
            <Link to={`/${lang}/blog`} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-bg-card border border-bg-border text-sm text-slate-300 hover:text-cyan-accent hover:border-cyan-accent/40 transition-all">
              <span>📰</span>{labels.blog}
            </Link>
            <Link to={`/${lang}/${rt.cryptos ?? 'cryptos'}`} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-bg-card border border-bg-border text-sm text-slate-300 hover:text-cyan-accent hover:border-cyan-accent/40 transition-all">
              <span>🪙</span>{labels.cryptos}
            </Link>
            <Link to={`/${lang}/${rt.reviews ?? 'reviews'}`} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-bg-card border border-bg-border text-sm text-slate-300 hover:text-cyan-accent hover:border-cyan-accent/40 transition-all">
              <span>📝</span>{labels.reviews}
            </Link>
          </div>
        );
      })()}

      <section className="container-app py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 text-center">
          {t('home_help_title')}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: BarChart3,
              title: t('home_help_compare'),
              desc: t('home_help_compare_desc'),
              to: getRoute('compare'),
            },
            {
              icon: Calculator,
              title: t('home_help_simulator'),
              desc: t('home_help_simulator_desc'),
              to: getRoute('simulator'),
            },
            {
              icon: Sparkles,
              title: t('home_help_recommendation'),
              desc: t('home_help_recommendation_desc'),
              to: getRoute('recommendation'),
            },
            {
              icon: Heart,
              title: t('home_help_favorites'),
              desc: t('home_help_favorites_desc'),
              to: getRoute('favorites'),
            },
          ].map((f) => (
            <Link
              key={f.title}
              to={f.to}
              className="card-surface p-6 hover:border-cyan-accent/40 hover:shadow-glow transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-cyan-accent/10 border border-cyan-accent/20 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-cyan-accent" />
              </div>
              <h3 className="font-display font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>
      {compareSelection.length > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-40 flex justify-center px-4 animate-slide-up">
          <div className="card-surface shadow-2xl border-cyan-accent/40 px-4 py-3 flex items-center gap-3 max-w-3xl w-full">
            <div className="flex -space-x-3 shrink-0">
              {selectedCards.slice(0, 4).map((c) => (
                <div key={c.id} className="ring-2 ring-bg-card rounded-lg">
                  <SmartCardImage card={c} size="xs" tilt={false} />
                </div>
              ))}
              {selectedCards.length > 4 && (
                <div className="w-9 h-[90px] rounded-lg bg-bg-elevated border border-bg-border flex items-center justify-center text-xs font-semibold text-slate-300 ring-2 ring-bg-card">
                  +{selectedCards.length - 4}
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0 hidden sm:block">
              <div className="text-sm font-semibold text-white">
                {compareSelection.length}{' '}
                {compareSelection.length > 1
                  ? t('home_compare_bar_label_plural')
                  : t('home_compare_bar_label')}
              </div>
              <div className="text-xs text-slate-400 truncate">
                {selectedCards.map((c) => c.name).join(' · ')}
              </div>
            </div>
            <button
              onClick={clearCompare}
              aria-label={t('home_compare_clear_label')}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-bg-elevated transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <button
              onClick={goCompare}
              disabled={compareSelection.length < 2}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('home_compare_btn')}
              {compareSelection.length >= 2 && (
                <ArrowRight className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      )}
      <CardDetailDrawer card={detail} onClose={() => setDetail(null)} />
    </div>
  );
}