import React, { useMemo, useState } from 'react';
import {
  ARTICLES,
  ARTWORKS,
  WORLD_CHAPTERS_LIST,
  WORLD_PERIODS,
} from '../data/encyclopedia';
import { STITCH_ASSETS } from '../data/assets';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';
import { normalizePersian, toPersianDigits } from '../utils/persian';

const DETAILED_WORLD_SLUGS = new Set(WORLD_PERIODS.map((p) => p.slug));

export function WorldArtPage({ chapterSlug }: { chapterSlug?: string }) {
  const [query, setQuery] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string>(
    chapterSlug || WORLD_CHAPTERS_LIST[10].slug
  );

  const filteredChapters = useMemo(() => {
    const q = normalizePersian(query);
    if (!q) return WORLD_CHAPTERS_LIST;
    return WORLD_CHAPTERS_LIST.filter((c) =>
      normalizePersian(`${c.title} ${c.date} ${c.summary}`).includes(q)
    );
  }, [query]);

  const activeChapter =
    WORLD_CHAPTERS_LIST.find((c) => c.slug === (chapterSlug || selectedSlug)) ||
    WORLD_CHAPTERS_LIST[0];

  const renaissanceArticle =
    ARTICLES.find((a) => a.slug === 'early-renaissance-florence') || ARTICLES[0];
  const worldArtworks = ARTWORKS.filter(
    (a) =>
      a.periodSlug === 'renaissance' ||
      a.periodSlug === 'mesopotamia' ||
      a.slug === 'florence-early-renaissance-tempera' ||
      a.slug === 'elamite-mesopotamian-relief'
  );

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-light-primary-container dark:bg-dark-primary-container border-b border-light-outline dark:border-dark-outline py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-sm">
            <nav
              aria-label="مسیر راهنما"
              className="flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted"
            >
              <AppLink to="/" className="hover:underline">
                خانه
              </AppLink>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                chevron_left
              </span>
              <span className="text-light-on-surface dark:text-dark-on-surface">هنر جهان</span>
            </nav>
            <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              تاریخ هنر جهان؛ از غارهای پیش از تاریخ تا هنر سدهٔ بیستم
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
              پانزده فصل پیوسته از تاریخ هنر تمدن‌های بزرگ جهان—از میان‌رودان و مصر باستان تا یونان، روم، بیزانس، جهان اسلام، رنسانس، باروک و نهضت‌های مدرن سدهٔ بیستم—با نگاه تطبیقی به جایگاه هنر ایران.
            </p>
            <div className="flex flex-wrap gap-gutter-sm mt-2">
              <AppLink
                to="/world-art/renaissance"
                className="px-5 py-2.5 rounded bg-indian-red hover:bg-indian-red-hover text-zinc-white font-label text-label-lg whitespace-nowrap transition-colors"
              >
                ورود به فصل رنسانس
              </AppLink>
              <AppLink
                to="/world-art/mesopotamia"
                className="px-5 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:border-light-primary font-label text-label-lg whitespace-nowrap transition-colors"
              >
                تمدن‌های باستان و میان‌رودان
              </AppLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-md overflow-hidden border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card">
              <ArtworkImage
                src={STITCH_ASSETS.renaissanceFlorenceSlide.url}
                alt={STITCH_ASSETS.renaissanceFlorenceSlide.alt}
                fallbackTitle="هنر جهان — رنسانس فلورانس"
                className="w-full aspect-[4/3] object-cover"
              />
              <figcaption className="p-3 font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                کارگاه رنسانس آغازین فلورانس • سدهٔ پانزدهم میلادی
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Main 15 Chapters Explorer */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-8">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              پانزده فصل بنیادین هنر جهان
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
              هر فصل را برگزینید تا خلاصهٔ تاریخی و پیوندهای پژوهشی مرتبط نمایش داده شود.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="فیلتر فصل‌ها (مثلاً رنسانس، مصر، بیزانس)..."
              aria-label="فیلتر فصل‌های هنر جهان"
              className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card py-2.5 pr-4 pl-10 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
            />
            <span
              className="material-symbols-outlined text-[20px] text-light-on-surface-muted dark:text-dark-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              search
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Chapters List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            {filteredChapters.map((chap, idx) => {
              const isSelected = chap.slug === activeChapter.slug;
              const hasFullPeriod = DETAILED_WORLD_SLUGS.has(chap.slug);
              return (
                <button
                  key={chap.slug}
                  type="button"
                  onClick={() => setSelectedSlug(chap.slug)}
                  className={
                    isSelected
                      ? 'text-right p-4 rounded-md border-2 border-indian-red bg-light-surface-card dark:bg-dark-surface-card flex flex-col gap-1.5 transition-colors'
                      : 'text-right p-4 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:border-light-primary dark:hover:border-dark-primary flex flex-col gap-1.5 transition-colors'
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-indian-red dark:text-dark-accent tabular-nums">
                      فصل {toPersianDigits(idx + 1)} • {chap.date}
                    </span>
                    {hasFullPeriod && (
                      <span className="font-label text-[11px] px-2 py-0.5 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary">
                        نمای کامل دوره
                      </span>
                    )}
                  </div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {chap.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-2">
                    {chap.summary}
                  </p>
                </button>
              );
            })}
            {filteredChapters.length === 0 && (
              <div className="sm:col-span-2 p-8 text-center rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card">
                <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  فصلی با این کلیدواژه یافت نشد.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-3 px-4 py-1.5 rounded bg-indian-red text-zinc-white font-label text-label-sm"
                >
                  نمایش همهٔ ۱۵ فصل
                </button>
              </div>
            )}
          </div>

          {/* Active Chapter Detail Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
              بازبینی فصل • {activeChapter.date}
            </span>
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {activeChapter.title}
            </h3>
            <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
              {activeChapter.summary}
            </p>

            <div className="border-t border-light-outline dark:border-dark-outline pt-4 flex flex-col gap-gutter-xs">
              {DETAILED_WORLD_SLUGS.has(activeChapter.slug) ? (
                <AppLink
                  to={`/world-art/${activeChapter.slug}`}
                  className="w-full text-center px-5 py-2.5 rounded bg-indian-red hover:bg-indian-red-hover text-zinc-white font-label text-label-lg transition-colors"
                >
                  مطالعهٔ صفحهٔ کامل این دوره
                </AppLink>
              ) : (
                <AppLink
                  to={`/search?q=${encodeURIComponent(activeChapter.title.split(' ')[1] || activeChapter.title)}`}
                  className="w-full text-center px-5 py-2.5 rounded bg-indian-red hover:bg-indian-red-hover text-zinc-white font-label text-label-lg transition-colors"
                >
                  جستجوی مدخل‌های مرتبط در دانشنامه
                </AppLink>
              )}

              <AppLink
                to="/articles/early-renaissance-florence"
                className="w-full text-center px-5 py-2.5 rounded border border-light-outline dark:border-dark-outline hover:border-light-primary font-label text-label-lg transition-colors"
              >
                مطالعهٔ جستار رنسانس فلورانس
              </AppLink>
            </div>

            <div className="bg-light-surface-low dark:bg-dark-surface-low rounded p-4 border border-light-outline dark:border-dark-outline">
              <h4 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-1.5">
                پیوند تطبیقی با هنر ایران
              </h4>
              <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                برای درک گفت‌وگوی فرهنگی میان شرق و غرب، هم‌زمانی سنت‌های نگارگری هرات با کواتروچنتوی فلورانس و پیوند میان‌رودان با هنر هخامنشی را در بخش‌های زیر دنبال کنید:
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <AppLink
                  to="/iran-art/timurid-herat"
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                >
                  دورهٔ تیموری و هرات ←
                </AppLink>
                <AppLink
                  to="/iran-art/achaemenid"
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                >
                  هنر هخامنشی ←
                </AppLink>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Featured World Artworks & Essay */}
      <section className="border-t border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              آثار و مقالات برگزیدهٔ هنر جهان
            </h2>
            <AppLink
              to="/artworks"
              className="font-label text-label-lg text-indian-red dark:text-dark-accent hover:underline"
            >
              فهرست کامل آثار ←
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {worldArtworks.slice(0, 2).map((w) => (
              <AppLink
                key={w.slug}
                to={`/artworks/${w.slug}`}
                className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden flex flex-col hover:border-light-primary transition-colors"
              >
                <ArtworkImage
                  src={w.img}
                  alt={w.alt}
                  fallbackTitle={w.title}
                  className="w-full h-52 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="p-gutter-lg flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                    {w.periodLabel}
                  </span>
                  <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {w.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-2">
                    {w.description}
                  </p>
                </div>
              </AppLink>
            ))}

            <AppLink
              to={`/articles/${renaissanceArticle.slug}`}
              className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden flex flex-col hover:border-light-primary transition-colors"
            >
              <ArtworkImage
                src={renaissanceArticle.figureImg}
                alt={renaissanceArticle.figureAlt}
                fallbackTitle={renaissanceArticle.title}
                className="w-full h-52 object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
              <div className="p-gutter-lg flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-indian-red dark:text-dark-accent">
                  مقالهٔ پژوهشی • {renaissanceArticle.readTime}
                </span>
                <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {renaissanceArticle.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted line-clamp-2">
                  {renaissanceArticle.subtitle}
                </p>
              </div>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}
