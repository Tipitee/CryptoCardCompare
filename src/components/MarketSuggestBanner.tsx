/**
 * MarketSuggestBanner — sends Austrian / Belgian visitors to their own market.
 *
 * Why (2026-12-08): most /at and /be pages reuse the /de and /fr content and are
 * noindex (useSeoMeta DUPLICATE_MARKETS); their hreflang de-AT / fr-BE point to
 * the DE / FR URL. So an Austrian searcher lands on a /de page from Google. This
 * banner detects the visitor's country and offers the /at (or /be) equivalent,
 * where card availability, regulator and tax info are Austrian (Belgian).
 *
 * - Country comes from Cloudflare's /cdn-cgi/trace (`loc=AT`), same origin, no
 *   cookie, no third party. Only runs on the production host, so the prerender
 *   (localhost) never renders the banner and bots never see it.
 * - Suggestion, not a forced IP redirect (Google advises against IP redirects).
 *   Once the visitor explicitly picks the local version, the choice is
 *   remembered and later visits switch automatically; "stay" is remembered too.
 */
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../hooks/useLanguage';
import { getEquivalentRoute } from '../i18n/utils';
import type { Language } from '../i18n/types';
import { useAppStore } from '../store/useAppStore';

const STORAGE_KEY = 'ccc_geo_choice'; // JSON { country: 'AT', choice: 'local' | 'stay' }

const TARGETS: Record<string, { lang: Language; flag: string; text: string; yes: string; no: string }> = {
  AT: {
    lang: 'at',
    flag: '🇦🇹',
    text: 'Sie sind in Österreich? Sehen Sie die Krypto-Karten, die in Österreich verfügbar sind (FMA, KESt).',
    yes: 'Zur österreichischen Version',
    no: 'Hier bleiben',
  },
  BE: {
    lang: 'be',
    flag: '🇧🇪',
    text: 'Vous êtes en Belgique ? Voyez les cartes crypto disponibles en Belgique (FSMA, fiscalité belge).',
    yes: 'Voir la version belge',
    no: 'Rester ici',
  },
};

function readChoice(): { country: string; choice: 'local' | 'stay' } | null {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch { return null; }
}
function saveChoice(country: string, choice: 'local' | 'stay') {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ country, choice })); } catch { /* storage blocked */ }
}

/** Equivalent path in the local market; blog slugs differ per market → blog index. */
function localPath(pathname: string, lang: Language): string {
  if (/\/blog\/[^/]+/.test(pathname)) return `/${lang}/blog`;
  return getEquivalentRoute(pathname, lang);
}

export default function MarketSuggestBanner() {
  const [country, setCountry] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const lang = useLanguage();
  const { i18n } = useTranslation();
  const setSelectedMarket = useAppStore((s) => s.setSelectedMarket);

  useEffect(() => {
    if (!/(^|\.)topcryptocards\.eu$/.test(window.location.hostname)) return;
    let cancelled = false;
    fetch('/cdn-cgi/trace', { cache: 'no-store' })
      .then((r) => (r.ok ? r.text() : ''))
      .then((t) => {
        const loc = /(?:^|\n)loc=([A-Z]{2})/.exec(t)?.[1];
        if (!cancelled && loc && TARGETS[loc]) setCountry(loc);
      })
      .catch(() => { /* trace unavailable: no banner */ });
    return () => { cancelled = true; };
  }, []);

  const target = country ? TARGETS[country] : null;
  const prev = country ? readChoice() : null;
  const sameCountryChoice = prev && prev.country === country ? prev.choice : null;

  const goLocal = async (remember: boolean) => {
    if (!target || !country) return;
    if (remember) saveChoice(country, 'local');
    try {
      localStorage.setItem('ccc_market', target.lang);
      localStorage.setItem('preferredLang', target.lang);
    } catch { /* storage blocked */ }
    setSelectedMarket(target.lang);
    await i18n.changeLanguage(target.lang);
    navigate(localPath(location.pathname, target.lang));
  };

  // Visitor already chose the local market earlier → switch automatically.
  useEffect(() => {
    if (target && sameCountryChoice === 'local' && lang !== target.lang) void goLocal(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, lang]);

  if (!target || dismissed || lang === target.lang || sameCountryChoice) return null;

  return (
    <div role="region" aria-label={target.text} className="bg-cyan-accent/10 border-b border-cyan-accent/30 text-sm">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center gap-3">
        <span className="text-base" aria-hidden="true">{target.flag}</span>
        <span className="text-slate-200 flex-1 min-w-[200px]">{target.text}</span>
        <button
          onClick={() => void goLocal(true)}
          className="px-3 py-1.5 rounded-lg bg-cyan-accent text-bg font-semibold hover:opacity-90 transition-opacity"
        >
          {target.yes}
        </button>
        <button
          onClick={() => { if (country) saveChoice(country, 'stay'); setDismissed(true); }}
          className="px-3 py-1.5 rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          {target.no}
        </button>
      </div>
    </div>
  );
}
