import React, { useEffect, useState } from 'react';
import { ARTWORKS, IRAN_PERIODS, WORLD_PERIODS, type PeriodData } from '../data/encyclopedia';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';

export function PeriodOverviewPage({
  periodSlug = 'achaemenid',
  section = 'iran',
}: {
  periodSlug?: string;
  section?: 'iran' | 'world';
}) {
  const catalog = section === 'world' ? WORLD_PERIODS : IRAN_PERIODS;
  const period: PeriodData =
    catalog.find((p) => p.slug === periodSlug) ||
    [...IRAN_PERIODS, ...WORLD_PERIODS].find((p) => p.slug === periodSlug) ||
    IRAN_PERIODS[0];

  const [activeTabIdx, setActiveTabIdx] = useState(0);

  useEffect(() => {
    setActiveTabIdx(0);
  }, [period.slug]);

  const currentTab = period.tabs[activeTabIdx] || period.tabs[0];
  const galleryWorks = period.galleryArtworkSlugs
    .map((slug) => ARTWORKS.find((a) => a.slug === slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <div>
      {/* Period Selector Strip */}
      <div className="border-b border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-3 flex items-center gap-gutter-sm overflow-x-auto">
          <span className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
            {section === 'world' ? 'دوره‌های هنر جهان:' : 'دوره‌های هنر ایران:'}
          </span>
          {catalog.map((item) => {
            const active = item.slug === period.slug;
            const routePrefix = item.section === 'world' ? '/world-art' : '/iran-art';
            return (
              <AppLink
                key={item.slug}
                to={`${routePrefix}/${item.slug}`}
                className={
                  active
                    ? 'shrink-0 px-3.5 py-1.5 rounded bg-indian-red text-zinc-white font-label text-label-sm whitespace-nowrap'
                    : 'shrink-0 px-3.5 py-1.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface hover:border-light-primary font-label text-label-sm whitespace-nowrap'
                }
              >
                {item.title}
              </AppLink>
            );
          })}
        </div>
      </div>

      {/* Breadcrumb & Period Hero */}
      <section className="bg-light-primary-container dark:bg-dark-primary-container border-b border-light-outline dark:border-dark-outline py-10 sm:py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin">
          <nav
            aria-label="مسیر راهنما"
            className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mb-4"
          >
            <AppLink to="/" className="hover:underline">
              خانه
            </AppLink>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            <AppLink
              to={period.section === 'world' ? '/world-art' : '/iran-art/achaemenid'}
              className="hover:underline"
            >
              {period.breadcrumbParent}
            </AppLink>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            <span className="text-light-on-surface dark:text-dark-on-surface">
              {period.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <span className="font-label text-label-lg text-indian-red dark:text-dark-accent tabular-nums">
                {period.dateRange}
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary-container dark:text-dark-on-primary-container mt-2 text-balance">
                {period.title} (
                <span className="font-latin text-headline-md" dir="ltr">
                  {period.latinTitle}
                </span>
                )
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-4 text-pretty">
                {period.summary}
              </p>
              <div className="flex flex-wrap gap-gutter-sm mt-6">
                <a
                  href="#gallery"
                  className="px-5 py-2.5 rounded bg-indian-red text-zinc-white hover:bg-indian-red-dark font-label text-label-lg transition-colors whitespace-nowrap"
                >
                  گالری آثار شاخص
                </a>
                <AppLink
                  to={`/articles/${period.articleSlug}`}
                  className="px-5 py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary hover:bg-light-surface-card/60 font-label text-label-lg transition-colors whitespace-nowrap"
                >
                  مطالعهٔ مقالهٔ کامل
                </AppLink>
              </div>
            </div>
            <div className="lg:col-span-6 rounded-md overflow-hidden border border-light-outline dark:border-dark-outline">
              <ArtworkImage
                src={period.heroImg}
                alt={period.heroAlt}
                fallbackTitle={period.title}
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sub-pages per Medium (Tabs) */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-section">
        <div
          role="tablist"
          aria-label={`زیرشاخه‌های ${period.title}`}
          className="flex flex-wrap items-center gap-gutter-lg border-b border-light-outline dark:border-dark-outline mb-8"
        >
          {period.tabs.map((tab, i) => {
            const selected = i === activeTabIdx;
            return (
              <button
                key={tab.tabLabel}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTabIdx(i)}
                className={
                  selected
                    ? 'pb-3 border-b-2 border-indian-red dark:border-dark-accent text-light-on-surface dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap'
                    : 'pb-3 border-b-2 border-transparent text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface font-label text-label-lg whitespace-nowrap'
                }
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {currentTab.title}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              {currentTab.body}
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md mt-2">
              {currentTab.highlights.map((hl) => (
                <li
                  key={hl.title}
                  className="p-gutter-md rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card"
                >
                  <strong className="font-label text-label-lg text-light-primary dark:text-dark-primary block">
                    {hl.title}
                  </strong>
                  <span className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {hl.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Civilization Map & Short Timeline */}
          <aside className="lg:col-span-5 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-lg flex flex-col gap-gutter-md h-fit">
            <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-light-primary dark:text-dark-primary" aria-hidden="true">
                map
              </span>
              <span>کانون‌های جغرافیایی و گاه‌شمار کوتاه</span>
            </h3>
            <div className="rounded bg-light-primary-container dark:bg-dark-primary-container p-gutter-md font-body text-body-md">
              {period.geoHubs.map((hub, idx) => (
                <div
                  key={hub.place}
                  className={
                    idx < period.geoHubs.length - 1
                      ? 'flex justify-between gap-2 py-2 border-b border-light-outline dark:border-dark-outline'
                      : 'flex justify-between gap-2 py-2'
                  }
                >
                  <span>{hub.place}</span>
                  <span className="tabular-nums font-label text-label-sm shrink-0">
                    {hub.date}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery of Key Works */}
      <section
        id="gallery"
        className="bg-light-surface-low dark:bg-dark-surface-low border-y border-light-outline dark:border-dark-outline py-section"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-8">
            گالری آثار شاخص دوره
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {galleryWorks.map((work) => (
              <AppLink
                key={work.slug}
                to={`/artworks/${work.slug}`}
                className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <div className="overflow-hidden">
                  <ArtworkImage
                    src={work.img}
                    alt={work.alt}
                    fallbackTitle={work.title}
                    className="w-full h-56 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="p-gutter-lg">
                  <h3 className="font-body text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {work.title}
                  </h3>
                  <p className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                    {work.medium} • {work.museum}
                  </p>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* Related Content & Sources (مطالب مرتبط و منابع) */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12 grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
            مطالب مرتبط
          </h2>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-primary dark:text-dark-primary">
            {period.relatedLinks.map((rl) => (
              <li key={rl.label}>
                <AppLink to={rl.route} className="hover:underline">
                  • {rl.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
            منابع و مآخذ
          </h2>
          <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {period.sources.map((src) => (
              <li key={src.text}>
                •{' '}
                <span className={src.isLatin ? 'font-latin' : ''} dir={src.isLatin ? 'ltr' : undefined}>
                  {src.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
