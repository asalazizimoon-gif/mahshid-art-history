import React, { useMemo, useState } from 'react';
import {
  ARTICLES,
  ARTWORKS,
  GLOSSARY_TERMS,
  IRAN_PERIODS,
  WORLD_PERIODS,
} from '../data/encyclopedia';
import { normalizePersian, toPersianDigits } from '../utils/persian';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';
import { STITCH_ASSETS } from '../data/assets';

type ContentType = 'article' | 'artwork' | 'period' | 'glossary';

interface SearchEntry {
  id: string;
  type: ContentType;
  typeLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  periodGroup: string;
  medium: string;
  route: string;
  img?: string;
  alt?: string;
  chronoOrder: number;
  searchableText: string;
}

export function SearchPage({ initialQuery = '', initialMedium = 'همهٔ رسانه‌ها' }: { initialQuery?: string; initialMedium?: string }) {
  const [query, setQuery] = useState(initialQuery || 'مکتب هرات');
  const [selectedTypes, setSelectedTypes] = useState<ContentType[]>([
    'article',
    'artwork',
    'period',
    'glossary',
  ]);
  const [periodFilter, setPeriodFilter] = useState('همهٔ دوره‌ها');
  const [mediumFilter, setMediumFilter] = useState(initialMedium || 'همهٔ رسانه‌ها');
  const [sortBy, setSortBy] = useState<'relevant' | 'chrono' | 'latest'>('relevant');

  const allEntries: SearchEntry[] = useMemo(() => {
    const list: SearchEntry[] = [];

    ARTICLES.forEach((a, idx) => {
      list.push({
        id: `art-${a.slug}`,
        type: 'article',
        typeLabel: 'مقالات پژوهشی',
        kicker: `مقالهٔ پژوهشی • ${a.category}`,
        title: a.title,
        subtitle: a.subtitle,
        periodGroup: a.periodLabel,
        medium: a.medium,
        route: `/articles/${a.slug}`,
        img: a.figureImg,
        alt: a.figureAlt,
        chronoOrder: idx + 10,
        searchableText: normalizePersian(
          `${a.title} ${a.latinTitle} ${a.subtitle} ${a.category} ${a.periodLabel} ${a.medium} ${a.sections.map((s) => s.heading + ' ' + s.paragraphs.join(' ')).join(' ')}`
        ),
      });
    });

    ARTWORKS.forEach((w, idx) => {
      list.push({
        id: `work-${w.slug}`,
        type: 'artwork',
        typeLabel: 'آثار هنری',
        kicker: `${w.categoryLabel} • ${w.periodLabel}`,
        title: w.title,
        subtitle: w.description,
        periodGroup: w.periodLabel,
        medium: w.medium,
        route: `/artworks/${w.slug}`,
        img: w.img,
        alt: w.alt,
        chronoOrder: idx + 1,
        searchableText: normalizePersian(
          `${w.title} ${w.latinTitle} ${w.description} ${w.periodLabel} ${w.medium} ${w.museum} ${w.artistOrPeriod}`
        ),
      });
    });

    [...IRAN_PERIODS, ...WORLD_PERIODS].forEach((p, idx) => {
      list.push({
        id: `period-${p.slug}`,
        type: 'period',
        typeLabel: 'دوره‌ها و بناهای تاریخی',
        kicker: `${p.breadcrumbParent} • ${p.dateRange}`,
        title: p.title,
        subtitle: p.summary,
        periodGroup: p.title,
        medium: 'معماری',
        route: p.section === 'world' ? `/world-art/${p.slug}` : `/iran-art/${p.slug}`,
        img: p.heroImg || STITCH_ASSETS.sheikhLotfollah.url,
        alt: p.heroAlt,
        chronoOrder: idx + 5,
        searchableText: normalizePersian(
          `${p.title} ${p.latinTitle} ${p.summary} ${p.dateRange} ${p.tabs.map((t) => t.title + ' ' + t.body).join(' ')}`
        ),
      });
    });

    GLOSSARY_TERMS.forEach((g, idx) => {
      list.push({
        id: `gloss-${g.id}`,
        type: 'glossary',
        typeLabel: 'واژه‌نامه',
        kicker: `واژه‌نامه • ${g.category}`,
        title: `${g.persian} (${g.latin})`,
        subtitle: g.definition,
        periodGroup: 'همهٔ دوره‌ها',
        medium: g.category,
        route: '/glossary',
        chronoOrder: idx + 30,
        searchableText: normalizePersian(`${g.persian} ${g.latin} ${g.definition} ${g.category}`),
      });
    });

    return list;
  }, []);

  const toggleType = (type: ContentType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const results = useMemo(() => {
    const qNorm = normalizePersian(query);
    const filtered = allEntries.filter((entry) => {
      if (!selectedTypes.includes(entry.type)) return false;

      if (periodFilter !== 'همهٔ دوره‌ها') {
        const pfNorm = normalizePersian(periodFilter);
        if (
          !normalizePersian(entry.periodGroup).includes(pfNorm) &&
          !entry.searchableText.includes(pfNorm)
        ) {
          return false;
        }
      }

      if (mediumFilter !== 'همهٔ رسانه‌ها') {
        const mfNorm = normalizePersian(mediumFilter);
        if (
          !normalizePersian(entry.medium).includes(mfNorm) &&
          !entry.searchableText.includes(mfNorm)
        ) {
          return false;
        }
      }

      if (!qNorm) return true;
      return entry.searchableText.includes(qNorm);
    });

    if (sortBy === 'chrono') {
      return [...filtered].sort((a, b) => a.chronoOrder - b.chronoOrder);
    }
    if (sortBy === 'latest') {
      return [...filtered].reverse();
    }
    return filtered;
  }, [allEntries, query, selectedTypes, periodFilter, mediumFilter, sortBy]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-10 sm:py-12 w-full">
      <header className="mb-8">
        <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-4">
          جستجوی پیشرفته در گنجینهٔ تاریخ هنر
        </h1>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="relative flex items-center max-w-3xl"
        >
          <span
            aria-hidden="true"
            className="material-symbols-outlined absolute right-4 text-light-on-surface-muted text-[22px]"
          >
            search
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="نام اثر، هنرمند، دوره، سبک یا اصطلاح هنری..."
            className="w-full rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card pr-12 pl-28 py-3.5 text-body-lg text-light-on-surface dark:text-dark-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute left-24 text-label-sm font-label text-light-on-surface-muted hover:text-indian-red px-2"
            >
              پاک کردن
            </button>
          )}
          <button
            type="submit"
            className="absolute left-2 px-5 py-2 rounded bg-indian-red text-zinc-white hover:bg-indian-red-dark font-label text-label-lg"
          >
            جستجو
          </button>
        </form>
        <p className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          پشتیبانی هوشمند از همسان‌سازی نویسه‌های فارسی و عربی (ی/ي، ک/ك)، حذف اعراب، نیم‌فاصله و ارقام فارسی/لاتین.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-3 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-lg h-fit flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface border-b border-light-outline dark:border-dark-outline pb-2">
            پالایش نتایج
          </h2>

          <div>
            <span className="font-label text-label-lg block mb-2">نوع محتوا</span>
            <div className="flex flex-col gap-gutter-xs font-body text-body-md">
              {(
                [
                  ['article', 'مقالات پژوهشی'],
                  ['artwork', 'آثار هنری'],
                  ['period', 'دوره‌ها و بناهای تاریخی'],
                  ['glossary', 'واژه‌نامه'],
                ] as [ContentType, string][]
              ).map(([key, label]) => (
                <label key={key} className="flex items-center gap-gutter-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedTypes.includes(key)}
                    onChange={() => toggleType(key)}
                    className="rounded text-light-primary"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="filter-period" className="font-label text-label-lg block mb-2">
              دورهٔ تاریخی
            </label>
            <select
              id="filter-period"
              value={periodFilter}
              onChange={(e) => setPeriodFilter(e.target.value)}
              className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-body-md px-3 py-2"
            >
              <option>همهٔ دوره‌ها</option>
              <option>ایران باستان</option>
              <option>تیموری</option>
              <option>صفوی</option>
              <option>ساسانی</option>
              <option>رنسانس</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-medium" className="font-label text-label-lg block mb-2">
              رسانه
            </label>
            <select
              id="filter-medium"
              value={mediumFilter}
              onChange={(e) => setMediumFilter(e.target.value)}
              className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-body-md px-3 py-2"
            >
              <option>همهٔ رسانه‌ها</option>
              <option>نگارگری و کتاب‌آرایی</option>
              <option>معماری</option>
              <option>نقاشی</option>
              <option>پیکرتراشی و نقش‌برجسته</option>
              <option>فلزکاری</option>
              <option>کاشی‌کاری</option>
              <option>سفالگری</option>
              <option>قالی‌بافی</option>
              <option>خوشنویسی</option>
              <option>موزائیک</option>
            </select>
          </div>
        </aside>

        {/* Results */}
        <section className="lg:col-span-9 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline dark:border-dark-outline pb-3">
            <span className="font-label text-label-lg text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
              {toPersianDigits(results.length)} نتیجه یافت شد
              {query.trim() ? ` برای «${query.trim()}»` : ''}
            </span>
            <select
              aria-label="مرتب‌سازی"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'relevant' | 'chrono' | 'latest')}
              className="rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-label-lg px-3 py-1.5"
            >
              <option value="relevant">مرتبط‌ترین</option>
              <option value="chrono">ترتیب تاریخی (قدیمی به جدید)</option>
              <option value="latest">تازه‌ترین مقالات</option>
            </select>
          </div>

          {results.length === 0 ? (
            <div className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-8 text-center">
              <p className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                نتیجه‌ای با این فیلترها یافت نشد.
              </p>
              <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
                عبارت جستجو را کوتاه‌تر کنید یا فیلترهای دوره و رسانه را روی «همه» قرار دهید.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setPeriodFilter('همهٔ دوره‌ها');
                  setMediumFilter('همهٔ رسانه‌ها');
                  setSelectedTypes(['article', 'artwork', 'period', 'glossary']);
                }}
                className="mt-4 px-5 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
              >
                بازنشانی جستجو
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {results.map((item) => (
                <AppLink
                  key={item.id}
                  to={item.route}
                  className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden hover:border-light-primary dark:hover:border-dark-primary transition-colors flex flex-col"
                >
                  {item.img && (
                    <div className="overflow-hidden">
                      <ArtworkImage
                        src={item.img}
                        alt={item.alt || item.title}
                        fallbackTitle={item.title}
                        className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-xs">
                    <span className="font-label text-label-sm text-indian-red dark:text-dark-accent">
                      {item.kicker}
                    </span>
                    <h3 className="font-body text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-3">
                      {item.subtitle}
                    </p>
                  </div>
                </AppLink>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
