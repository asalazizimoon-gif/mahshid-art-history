import React, { useEffect, useState } from 'react';
import { ARTWORKS } from '../data/encyclopedia';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';
import { ArtworkJsonLd } from '../components/StructuredData';
import { useApp } from '../context/AppContext';

export function ArtworkDetailPage({ artworkSlug }: { artworkSlug?: string }) {
  const { isFavorite, toggleFavorite } = useApp();
  const [mediumFilter, setMediumFilter] = useState('همه');

  // If /artworks without slug, show full Artists & Artworks Catalogue
  if (!artworkSlug) {
    const mediums = ['همه', ...Array.from(new Set(ARTWORKS.map((a) => a.medium)))];
    const items =
      mediumFilter === 'همه'
        ? ARTWORKS
        : ARTWORKS.filter((a) => a.medium === mediumFilter);

    return (
      <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12">
        <header className="mb-8 border-b border-light-outline dark:border-dark-outline pb-6">
          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            هنرمندان و آثار شاخص
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2 max-w-3xl">
            گزیده‌ای از شاهکارهای معماری، نقش‌برجسته، نگارگری، فلزکاری و نقاشی ایران و جهان همراه با شناسنامهٔ موزه‌ای، بزرگ‌نمایی و مقایسهٔ دو اثر.
          </p>
          <div className="flex flex-wrap gap-gutter-xs mt-5">
            {mediums.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMediumFilter(m)}
                className={
                  mediumFilter === m
                    ? 'px-4 py-1.5 rounded bg-indian-red text-zinc-white font-label text-label-lg whitespace-nowrap'
                    : 'px-4 py-1.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card font-label text-label-lg hover:border-light-primary whitespace-nowrap'
                }
              >
                {m}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {items.map((art) => (
            <AppLink
              key={art.slug}
              to={`/artworks/${art.slug}`}
              className="group rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden flex flex-col hover:border-light-primary dark:hover:border-dark-primary transition-colors"
            >
              <div className="overflow-hidden">
                <ArtworkImage
                  src={art.img}
                  alt={art.alt}
                  fallbackTitle={art.title}
                  className="w-full h-56 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-xs flex-1">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  {art.periodLabel}
                </span>
                <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {art.title}
                </h2>
                <p className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {art.dateCreated} • {art.museum}
                </p>
              </div>
            </AppLink>
          ))}
        </div>
      </div>
    );
  }

  const artwork = ARTWORKS.find((a) => a.slug === artworkSlug) || ARTWORKS[0];
  return (
    <ArtworkViewer
      artwork={artwork}
      saved={isFavorite(artwork.slug)}
      onToggleSave={() => toggleFavorite(artwork.slug)}
    />
  );
}

