import React, { useState } from 'react';
import { ARTICLES } from '../data/encyclopedia';
import { CENTRAL_SOURCES } from '../data/legalAndInfo';
import { AppLink } from '../components/Layout';

export function SourcesPage() {
  const [selectedSlug, setSelectedSlug] = useState(ARTICLES[0].slug);
  const [copied, setCopied] = useState(false);

  const selectedArticle = ARTICLES.find((a) => a.slug === selectedSlug) || ARTICLES[0];
  const citationText = `تاریخ هنر مهشید. «${selectedArticle.title}». آخرین بازبینی: ${selectedArticle.updatedAt}. نشانی اینترنتی: https://mahshidart.ir/articles/${selectedArticle.slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
    }
  };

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
            منابع و مآخذ مرکزی
          </span>
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          کتاب‌شناسی و منابع مرکزی دانشنامه
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 max-w-3xl">
          تمامی مقالات و شناسنامه‌های موزه‌ای «تاریخ هنر مهشید» بر پایهٔ پژوهش‌های معتبر تاریخ هنر ایران و جهان و آرشیوهای باز موزه‌های بین‌المللی تدوین شده‌اند.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {CENTRAL_SOURCES.map((group) => (
            <section
              key={group.group}
              className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl"
            >
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
                {group.group}
              </h2>
              <ul className="flex flex-col gap-3">
                {group.items.map((item) => {
                  const isLatin = /^[A-Za-z]/.test(item);
                  return (
                    <li
                      key={item}
                      dir={isLatin ? 'ltr' : 'rtl'}
                      className={`font-body text-body-lg text-light-on-surface dark:text-dark-on-surface pb-3 border-b border-light-outline dark:border-dark-outline last:border-b-0 last:pb-0 ${
                        isLatin ? 'font-latin-serif text-left' : ''
                      }`}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        {/* Interactive Citation Builder */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low p-gutter-xl flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            ابزار ساخت استناد دانشگاهی
          </h2>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
            مقالهٔ مورد نظر خود را برای دریافت الگوی استاندارد ارجاع انتخاب کنید:
          </p>

          <div>
            <label
              htmlFor="citation-article-select"
              className="block font-label text-label-sm text-light-on-surface dark:text-dark-on-surface mb-1.5"
            >
              انتخاب مقاله
            </label>
            <select
              id="citation-article-select"
              value={selectedSlug}
              onChange={(e) => {
                setSelectedSlug(e.target.value);
                setCopied(false);
              }}
              className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card px-3 py-2 font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
            >
              {ARTICLES.map((art) => (
                <option key={art.slug} value={art.slug}>
                  {art.title}
                </option>
              ))}
            </select>
          </div>

          <div className="p-3.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card font-body text-body-md text-light-on-surface dark:text-dark-on-surface leading-relaxed">
            {citationText}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full py-2.5 rounded bg-indian-red hover:bg-indian-red-hover text-zinc-white font-label text-label-lg inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {copied ? 'check' : 'content_copy'}
            </span>
            {copied ? 'متن استناد کپی شد' : 'کپی متن استناد'}
          </button>

          <AppLink
            to="/legal#citation"
            className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline text-center"
          >
            مطالعهٔ مقررات نقل‌قول و استناد ←
          </AppLink>
        </aside>
      </div>
    </div>
  );
}
