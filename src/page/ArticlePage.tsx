import React, { useEffect, useState } from 'react';
import { ARTICLES, GLOSSARY_TERMS } from '../data/encyclopedia';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';
import { useApp } from '../context/AppContext';

export function ArticlePage({ articleSlug }: { articleSlug?: string }) {
  const { isFavorite, toggleFavorite } = useApp();
  const [selectedPeriodFilter, setSelectedPeriodFilter] = useState('همه');

  // If route is /articles (index), show the scholarly archive list + quick jump
  if (!articleSlug) {
    const periods = ['همه', ...Array.from(new Set(ARTICLES.map((a) => a.periodLabel)))];
    const filtered =
      selectedPeriodFilter === 'همه'
        ? ARTICLES
        : ARTICLES.filter((a) => a.periodLabel === selectedPeriodFilter);

    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12">
        <header className="mb-8 border-b border-light-outline dark:border-dark-outline pb-6">
          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            مقالات پژوهشی تاریخ هنر
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 max-w-3xl">
            جستارهای مستند دربارهٔ دوره‌ها، مکاتب نگارگری، معماری و تحولات هنر ایران و جهان همراه با منابع علمی و آزمونک‌های آموزشی.
          </p>
          <div className="flex flex-wrap gap-gutter-xs mt-5">
            {periods.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSelectedPeriodFilter(p)}
                className={
                  selectedPeriodFilter === p
                    ? 'px-4 py-1.5 rounded bg-indian-red text-zinc-white font-label text-label-lg whitespace-nowrap'
                    : 'px-4 py-1.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card font-label text-label-lg hover:border-light-primary whitespace-nowrap'
                }
              >
                {p}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {filtered.map((art) => (
            <AppLink
              key={art.slug}
              to={`/articles/${art.slug}`}
              className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="overflow-hidden">
                <ArtworkImage
                  src={art.figureImg}
                  alt={art.figureAlt}
                  fallbackTitle={art.title}
                  className="w-full h-52 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                  {art.periodLabel} • زمان مطالعه: {art.readTime}
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {art.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted flex-1">
                  {art.subtitle}
                </p>
                <span className="font-label text-label-lg text-indian-red dark:text-dark-accent mt-2">
                  مطالعهٔ مقاله ←
                </span>
              </div>
            </AppLink>
          ))}
        </div>
      </div>
    );
  }

  const article = ARTICLES.find((a) => a.slug === articleSlug) || ARTICLES[0];
  return <ArticleReaderView article={article} isFavorite={isFavorite} toggleFavorite={toggleFavorite} />;
}