function ArtworkViewer({
  artwork,
  saved,
  onToggleSave,
}: {
  artwork: (typeof ARTWORKS)[number];
  saved: boolean;
  onToggleSave: () => void;
}) {
  const [zoomLevel, setZoomLevel] = useState<1 | 1.35 | 1.75>(1);
  const [comparing, setComparing] = useState(false);
  const [compareSlug, setCompareSlug] = useState(
    artwork.compareSlug || ARTWORKS.find((a) => a.slug !== artwork.slug)?.slug || ARTWORKS[0].slug
  );
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    setZoomLevel(1);
    setComparing(false);
    setCompareSlug(
      artwork.compareSlug || ARTWORKS.find((a) => a.slug !== artwork.slug)?.slug || ARTWORKS[0].slug
    );
  }, [artwork.slug, artwork.compareSlug]);

  const compareArtwork = ARTWORKS.find((a) => a.slug === compareSlug) || ARTWORKS[1] || ARTWORKS[0];

  const cycleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.35 : prev === 1.35 ? 1.75 : 1));
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {}
    setCopiedMsg(true);
    window.setTimeout(() => setCopiedMsg(false), 2500);
  };

  const shareUrl = encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '');
  const shareTitle = encodeURIComponent(`${artwork.title} — تاریخ هنر مهشید`);

  return (
    <div>
      <ArtworkJsonLd
        title={artwork.title}
        period={artwork.periodLabel}
        dateCreated={artwork.dateCreated}
        medium={artwork.mediumAndDimensions}
        museum={artwork.museum}
        imageUrl={artwork.img}
        licenseUrl={artwork.sourceUrl}
      />

      {/* Artwork Viewer Stage */}
      <section className="bg-ivory-black text-zinc-white py-8 sm:py-10 border-b border-dark-outline">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-6">
            <div className="flex flex-wrap items-center gap-gutter-sm font-label text-label-sm text-pale-sage">
              <AppLink
                to={artwork.periodSlug === 'renaissance' ? '/world-art/renaissance' : `/iran-art/${artwork.periodSlug}`}
                className="hover:underline"
              >
                {artwork.periodLabel}
              </AppLink>
              <span>/</span>
              <span>{artwork.categoryLabel}</span>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => setComparing((prev) => !prev)}
                className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded border border-zinc-white/40 hover:bg-zinc-white/10 font-label text-label-lg whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  compare
                </span>
                <span>{comparing ? 'بستن مقایسه' : 'مقایسهٔ دو اثر'}</span>
              </button>
              <button
                type="button"
                onClick={cycleZoom}
                className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded border border-zinc-white/40 hover:bg-zinc-white/10 font-label text-label-lg whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {zoomLevel > 1 ? 'zoom_out' : 'zoom_in'}
                </span>
                <span>
                  {zoomLevel === 1 ? 'بزرگ‌نمایی' : zoomLevel === 1.35 ? 'بزرگ‌نمایی بیشتر' : 'بازنشانی نما'}
                </span>
              </button>
              <button
                type="button"
                onClick={onToggleSave}
                className={
                  saved
                    ? 'inline-flex items-center gap-gutter-xs px-4 py-2 rounded bg-light-primary text-zinc-white hover:opacity-90 font-label text-label-lg whitespace-nowrap'
                    : 'inline-flex items-center gap-gutter-xs px-4 py-2 rounded bg-indian-red text-zinc-white hover:bg-indian-red-dark font-label text-label-lg whitespace-nowrap'
                }
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {saved ? 'bookmark_added' : 'bookmark_add'}
                </span>
                <span>{saved ? 'ذخیره‌شده در مجموعه' : 'ذخیره در مجموعه'}</span>
              </button>
            </div>
          </div>

          {comparing && (
            <div className="mb-4 flex flex-wrap items-center gap-3 text-label-sm">
              <label htmlFor="compare-select" className="font-label text-pale-sage">
                انتخاب اثر دوم برای مقایسه:
              </label>
              <select
                id="compare-select"
                value={compareSlug}
                onChange={(e) => setCompareSlug(e.target.value)}
                className="rounded border border-dark-outline bg-dark-surface-low text-zinc-white px-3 py-1.5 font-body text-body-md"
              >
                {ARTWORKS.filter((a) => a.slug !== artwork.slug).map((a) => (
                  <option key={a.slug} value={a.slug}>
                    {a.title} ({a.dateCreated})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div
            className={
              comparing
                ? 'grid grid-cols-1 md:grid-cols-2 gap-gutter-lg'
                : 'grid grid-cols-1 gap-gutter-lg'
            }
          >
            <div className="rounded-md overflow-hidden border border-dark-outline bg-dark-surface-low flex items-center justify-center max-h-[520px]">
              <ArtworkImage
                src={artwork.img}
                alt={artwork.alt}
                fallbackTitle={artwork.title}
                style={{ transform: `scale(${zoomLevel})` }}
                className="w-full h-[360px] sm:h-[480px] object-cover transition-transform duration-300"
              />
            </div>

            {comparing && (
              <div className="rounded-md overflow-hidden border border-dark-outline bg-dark-surface-low flex flex-col">
                <ArtworkImage
                  src={compareArtwork.img}
                  alt={compareArtwork.alt}
                  fallbackTitle={compareArtwork.title}
                  className="w-full h-[340px] sm:h-[430px] object-cover"
                />
                <div className="p-3 font-label text-label-sm text-pale-sage text-center">
                  اثر مقایسه‌ای: {compareArtwork.title} ({compareArtwork.dateCreated})
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full Museum Metadata & Analysis */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-7 flex flex-col gap-gutter-md">
          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {artwork.title}
          </h1>
          <p className="font-latin text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted" dir="ltr">
            {artwork.latinTitle}
          </p>
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
            {artwork.description}
          </p>

          <div className="flex flex-wrap gap-gutter-sm pt-2">
            <span className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted self-center">
              اشتراک‌گذاری:
            </span>
            <a
              href={`https://t.me/share/url?url=${shareUrl}&text=${shareTitle}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm hover:bg-light-primary-container dark:hover:bg-dark-primary-container"
            >
              تلگرام
            </a>
            <a
              href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm hover:bg-light-primary-container dark:hover:bg-dark-primary-container"
            >
              واتساپ
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm hover:bg-light-primary-container dark:hover:bg-dark-primary-container"
            >
              لینکدین
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm hover:bg-light-primary-container dark:hover:bg-dark-primary-container"
            >
              {copiedMsg ? 'رونوشت شد' : 'رونوشت پیوند'}
            </button>
          </div>
        </div>

        <aside className="lg:col-span-5 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-6 sm:p-gutter-xl h-fit">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface mb-4 pb-3 border-b border-light-outline dark:border-dark-outline">
            شناسنامهٔ موزه‌ای اثر
          </h2>
          <dl className="flex flex-col gap-gutter-sm font-body text-body-md">
            <div className="flex justify-between gap-gutter-md py-1.5 border-b border-light-outline dark:border-dark-outline">
              <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                دوره / هنرمند
              </dt>
              <dd className="text-left">{artwork.artistOrPeriod}</dd>
            </div>
            <div className="flex justify-between gap-gutter-md py-1.5 border-b border-light-outline dark:border-dark-outline">
              <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                تاریخ آفرینش
              </dt>
              <dd className="text-left tabular-nums">{artwork.dateCreated}</dd>
            </div>
            <div className="flex justify-between gap-gutter-md py-1.5 border-b border-light-outline dark:border-dark-outline">
              <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                رسانه و ابعاد
              </dt>
              <dd className="text-left">{artwork.mediumAndDimensions}</dd>
            </div>
            <div className="flex justify-between gap-gutter-md py-1.5 border-b border-light-outline dark:border-dark-outline">
              <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                مکان نگهداری
              </dt>
              <dd className="text-left">{artwork.museum}</dd>
            </div>
            <div className="flex justify-between gap-gutter-md py-1.5 border-b border-light-outline dark:border-dark-outline">
              <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                منبع تصویر
              </dt>
              <dd className="text-left font-latin text-label-sm" dir="ltr">
                {artwork.sourceLabel}
              </dd>
            </div>
            <div className="flex justify-between gap-gutter-md py-1.5">
              <dt className="font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0">
                نوع مجوز
              </dt>
              <dd className="text-left text-light-primary dark:text-dark-primary font-label text-label-sm">
                {artwork.license}
              </dd>
            </div>
          </dl>
        </aside>
      </section>
    </div>
  );
}
