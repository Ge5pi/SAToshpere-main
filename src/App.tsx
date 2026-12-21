import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { AdminCrm } from './components/AdminCrm';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { CONTACTS } from './config';
import { useSeoAndUtm } from './hooks/useSeoAndUtm';
import { LANDING } from './i18n/landing';
import { TRANSLATIONS } from './i18n/translations';
import { track, trackAdsConversion } from './lib/analytics';
import { Locale } from './types';

const LOCALE_STORAGE_KEY = 'satosphere_locale';

function whatsappUrl(message: string): string {
  return `https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === 'kz' || saved === 'ru') return saved;
    } catch {
      // Ignore storage error
    }
    return 'ru';
  });

  const [view, setView] = useState<'landing' | 'crm'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#crm' ? 'crm' : 'landing'
  );

  const [openFaqIndex, setOpenFaqIndex] = useState<number>(-1);

  const copy = TRANSLATIONS[locale];
  const L = LANDING[locale];
  const url = whatsappUrl(L.hero.whatsappMessage);
  useSeoAndUtm(locale, copy);

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage error
    }
  }, [locale]);

  const handleWhatsApp = (location: string) => {
    track('whatsapp_click', { location, locale });
    trackAdsConversion();
  };

  const switchToLanding = () => {
    if (window.location.hash === '#crm') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setView('landing');
  };

  if (view === 'crm') {
    return <AdminCrm copy={copy} onBackToSite={switchToLanding} />;
  }

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-[#080808] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080808]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#top" className="text-[15px] font-semibold tracking-tight text-white">
            {copy.nav.brand}
          </a>

          <nav className="hidden items-center gap-7 text-sm text-neutral-400 md:flex">
            <a href="#how" className="transition-colors hover:text-white">
              {L.nav.how}
            </a>
            <a href="#results" className="transition-colors hover:text-white">
              {L.nav.results}
            </a>
            <a href="#faq" className="transition-colors hover:text-white">
              {L.nav.faq}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider md:flex">
              <button
                type="button"
                onClick={() => setLocale('ru')}
                className={locale === 'ru' ? 'text-white' : 'text-neutral-600 hover:text-neutral-400'}
              >
                RU
              </button>
              <span className="text-neutral-700">/</span>
              <button
                type="button"
                onClick={() => setLocale('kz')}
                className={locale === 'kz' ? 'text-white' : 'text-neutral-600 hover:text-neutral-400'}
              >
                KZ
              </button>
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsApp('header')}
              className="inline-flex h-9 items-center gap-2 rounded-full bg-[#2EE6C5] px-3.5 text-xs font-semibold text-[#080808] transition-colors hover:bg-[#5BF0D5] sm:px-4 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {L.nav.cta}
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          id="hero"
          className="border-b border-white/10"
          style={{
            background: 'radial-gradient(60% 60% at 50% 0%, #151515 0%, #080808 65%)',
          }}
        >
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:pt-32">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                {L.hero.eyebrow}
              </p>
              <h1 className="mt-6 text-[clamp(2.6rem,8vw,6.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-white">
                {L.hero.headline}
                <br />
                <span className="text-[#2EE6C5]">{L.hero.headlineAccent}</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
                {L.hero.subheadline}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsApp('hero')}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#2EE6C5] px-6 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#5BF0D5]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {L.hero.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#how"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-6 text-sm font-medium text-white transition-colors hover:border-white/40"
                >
                  {L.nav.how}
                </a>
              </div>
              <p className="mt-4 text-xs text-neutral-500">{L.hero.ctaNote}</p>
            </div>

            <div className="mx-auto mt-16 grid max-w-4xl grid-cols-3 border-t border-white/10 pt-8 sm:mt-20">
              {L.hero.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`px-3 text-center sm:px-6 ${index > 0 ? 'border-l border-white/10' : ''}`}
                >
                  <p className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[10px] uppercase leading-snug tracking-[0.12em] text-neutral-500 sm:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#2EE6C5]">
                {L.steps.label}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {L.steps.title}
              </h2>
              <p className="mt-3 text-sm text-neutral-400 sm:text-base">{L.steps.text}</p>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {L.steps.items.map((step) => (
                <div key={step.index} className="border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-neutral-500">{step.index}</p>
                    <p className="text-[11px] uppercase tracking-wider text-neutral-500">
                      {step.meta}
                    </p>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section id="results" className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
                {L.results.title}
              </h2>
              <p className="mt-3 text-sm text-neutral-400 sm:text-base">{L.results.text}</p>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {L.results.cases.map((item, index) => (
                <div key={`${item.label}-${index}`} className="border-t border-white/10 pt-5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-500">
                    {item.label}
                  </p>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="text-2xl font-medium tabular-nums text-neutral-400 sm:text-3xl">
                      {item.before}
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0 text-neutral-600" aria-hidden="true" />
                    <span className="text-4xl font-semibold tabular-nums text-white sm:text-5xl">
                      {item.after}
                    </span>
                    <span className="ml-auto text-sm font-medium tabular-nums text-[#2EE6C5]">
                      +{item.after - item.before}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-neutral-300">{item.admitted}</p>
                </div>
              ))}
            </div>

            <div className="mt-14">
              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                {L.results.benchmarksTitle}
              </h3>
              <p className="mt-2 text-sm text-neutral-500">{L.results.benchmarksText}</p>

              <div className="mt-6 grid gap-x-12 sm:grid-cols-2">
                {L.results.destinations.map((destination) => (
                  <div
                    key={destination.id}
                    className="flex flex-col gap-1 border-t border-white/10 py-4 sm:flex-row sm:items-baseline sm:justify-between"
                  >
                    <p className="text-sm font-medium text-white">{destination.name}</p>
                    <p className="text-xs text-neutral-500">
                      <span>
                        {L.results.benchmarkMinLabel}{' '}
                        <span className="text-neutral-300">{destination.min}+</span>
                      </span>
                      <span className="mx-2 text-neutral-700">·</span>
                      <span>
                        {L.results.benchmarkGrantLabel}{' '}
                        <span className="text-[#2EE6C5]">{destination.grant}+</span>
                      </span>
                      <span className="mx-2 text-neutral-700">·</span>
                      <span>{destination.start}</span>
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-b border-white/10 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#2EE6C5]">
                {L.faq.label}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {L.faq.title}
              </h2>
              <p className="mt-3 text-sm text-neutral-400">{L.faq.text}</p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-white/10">
                {L.faq.items.map((item, index) => {
                  const isOpen = openFaqIndex === index;
                  const answerId = `faq-answer-${index}`;
                  return (
                    <div key={item.q} className="border-b border-white/10">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left"
                      >
                        <span className="text-base font-medium text-white sm:text-lg">{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#2EE6C5]' : 'text-neutral-500'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <div
                        id={answerId}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-2xl pb-4 pr-8 text-sm leading-relaxed text-neutral-400">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section id="start" className="py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              {L.faq.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-neutral-400 sm:text-base">
              {L.faq.ctaText}
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsApp('final-cta')}
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#2EE6C5] px-6 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#5BF0D5]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {L.faq.cta}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 pt-10 pb-20 sm:pb-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <p className="text-base font-semibold text-white">{copy.nav.brand}</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
                {L.footer.tagline}
              </p>
              <p className="mt-2 text-xs text-neutral-500">{L.footer.note}</p>
            </div>

            <div className="sm:col-span-3">
              <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
                {copy.footer.navTitle}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-400">
                <li>
                  <a href="#how" className="transition-colors hover:text-white">
                    {L.nav.how}
                  </a>
                </li>
                <li>
                  <a href="#results" className="transition-colors hover:text-white">
                    {L.nav.results}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-white">
                    {L.nav.faq}
                  </a>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-4">
              <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">
                {L.footer.contactLabel}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-400">
                <li>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleWhatsApp('footer')}
                    className="transition-colors hover:text-white"
                  >
                    {L.footer.whatsappLabel}
                  </a>
                </li>
                <li className="text-neutral-500">{L.footer.schedule}</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
            <p>{copy.footer.copyright}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLocale('ru')}
                className={locale === 'ru' ? 'text-white' : 'text-neutral-600 hover:text-neutral-400'}
              >
                RU
              </button>
              <span className="text-neutral-700">/</span>
              <button
                type="button"
                onClick={() => setLocale('kz')}
                className={locale === 'kz' ? 'text-white' : 'text-neutral-600 hover:text-neutral-400'}
              >
                KZ
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => handleWhatsApp('floating')}
        aria-label={L.footer.whatsappLabel}
        className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(0,0,0,0.35)] transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </a>
    </div>
  );
}
