import React, { useMemo, useState } from 'react';
import { GLOSSARY_TERMS } from '../data/encyclopedia';
import { normalizePersian, toPersianDigits } from '../utils/persian';
import { AppLink } from '../components/Layout';

export function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('همه');

  const categories = ['همه', 'نگارگری و کتاب‌آرایی', 'معماری و تزئینات', 'نقاشی و پیکرتراشی'];

  const filteredTerms = useMemo(() => {
    const q = normalizePersian(query);
    return GLOSSARY_TERMS.filter((term) => {
      if (category !== 'همه' && term.category !== category) return false;
      if (!q) return true;
      return normalizePersian(`${term.persian} ${term.latin} ${term.definition}`).includes(q);
    });
  }, [query, category]);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12">
      <header className="border-b border-light-outline dark:border-dark-outline pb-6 mb-8">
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
            واژه‌نامهٔ استاندارد تاریخ هنر
          </span>
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          واژه‌نامهٔ استاندارد تاریخ هنر ({toPersianDigits(GLOSSARY_TERMS.length)} اصطلاح)
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 max-w-3xl">
          فرهنگ اصطلاحات تخصصی نگارگری، معماری، کاشی‌کاری، پیکرتراشی و نقاشی ایران و جهان با برابرنهاده‌های مصوب فارسی و معادل لاتین.
        </p>

        <div className="mt-6 flex flex-col md:flex-row gap-gutter-md items-stretch md:items-center justify-between">
          <div className="relative w-full md:w-96">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجوی اصطلاح فارسی یا لاتین (مثلاً تذهیب، Tempera)..."
              aria-label="جستجو در واژه‌نامه"
              className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card py-2.5 pr-4 pl-10 font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary"
            />
            <span
              className="material-symbols-outlined text-[20px] text-light-on-surface-muted dark:text-dark-on-surface-muted absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              search
            </span>
          </div>

          <div className="flex flex-wrap gap-gutter-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={
                  category === cat
                    ? 'px-3.5 py-2 rounded bg-indian-red text-zinc-white font-label text-label-sm whitespace-nowrap'
                    : 'px-3.5 py-2 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card font-label text-label-sm hover:border-light-primary whitespace-nowrap'
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {filteredTerms.length === 0 ? (
        <div className="p-8 text-center rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card">
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted">
            اصطلاحی مطابق جستجوی شما یافت نشد.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('همه');
            }}
            className="mt-3 px-4 py-2 rounded bg-indian-red text-zinc-white font-label text-label-sm"
          >
            نمایش همهٔ واژگان
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {filteredTerms.map((term) => (
            <article
              key={term.id}
              className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-lg flex flex-col gap-2"
            >
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                {term.category}
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {term.persian}
              </h2>
              <p
                dir="ltr"
                className="font-latin-serif text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted text-right"
              >
                {term.latin}
              </p>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface leading-relaxed mt-1 flex-1">
                {term.definition}
              </p>
              <div className="pt-3 mt-2 border-t border-light-outline dark:border-dark-outline">
                <AppLink
                  to={`/search?q=${encodeURIComponent(term.persian)}`}
                  className="font-label text-label-sm text-indian-red dark:text-dark-accent hover:underline"
                >
                  جستجوی «{term.persian}» در مقالات و آثار ←
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
