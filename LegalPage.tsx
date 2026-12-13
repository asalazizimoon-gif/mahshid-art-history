import React, { useEffect } from 'react';
import { LEGAL_SECTIONS } from '../data/legalAndInfo';
import { AppLink } from '../components/Layout';

export function LegalPage({ focusHash }: { focusHash?: string }) {
  useEffect(() => {
    const hash = focusHash || window.location.hash.replace('#', '');
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [focusHash]);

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
            قوانین، حریم خصوصی و حقوق تصاویر
          </span>
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          مقررات حقوقی، مالکیت معنوی و شفافیت تصاویر
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 max-w-3xl">
          چارچوب حقوقی استفاده از پایگاه آموزشی «تاریخ هنر مهشید»، اصول نشر تصاویر موزه‌ای، شیوهٔ استناد، حفظ حریم خصوصی و استانداردهای دسترس‌پذیری.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-lg">
          <h2 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-3 pb-2 border-b border-light-outline dark:border-dark-outline">
            فهرست بخش‌های حقوقی
          </h2>
          <nav aria-label="فهرست بخش‌های حقوقی" className="flex flex-col gap-2">
            {LEGAL_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const target = document.getElementById(sec.id);
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-indian-red dark:hover:text-dark-accent py-1 transition-colors"
              >
                {sec.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
          {LEGAL_SECTIONS.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="scroll-mt-24 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl flex flex-col gap-gutter-sm"
            >
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {sec.title}
              </h2>
              {sec.body.map((para) => (
                <p
                  key={para}
                  className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed"
                >
                  {para}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pr-5 flex flex-col gap-2 mt-1">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface leading-relaxed"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {sec.citationExample && (
                <div className="mt-2 p-4 rounded bg-light-surface-low dark:bg-dark-surface-low border border-light-outline dark:border-dark-outline font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  <strong>نمونهٔ استناد: </strong>
                  {sec.citationExample}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
