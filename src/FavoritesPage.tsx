import React, { useState } from 'react';
import { ARTICLES, ARTWORKS } from '../data/encyclopedia';
import { useApp } from '../context/AppContext';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';
import { toPersianDigits } from '../utils/persian';

export function FavoritesPage() {
  const { favorites, toggleFavorite, user, setAuthModalOpen } = useApp();
  const [filterTab, setFilterTab] = useState<'all' | 'artworks' | 'articles'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const savedArtworks = ARTWORKS.filter((a) => favorites.includes(a.slug));
  const savedArticles = ARTICLES.filter((a) => favorites.includes(a.slug));

  const totalCount = savedArtworks.length + savedArticles.length;

  const handleClearAll = () => {
    favorites.forEach((slug) => toggleFavorite(slug));
    setConfirmClear(false);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12">
      <header className="border-b border-light-outline dark:border-dark-outline pb-6 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
        <div>
          <nav
            aria-label="مسیر راهنما"
            className="flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mb-3"
          >
            <AppLink to="/" className="hover:underline">
              خانه
            </AppLink>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_left
            </span>
            <span className="text-light-on-surface dark:text-dark-on-surface">
              علاقه‌مندی‌ها و مجموعه‌های شخصی
            </span>
          </nav>
          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            مجموعه‌های شخصی و نشان‌شده‌ها ({toPersianDigits(totalCount)})
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 max-w-3xl">
            {user
              ? `دفتر یادداشت و آثار منتخب ${user.name}؛ ذخیره‌سازی محلی در مرورگر شما فعال است.`
              : 'آثار هنری و مقالات پژوهشی نشان‌شده در این فهرست نگهداری می‌شوند تا هر زمان برای مطالعه و پژوهش به آن‌ها بازگردید.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-xs">
          {!user && (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="px-4 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:border-light-primary font-label text-label-lg"
            >
              ورود برای شخصی‌سازی نمایه
            </button>
          )}
          {totalCount > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="px-4 py-2 rounded border border-light-outline dark:border-dark-outline text-indian-red dark:text-dark-accent hover:border-indian-red font-label text-label-lg"
            >
              پاک‌کردن همه
            </button>
          )}
          {confirmClear && (
            <div className="flex items-center gap-2 bg-light-surface-card dark:bg-dark-surface-card border border-indian-red rounded px-3 py-1.5">
              <span className="font-label text-label-sm">حذف همهٔ موارد؟</span>
              <button
                type="button"
                onClick={handleClearAll}
                className="font-label text-label-sm px-2.5 py-1 rounded bg-indian-red text-zinc-white"
              >
                بله
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="font-label text-label-sm px-2.5 py-1 rounded border border-light-outline dark:border-dark-outline"
              >
                انصراف
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-gutter-xs mb-8">
        {[
          { id: 'all', label: `همه (${toPersianDigits(totalCount)})` },
          { id: 'artworks', label: `آثار هنری (${toPersianDigits(savedArtworks.length)})` },
          { id: 'articles', label: `مقالات پژوهشی (${toPersianDigits(savedArticles.length)})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterTab(tab.id as typeof filterTab)}
            className={
              filterTab === tab.id
                ? 'px-4 py-2 rounded bg-indian-red text-zinc-white font-label text-label-lg'
                : 'px-4 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card font-label text-label-lg hover:border-light-primary'
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {totalCount === 0 ? (
        <div className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-10 text-center flex flex-col items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-[42px] text-light-on-surface-muted dark:text-dark-on-surface-muted"
            aria-hidden="true"
          >
            bookmark_border
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            هنوز اثر یا مقاله‌ای نشان نشده است
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-xl">
            با کلیک بر دکمهٔ «افزودن به علاقه‌مندی‌ها» در صفحهٔ هر اثر هنری یا مقالهٔ پژوهشی، مجموعهٔ مطالعاتی خود را بسازید.
          </p>
          <div className="flex flex-wrap gap-gutter-sm mt-2">
            <AppLink
              to="/artworks"
              className="px-5 py-2.5 rounded bg-indian-red text-zinc-white font-label text-label-lg"
            >
              مرور گالری آثار
            </AppLink>
            <AppLink
              to="/articles"
              className="px-5 py-2.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-lg"
            >
              فهرست مقالات
            </AppLink>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {(filterTab === 'all' || filterTab === 'artworks') && savedArtworks.length > 0 && (
            <section>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
                آثار هنری منتخب
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {savedArtworks.map((work) => (
                  <article
                    key={work.slug}
                    className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden flex flex-col"
                  >
                    <AppLink to={`/artworks/${work.slug}`} className="block overflow-hidden">
                      <ArtworkImage
                        src={work.img}
                        alt={work.alt}
                        fallbackTitle={work.title}
                        className="w-full h-52 object-cover hover:scale-[1.02] transition-transform duration-300"
                      />
                    </AppLink>
                    <div className="p-gutter-lg flex flex-col gap-2 flex-1">
                      <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                        {work.periodLabel}
                      </span>
                      <AppLink
                        to={`/artworks/${work.slug}`}
                        className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface hover:underline"
                      >
                        {work.title}
                      </AppLink>
                      <p className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted flex-1">
                        {work.museum}
                      </p>
                      <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex items-center justify-between">
                        <AppLink
                          to={`/artworks/${work.slug}`}
                          className="font-label text-label-sm text-indian-red dark:text-dark-accent hover:underline"
                        >
                          مشاهدهٔ شناسنامه ←
                        </AppLink>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(work.slug)}
                          className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-indian-red"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            bookmark_remove
                          </span>
                          حذف
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(filterTab === 'all' || filterTab === 'articles') && savedArticles.length > 0 && (
            <section>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
                مقالات پژوهشی منتخب
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
                {savedArticles.map((art) => (
                  <article
                    key={art.slug}
                    className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden flex flex-col"
                  >
                    <AppLink to={`/articles/${art.slug}`} className="block overflow-hidden">
                      <ArtworkImage
                        src={art.figureImg}
                        alt={art.figureAlt}
                        fallbackTitle={art.title}
                        className="w-full h-48 object-cover hover:scale-[1.02] transition-transform duration-300"
                      />
                    </AppLink>
                    <div className="p-gutter-lg flex flex-col gap-2 flex-1">
                      <span className="font-label text-label-sm text-indian-red dark:text-dark-accent">
                        {art.category}
                      </span>
                      <AppLink
                        to={`/articles/${art.slug}`}
                        className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface hover:underline"
                      >
                        {art.title}
                      </AppLink>
                      <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted flex-1 line-clamp-2">
                        {art.subtitle}
                      </p>
                      <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex items-center justify-between">
                        <AppLink
                          to={`/articles/${art.slug}`}
                          className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
                        >
                          ادامهٔ مطالعه ←
                        </AppLink>
                        <button
                          type="button"
                          onClick={() => toggleFavorite(art.slug)}
                          className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-indian-red"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            bookmark_remove
                          </span>
                          حذف
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