function ArticleReaderView({
  article,
  isFavorite,
  toggleFavorite,
}: {
  article: (typeof ARTICLES)[number];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
}) {
  const [readPercent, setReadPercent] = useState(18);
  const [activeSec, setActiveSec] = useState(article.sections[0]?.id || 'sec-1');
  const [quizAnswer, setQuizAnswer] = useState<boolean | null>(null);
  const [activeGlossaryId, setActiveGlossaryId] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [reportSent, setReportSent] = useState(false);
  const [comments, setComments] = useState<{ author: string; text: string; pending: boolean }[]>([
    {
      author: 'الهام کاظمی (دانشجوی مرمت)',
      text: 'ارجاع به شاهنامهٔ بایسنقری و تفکیک نقش کارگاه هرات بسیار روشن و آموزشی بود.',
      pending: false,
    },
  ]);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentBody, setCommentBody] = useState('');

  useEffect(() => {
    setQuizAnswer(null);
    setActiveSec(article.sections[0]?.id || 'sec-1');
  }, [article.slug, article.sections]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const pct = Math.min(100, Math.max(8, Math.round((scrollTop / maxScroll) * 100)));
      setReadPercent(pct);

      for (const sec of article.sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) setActiveSec(sec.id);
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [article.sections]);

  const saved = isFavorite(`article:${article.slug}`);

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {}
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    setReportSent(true);
    setReportText('');
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentBody.trim()) return;
    setComments((prev) => [
      ...prev,
      {
        author: commentAuthor.trim() || 'خوانندهٔ مهمان',
        text: commentBody.trim(),
        pending: true,
      },
    ]);
    setCommentAuthor('');
    setCommentBody('');
  };

  const activeGlossaryTerm = GLOSSARY_TERMS.find((t) => t.id === activeGlossaryId);

  const renderParagraphWithGlossary = (text: string) => {
    const targetTerms = ['تذهیب', 'تجلید', 'ژرفانمایی خطی', 'نگارگری', 'چسب‌رنگ'];
    for (const term of targetTerms) {
      if (text.includes(term)) {
        const parts = text.split(term);
        const termObj = GLOSSARY_TERMS.find((g) => g.persian === term);
        if (termObj) {
          return (
            <>
              {parts[0]}
              <button
                type="button"
                onClick={() =>
                  setActiveGlossaryId((prev) => (prev === termObj.id ? null : termObj.id))
                }
                title={`${termObj.persian}: ${termObj.definition}`}
                className="underline decoration-dotted text-indian-red dark:text-dark-accent font-medium mx-0.5"
              >
                {term}
              </button>
              {parts.slice(1).join(term)}
            </>
          );
        }
      }
    }
    return text;
  };

  return (
    <>
      {/* Live Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-light-outline dark:bg-dark-outline z-50 no-print">
        <div
          className="h-full bg-indian-red transition-all duration-150"
          style={{ width: `${readPercent}%` }}
        />
      </div>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-10 sm:py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-3 no-print">
            <div className="lg:sticky lg:top-24 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                فهرست مطالب مقاله
              </h2>
              <nav aria-label="فهرست بخش‌های مقاله" className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {article.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveSec(sec.id)}
                    className={
                      activeSec === sec.id
                        ? 'text-indian-red dark:text-dark-accent font-semibold'
                        : 'hover:text-light-primary dark:hover:text-dark-primary'
                    }
                  >
                    {sec.heading}
                  </a>
                ))}
                <a
                  href="#quiz"
                  className="hover:text-light-primary dark:hover:text-dark-primary"
                >
                  آزمونک کوتاه فصل
                </a>
                <a
                  href="#sources"
                  className="hover:text-light-primary dark:hover:text-dark-primary"
                >
                  مطالب مرتبط و منابع
                </a>
              </nav>

              <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex flex-wrap gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline text-label-sm font-label hover:bg-light-primary-container dark:hover:bg-dark-primary-container whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    print
                  </span>
                  <span>چاپ</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyShare}
                  className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline text-label-sm font-label hover:bg-light-primary-container dark:hover:bg-dark-primary-container whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    share
                  </span>
                  <span>{copiedLink ? 'رونوشت شد' : 'اشتراک‌گذاری'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(`article:${article.slug}`)}
                  className={
                    saved
                      ? 'inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded bg-indian-red text-zinc-white text-label-sm font-label whitespace-nowrap'
                      : 'inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline text-label-sm font-label hover:bg-light-primary-container dark:hover:bg-dark-primary-container whitespace-nowrap'
                  }
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {saved ? 'bookmark_added' : 'bookmark_add'}
                  </span>
                  <span>{saved ? 'ذخیره‌شده' : 'ذخیره'}</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Article Body */}
          <article className="lg:col-span-9 max-w-prose">
            <header className="mb-8 border-b border-light-outline dark:border-dark-outline pb-6">
              <div className="flex flex-wrap items-center gap-gutter-md font-label text-label-sm text-light-primary dark:text-dark-primary mb-3">
                <span>{article.category}</span>
                <span>•</span>
                <span className="tabular-nums">زمان مطالعه: {article.readTime}</span>
                <span>•</span>
                <span className="tabular-nums">به‌روزرسانی: {article.updatedAt}</span>
              </div>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {article.title} (
                <span className="font-latin text-headline-md" dir="ltr">
                  {article.latinTitle}
                </span>
                )
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-4 text-pretty">
                {article.subtitle}
              </p>
            </header>

            <figure className="mb-8 rounded-md overflow-hidden border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card">
              <ArtworkImage
                src={article.figureImg}
                alt={article.figureAlt}
                fallbackTitle={article.title}
                className="w-full h-72 sm:h-96 object-cover"
              />
              <figcaption className="p-gutter-md font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {article.figureCaption}
              </figcaption>
            </figure>

            {activeGlossaryTerm && (
              <div className="mb-6 rounded-md border border-light-outline dark:border-dark-outline bg-light-primary-container dark:bg-dark-primary-container p-4 flex items-start justify-between gap-4">
                <div>
                  <span className="font-label text-label-lg text-light-primary dark:text-dark-primary">
                    واژه‌نامه: {activeGlossaryTerm.persian} (
                    <span className="font-latin" dir="ltr">
                      {activeGlossaryTerm.latin}
                    </span>
                    )
                  </span>
                  <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface mt-1">
                    {activeGlossaryTerm.definition}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGlossaryId(null)}
                  aria-label="بستن توضیح واژه"
                  className="text-light-on-surface-muted hover:text-light-on-surface"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            )}

            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="mb-8 scroll-mt-24">
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-3">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty mb-4"
                  >
                    {renderParagraphWithGlossary(p)}
                  </p>
                ))}
              </section>
            ))}

            {/* Chapter Quiz */}
            <section
              id="quiz"
              className="my-10 rounded-md border border-light-outline dark:border-dark-outline bg-light-primary-container dark:bg-dark-primary-container p-6 sm:p-gutter-xl scroll-mt-24"
            >
              <h2 className="font-headline text-headline-sm text-light-on-primary-container dark:text-dark-on-primary-container mb-3">
                آزمونک کوتاه فصل
              </h2>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface mb-4">
                {article.quiz.question}
              </p>
              <div className="flex flex-col gap-gutter-xs">
                {article.quiz.options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setQuizAnswer(opt.correct)}
                    className="text-right px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:border-light-primary font-body text-body-md transition-colors"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {quizAnswer !== null && (
                <p
                  className={
                    quizAnswer
                      ? 'font-label text-label-lg mt-3 text-light-primary dark:text-dark-primary'
                      : 'font-label text-label-lg mt-3 text-indian-red dark:text-dark-accent'
                  }
                >
                  {quizAnswer ? article.quiz.correctFeedback : article.quiz.wrongFeedback}
                </p>
              )}
            </section>

            {/* Error Report & Sources */}
            <section
              id="sources"
              className="pt-6 border-t border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md scroll-mt-24"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  منابع این مقاله
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setReportOpen((prev) => !prev);
                    setReportSent(false);
                  }}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-indian-red dark:text-dark-accent hover:underline"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    flag
                  </span>
                  <span>گزارش اشتباه در متن</span>
                </button>
              </div>

              {reportOpen && (
                <form
                  onSubmit={handleReportSubmit}
                  className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-4 flex flex-col gap-3"
                >
                  <label htmlFor="err-report" className="font-label text-label-lg">
                    شرح خطای تاریخی، املایی یا منبع:
                  </label>
                  <textarea
                    id="err-report"
                    rows={3}
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    placeholder="لطفاً جمله یا بخش مورد نظر را برای بازبینی تحریریه بنویسید..."
                    className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-3 text-body-md"
                  />
                  <div className="flex items-center gap-3">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded bg-indian-red text-zinc-white font-label text-label-sm"
                    >
                      ارسال به تحریریه
                    </button>
                    {reportSent && (
                      <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                        گزارش شما با موفقیت برای بازبینی ثبت شد.
                      </span>
                    )}
                  </div>
                </form>
              )}

              <ul className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted flex flex-col gap-gutter-xs">
                {article.sources.map((src) => (
                  <li key={src.text}>
                    •{' '}
                    <span className={src.isLatin ? 'font-latin' : ''} dir={src.isLatin ? 'ltr' : undefined}>
                      {src.text}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Moderated Reader Comments */}
            <section className="mt-10 pt-6 border-t border-light-outline dark:border-dark-outline no-print">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
                دیدگاه‌های پژوهشی
              </h2>
              <div className="flex flex-col gap-3 mb-6">
                {comments.map((c, i) => (
                  <div
                    key={i}
                    className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-4"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                        {c.author}
                      </span>
                      {c.pending && (
                        <span className="font-label text-label-sm text-indian-red dark:text-dark-accent">
                          در انتظار تایید تحریریه
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {c.text}
                    </p>
                  </div>
                ))}
              </div>
              <form
                onSubmit={handleCommentSubmit}
                className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-5 flex flex-col gap-3"
              >
                <input
                  type="text"
                  value={commentAuthor}
                  onChange={(e) => setCommentAuthor(e.target.value)}
                  placeholder="نام شما (اختیاری)"
                  className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface px-3.5 py-2 text-body-md"
                />
                <textarea
                  rows={3}
                  value={commentBody}
                  onChange={(e) => setCommentBody(e.target.value)}
                  placeholder="پرسش یا دیدگاه علمی خود را دربارهٔ این مقاله بنویسید..."
                  className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-3.5 text-body-md"
                />
                <button
                  type="submit"
                  className="self-start px-5 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
                >
                  ثبت دیدگاه
                </button>
              </form>
            </section>
          </article>
        </div>
      </div>
    </>
  );
}
