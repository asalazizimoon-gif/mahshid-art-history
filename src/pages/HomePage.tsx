import React, { useEffect, useState } from 'react';
import { STITCH_ASSETS } from '../data/assets';
import {
  ARTICLES,
  EVENTS,
  HERO_SLIDES,
  MEDIUM_CATEGORIES,
  TIMELINE_ERAS,
} from '../data/encyclopedia';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);
  const [eraIdx, setEraIdx] = useState(1); // Default: ایران باستان و هخامنشی (matching Stitch Home.html)
  const [nlEmail, setNlEmail] = useState('');
  const [nlStatus, setNlStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (slidePaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slidePaused]);

    const activeSlide = HERO_SLIDES[slideIdx] || HERO_SLIDES[0] || { img: '', alt: '', era: '', caption: '', targetRoute: '/', artworkSlug: '' };
  const activeEra = TIMELINE_ERAS[eraIdx] || TIMELINE_ERAS[0] || { date: '', title: '', desc: '', route: '/' };


  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nlEmail.trim() || !nlEmail.includes('@')) {
      setNlStatus('error');
      return;
    }
    setNlStatus('success');
    setNlEmail('');
  };

  return (
    <div id="top">
      {/* Hero Slideshow */}
      <section
        className="relative border-b border-light-outline dark:border-dark-outline bg-ivory-black text-zinc-white overflow-hidden"
        onMouseEnter={() => setSlidePaused(true)}
        onMouseLeave={() => setSlidePaused(false)}
      >
        <div className="relative h-[460px] sm:h-[520px] w-full">
          <ArtworkImage
            src={activeSlide.img}
            alt={activeSlide.alt}
            fallbackTitle={activeSlide.era}
            className="w-full h-full object-cover opacity-75 transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ivory-black via-ivory-black/75 to-ivory-black/25" />
          <div className="absolute inset-0 max-w-[1320px] mx-auto px-4 sm:px-page-margin flex flex-col justify-end pb-10 sm:pb-12">
            <span className="font-label text-label-lg text-zinc-white mb-2">
              {activeSlide.era}
            </span>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-zinc-white text-balance max-w-3xl mb-4">
              سفری در تاریخ هنر
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-zinc-white/90 max-w-2xl mb-6 text-pretty">
              {activeSlide.caption}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <AppLink
                  to={activeSlide.targetRoute}
                  className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded bg-indian-red text-zinc-white hover:bg-indian-red-dark transition-colors font-label text-label-lg whitespace-nowrap"
                >
                  <span>آغاز گشت‌وگذار</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_back
                  </span>
                </AppLink>
                <AppLink
                  to={`/artworks/${activeSlide.artworkSlug}`}
                  className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded border border-zinc-white/60 text-zinc-white hover:bg-zinc-white/10 transition-colors font-label text-label-lg whitespace-nowrap"
                >
                  <span>مشاهدهٔ اثر شاخص</span>
                </AppLink>
              </div>
              <div className="flex items-center gap-gutter-sm" role="group" aria-label="کنترل اسلایدهای برگزیده">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(i)}
                    aria-label={`اسلاید ${i + 1}: ${s.era}`}
                    aria-pressed={i === slideIdx}
                    className={
                      i === slideIdx
                        ? 'w-8 h-2 rounded-full bg-indian-red transition-colors'
                        : 'w-8 h-2 rounded-full bg-zinc-white/40 hover:bg-zinc-white/70 transition-colors'
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Large Gateways: هنر ایران & هنر جهان */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-section">
        <div className="flex items-baseline justify-between mb-8">
          <div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              دروازه‌های اصلی دانشنامه
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
              مسیر پژوهش خود را از میراث هنری فلات ایران یا تاریخ هنر تمدن‌های جهان آغاز کنید.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          <AppLink
            to="/iran-art/achaemenid"
            className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <div className="md:col-span-5 h-64 md:h-auto overflow-hidden">
              <ArtworkImage
                                src={STITCH_ASSETS?.sheikhLotfollah?.url || ''}
                alt={STITCH_ASSETS?.sheikhLotfollah?.alt || 'هنر ایران'}

                
       fallbackTitle="هنر ایران"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-7 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  بخش نخست • ایران پیش و پس از اسلام
                </span>
                <h3 className="font-body text-headline-md text-light-on-surface dark:text-dark-on-surface mt-2">
                  هنر ایران
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-3 text-pretty">
                  از سفال‌های پیشاتاریخی سیلک و نقش‌برجسته‌های هخامنشی و ساسانی تا شکوه نگارگری مکتب هرات، معماری صفوی و هنر قاجار.
                </p>
              </div>
              <div className="flex items-center gap-gutter-xs text-indian-red dark:text-dark-accent font-label text-label-lg">
                <span>ورود به گاه‌شماری هنر ایران</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
              </div>
            </div>
          </AppLink>

          <AppLink
            to="/world-art"
            className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch hover:border-light-primary dark:hover:border-dark-primary transition-colors"
          >
            <div className="md:col-span-5 h-64 md:h-auto overflow-hidden">
              <ArtworkImage
                             src={STITCH_ASSETS?.renaissanceTemperaCard?.url || ''}

                             alt={STITCH_ASSETS?.renaissanceTemperaCard?.alt || 'هنر جهان'}

                fallbackTitle="هنر جهان"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="md:col-span-7 p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  بخش دوم • از پیش از تاریخ تا سدهٔ بیستم
                </span>
                <h3 className="font-body text-headline-md text-light-on-surface dark:text-dark-on-surface mt-2">
                  هنر جهان
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-3 text-pretty">
                  تمدن‌های بین‌النهرین و مصر، یونان و روم باستان، بیزانس، دنیای اسلام، رنسانس، باروک و جنبش‌های مدرن سدهٔ بیستم.
                </p>
              </div>
              <div className="flex items-center gap-gutter-xs text-indian-red dark:text-dark-accent font-label text-label-lg">
                <span>ورود به گاه‌شماری هنر جهان</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
              </div>
            </div>
          </AppLink>
        </div>
      </section>

      {/* Interactive Horizontal Timeline */}
      <section className="bg-light-primary-container dark:bg-dark-primary-container border-y border-light-outline dark:border-dark-outline py-section">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-8">
            <div>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary-container dark:text-dark-on-primary-container">
                گاه‌شمار تعاملی تاریخ هنر
              </h2>
              <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
                برای مشاهدهٔ خلاصهٔ هر دوره، بر یکی از ایستگاه‌های زمانی کلیک کنید.
              </p>
            </div>
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
              از ۳۰٬۰۰۰ پیش از میلاد تا سدهٔ بیستم
            </span>
          </div>

          <div
            className="flex items-center gap-gutter-sm overflow-x-auto pb-4"
            role="tablist"
            aria-label="ایستگاه‌های زمانی تاریخ هنر"
          >
            {TIMELINE_ERAS.map((era, i) => {
              const selected = i === eraIdx;
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setEraIdx(i)}
                  className={
                    selected
                      ? 'shrink-0 px-4 py-2.5 rounded border border-indian-red bg-indian-red text-zinc-white font-label text-label-lg transition-colors whitespace-nowrap'
                      : 'shrink-0 px-4 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:border-light-primary dark:hover:border-dark-primary transition-colors whitespace-nowrap'
                  }
                >
                  {era.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-6 sm:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
            <div className="md:col-span-8">
              <span className="font-label text-label-sm text-indian-red dark:text-dark-accent tabular-nums">
                {activeEra.date}
              </span>
              <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mt-1">
                {activeEra.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 text-pretty">
                {activeEra.desc}
              </p>
            </div>
            <div className="md:col-span-4 flex md:justify-end">
              <AppLink
                to={activeEra.route}
                className="inline-flex items-center gap-gutter-sm px-5 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <span>مطالعهٔ نمای کلی دوره</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* Artwork of the Day (اثر روز) */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 rounded-md overflow-hidden border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card">
            <ArtworkImage
                         src={STITCH_ASSETS?.heratMiniature?.url || ''}

                         alt={STITCH_ASSETS?.heratMiniature?.alt || 'مجلس بزم درباری در مکتب هرات'}

              fallbackTitle="مجلس بزم درباری در مکتب هرات"
              className="w-full h-[360px] sm:h-[420px] object-cover"
            />
          </div>
          <div className="lg:col-span-5 flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start font-label text-label-sm text-indian-red dark:text-dark-accent tabular-nums">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                auto_awesome
              </span>
              <span>اثر روز • ۱۴ آذر ۱۴۰۵</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              مجلس بزم درباری در مکتب هرات
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              منسوب به کارگاه کمال‌الدین بهزاد (
              <span className="font-latin text-latin-serif" dir="ltr">
                Kamal ud-Din Behzad
              </span>
              )؛ اوج تعادل میان معماری، طبیعت و رنگ‌های لاجوردی و زرین در کتاب‌آرایی تیموری.
            </p>
            <dl className="grid grid-cols-2 gap-gutter-md py-4 border-y border-light-outline dark:border-dark-outline font-body text-body-md">
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  دوره و تاریخ
                </dt>
                <dd className="text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  سدهٔ ۹ ه.ق (۱۴۸۵ م)
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  رسانه و ابعاد
                </dt>
                <dd className="text-light-on-surface dark:text-dark-on-surface">
                  آبرنگ، مرکب و ورق طلا روی کاغذ
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <AppLink
                to="/artworks/herat-royal-gathering"
                className="inline-flex items-center gap-gutter-sm px-6 py-3 rounded bg-indian-red text-zinc-white hover:bg-indian-red-dark transition-colors font-label text-label-lg whitespace-nowrap"
              >
                <span>تماشای تمام‌صفحه و تحلیل</span>
              </AppLink>
              <AppLink
                to="/articles/herat-school"
                className="inline-flex items-center gap-gutter-sm px-5 py-3 rounded border border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors font-label text-label-lg whitespace-nowrap"
              >
                <span>مقالهٔ مکتب هرات</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* Browse by Medium (گشت‌وگذار بر اساس رسانه) */}
      <section className="bg-light-surface-low dark:bg-dark-surface-low border-y border-light-outline dark:border-dark-outline py-section">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface mb-2">
            گشت‌وگذار بر اساس رسانه
          </h2>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mb-8">
            آثار هنری ایران و جهان را بر پایهٔ ماده، فن و رشتهٔ هنری دنبال کنید.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-gutter-md">
            {MEDIUM_CATEGORIES.map((med) => (
              <AppLink
                key={med.id}
                to={med.targetRoute}
                className="p-5 sm:p-gutter-lg rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:border-light-primary dark:hover:border-dark-primary transition-colors flex items-center gap-gutter-md"
              >
                <span
                  aria-hidden="true"
                  className={
                    med.accentIcon
                      ? 'material-symbols-outlined text-indian-red dark:text-dark-accent text-[24px] shrink-0'
                      : 'material-symbols-outlined text-light-primary dark:text-dark-primary text-[24px] shrink-0'
                  }
                >
                  {med.icon}
                </span>
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {med.label}
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles & Upcoming Events */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              تازه‌ترین مقالات پژوهشی
            </h2>
            <AppLink
              to="/articles"
              className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
            >
              مشاهدهٔ همه
            </AppLink>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
            {ARTICLES.filter((a) =>
              ['sasanian-silverware', 'haft-rang-isfahan'].includes(a.slug)
            ).map((article) => (
              <AppLink
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <ArtworkImage
                  src={article.figureImg}
                  alt={article.figureAlt}
                  fallbackTitle={article.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                    {article.periodLabel} • زمان مطالعه: {article.readTime}
                  </span>
                  <h3 className="font-body text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                    {article.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {article.subtitle}
                  </p>
                </div>
              </AppLink>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              رویدادهای پیش‌رو
            </h2>
            <AppLink
              to="/events"
              className="font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap"
            >
              تقویم کامل
            </AppLink>
          </div>
          <div className="flex flex-col gap-gutter-md">
            {EVENTS.slice(0, 3).map((ev) => (
              <AppLink
                key={ev.id}
                to="/events"
                className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-lg flex flex-col gap-gutter-xs hover:border-light-primary dark:hover:border-dark-primary transition-colors"
              >
                <span className="font-label text-label-sm text-indian-red dark:text-dark-accent tabular-nums">
                  {ev.dateLabel.split('(')[0].trim()} • {ev.city}
                </span>
                <h3 className="font-body text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {ev.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {ev.venue}
                </p>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-light-primary-container dark:bg-dark-primary-container border-t border-light-outline dark:border-dark-outline py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-primary-container dark:text-dark-on-primary-container">
              خبرنامهٔ هفتگی «تاریخ هنر مهشید»
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
              معرفی اثر روز، تازه‌ترین مقالات پژوهشی و رویدادهای نمایشگاهی با امکان لغو عضویت یک‌کلیکی.
            </p>
          </div>
          <div className="w-full md:w-auto">
            <form onSubmit={handleNewsletterSubmit} className="flex flex-wrap items-center gap-gutter-sm">
              <label htmlFor="nl-email" className="sr-only">
                نشانی ایمیل
              </label>
              <input
                id="nl-email"
                type="email"
                value={nlEmail}
                onChange={(e) => {
                  setNlEmail(e.target.value);
                  if (nlStatus !== 'idle') setNlStatus('idle');
                }}
                placeholder="نشانی ایمیل شما..."
                className="w-full sm:w-72 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card px-4 py-2.5 text-body-md text-light-on-surface dark:text-dark-on-surface"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded bg-indian-red text-zinc-white hover:bg-indian-red-dark font-label text-label-lg transition-colors whitespace-nowrap"
              >
                عضویت در خبرنامه
              </button>
            </form>
            {nlStatus === 'success' && (
              <p className="font-label text-label-sm text-light-primary dark:text-dark-primary mt-2">
                نشانی شما با موفقیت در خبرنامهٔ «تاریخ هنر مهشید» ثبت شد.
              </p>
            )}
            {nlStatus === 'error' && (
              <p className="font-label text-label-sm text-indian-red dark:text-dark-accent mt-2">
                لطفاً یک نشانی ایمیل معتبر وارد کنید.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
