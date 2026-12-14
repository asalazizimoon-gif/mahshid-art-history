import React, { useState } from 'react';
import {
  EDITORIAL_GUIDE_STEPS,
  FAQ_ITEMS,
  SITEMAP_SECTIONS,
} from '../data/legalAndInfo';
import { STITCH_ASSETS } from '../data/assets';
import { AppLink } from '../components/Layout';
import { ArtworkImage } from '../components/ArtworkImage';
import { toPersianDigits } from '../utils/persian';

export function AboutPage() {
  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-12">
      <header className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center border-b border-light-outline dark:border-dark-outline pb-10 mb-10">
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
            <span className="text-light-on-surface dark:text-dark-on-surface">درباره ما</span>
          </nav>
          <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            دربارهٔ دانشنامهٔ «تاریخ هنر مهشید»
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
            پایگاه پژوهشی و آموزشی «تاریخ هنر مهشید» با رویکردی موزه‌ای، دوزبانه و استنادمحور، تاریخ هنر ایران را در گفت‌وگوی زنده با تمدن‌های جهان روایت می‌کند. این مجموعه با مدیریت علمی مهشید، کارشناس ارشد نقاشی، برای دانشجویان، پژوهشگران و دوستداران میراث فرهنگی تدوین شده است.
          </p>
          <div className="flex flex-wrap gap-gutter-sm mt-2">
            <AppLink
              to="/sources"
              className="px-5 py-2.5 rounded bg-indian-red hover:bg-indian-red-hover text-zinc-white font-label text-label-lg"
            >
              منابع و مآخذ علمی
            </AppLink>
            <AppLink
              to="/editorial-guide"
              className="px-5 py-2.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:border-light-primary font-label text-label-lg"
            >
              راهنمای تحریریه و انتشار
            </AppLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure className="rounded-md overflow-hidden border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card">
            <ArtworkImage
              src={STITCH_ASSETS.sheikhLotfollah.url}
              alt={STITCH_ASSETS.sheikhLotfollah.alt}
              fallbackTitle="مسجد شیخ لطف‌الله اصفهان"
              className="w-full aspect-[4/3] object-cover"
            />
            <figcaption className="p-3 font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
              الهام‌بخش هویت بصری مهشید: هندسهٔ نور و فیروزه در معماری ایران
            </figcaption>
          </figure>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg mb-12">
        {[
          {
            icon: 'history_edu',
            title: 'نگاه تطبیقی ایران و جهان',
            body: 'خوانش دوره‌های هنری ایران—از شوش و تخت‌جمشید تا هرات و اصفهان—در کنار تحولات هم‌زمان میان‌رودان، مدیترانه، رنسانس و هنر مدرن.',
          },
          {
            icon: 'verified',
            title: 'شفافیت موزه‌ای و مجوز تصاویر',
            body: 'تمامی آثار با شناسنامهٔ کامل موزه‌ای، موزهٔ نگهدارنده، پیوند منبع معتبر و وضعیت دقیق مجوز (Public Domain یا CC BY-SA) منتشر می‌شوند.',
          },
          {
            icon: 'menu_book',
            title: 'واژه‌نامه و آموزش پویا',
            body: 'هر مقاله با فهرست مطالب چسبنده، دسترسی فوری به واژه‌نامهٔ استاندارد فارسی-لاتین و آزمونک خودارزیابی همراه است.',
          },
        ].map((card) => (
          <article
            key={card.title}
            className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl flex flex-col gap-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-[28px] text-indian-red dark:text-dark-accent"
              aria-hidden="true"
            >
              {card.icon}
            </span>
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {card.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
              {card.body}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('پیشنهاد مقاله یا موضوع جدید');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-page-margin py-12">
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
          <span className="text-light-on-surface dark:text-dark-on-surface">تماس با ما</span>
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          تماس با تحریریهٔ «تاریخ هنر مهشید»
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          برای ارسال پیشنهاد پژوهشی، گزارش خطای تاریخی در مقالات، پرسش دربارهٔ مجوز تصاویر یا درخواست حذف محتوای دارای حق مؤلف از این فرم استفاده کنید.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-7 rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl">
          {submitted ? (
            <div className="flex flex-col gap-gutter-sm py-4">
              <span className="material-symbols-outlined text-[36px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                mark_email_read
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                پیام شما دریافت شد
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted">
                سپاسگزاریم، {name}. پیام شما با موضوع «{topic}» برای بررسی علمی تحریریه ثبت شد و در کوتاه‌ترین زمان به نشانی {email} پاسخ داده خواهد شد.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="self-start mt-2 px-4 py-2 rounded bg-indian-red text-zinc-white font-label text-label-sm"
              >
                ارسال پیام جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div>
                <label htmlFor="contact-name" className="block font-label text-label-sm mb-1.5">
                  نام و نام خانوادگی
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low px-3.5 py-2.5 font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block font-label text-label-sm mb-1.5">
                  نشانی ایمیل
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low px-3.5 py-2.5 font-body text-body-md text-left focus:outline-none focus:border-light-primary"
                />
              </div>
              <div>
                <label htmlFor="contact-topic" className="block font-label text-label-sm mb-1.5">
                  موضوع پیام
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low px-3.5 py-2.5 font-body text-body-md"
                >
                  <option>پیشنهاد مقاله یا موضوع جدید</option>
                  <option>گزارش خطای تاریخی یا نگارشی در متن</option>
                  <option>گزارش نقض حق مؤلف یا درخواست حذف تصویر (DMCA)</option>
                  <option>اطلاع‌رسانی رویداد یا نمایشگاه هنری</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block font-label text-label-sm mb-1.5">
                  متن پیام
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low px-3.5 py-2.5 font-body text-body-md focus:outline-none focus:border-light-primary"
                />
              </div>
              <button
                type="submit"
                className="py-2.5 px-6 rounded bg-indian-red hover:bg-indian-red-hover text-zinc-white font-label text-label-lg self-start transition-colors"
              >
                ارسال پیام
              </button>
            </form>
          )}
        </div>

        <aside className="md:col-span-5 flex flex-col gap-gutter-md">
          <div className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low p-gutter-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              رویهٔ ۴۸ ساعتهٔ حقوق مؤلف
            </h2>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
              درخواست‌های مرتبط با مالکیت معنوی تصاویر و متون ظرف ۴۸ ساعت کاری بررسی و در صورت احراز، بلافاصله اصلاح یا حذف می‌شوند.
            </p>
            <AppLink
              to="/legal#copyright"
              className="font-label text-label-sm text-indian-red dark:text-dark-accent hover:underline"
            >
              مطالعهٔ رویهٔ کامل حق مؤلف ←
            </AppLink>
          </div>

          <div className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              نشانی‌های سریع
            </h2>
            <p dir="ltr" className="font-latin-serif text-sm text-right text-light-primary dark:text-dark-primary">
              editorial@mahshidart.ir
            </p>
            <AppLink to="/faq" className="font-label text-label-sm hover:underline">
              پرسش‌های متداول دانشجویان و پژوهشگران ←
            </AppLink>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-page-margin py-12">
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
          <span className="text-light-on-surface dark:text-dark-on-surface">پرسش‌های متداول</span>
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          پرسش‌های متداول
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          پاسخ به پرسش‌های رایج دربارهٔ دسترسی آزاد، مجوز استفاده از تصاویر موزه‌ای و شیوهٔ استناد به مقالات.
        </p>
      </header>

      <div className="flex flex-col gap-gutter-sm">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full p-gutter-lg text-right flex items-center justify-between gap-4 hover:bg-light-surface-low dark:hover:bg-dark-surface-low transition-colors"
              >
                <span className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {toPersianDigits(idx + 1)}. {item.q}
                </span>
                <span className="material-symbols-outlined text-[22px] shrink-0" aria-hidden="true">
                  {isOpen ? 'expand_less' : 'expand_more'}
                </span>
              </button>
              {isOpen && (
                <div className="px-gutter-lg pb-gutter-lg pt-2 border-t border-light-outline dark:border-dark-outline font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-gutter-xl rounded-md bg-light-primary-container dark:bg-dark-primary-container border border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface">
          پاسخ پرسش خود را نیافتید؟ با تحریریه تماس بگیرید.
        </p>
        <AppLink
          to="/contact"
          className="px-5 py-2.5 rounded bg-indian-red text-zinc-white font-label text-label-lg whitespace-nowrap"
        >
          تماس با ما
        </AppLink>
      </div>
    </div>
  );
}

export function SitemapPage() {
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
          <span className="text-light-on-surface dark:text-dark-on-surface">نقشهٔ سایت</span>
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          نقشهٔ درختی و ساختار دانشنامهٔ «تاریخ هنر مهشید»
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          دسترسی مستقیم به تمامی بخش‌ها، دوره‌های ایران و جهان، صفحات آثار، واژه‌نامه و بخش‌های شفافیت حقوقی.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
        {SITEMAP_SECTIONS.map((sec) => (
          <section
            key={sec.title}
            className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl flex flex-col gap-gutter-sm"
          >
            <h2 className="font-headline text-headline-sm text-indian-red dark:text-dark-accent pb-2 border-b border-light-outline dark:border-dark-outline">
              {sec.title}
            </h2>
            <ul className="flex flex-col gap-2.5 mt-1">
              {sec.links.map((lnk) => (
                <li key={lnk.route + lnk.label}>
                  <AppLink
                    to={lnk.route}
                    className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary hover:underline flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      arrow_back
                    </span>
                    {lnk.label}
                  </AppLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export function EditorialGuidePage() {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-page-margin py-12">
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
            راهنمای تحریریه و مدیریت محتوا
          </span>
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          شیوه‌نامهٔ تحریریه و استاندارد ثبت آثار در «تاریخ هنر مهشید»
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted mt-2">
          چارچوب تدوین مقالات پژوهشی، ثبت شناسنامهٔ موزه‌ای آثار، رعایت مجوزهای قانونی تصاویر و مدیریت رویدادهای خورشیدی و میلادی.
        </p>
      </header>

      <div className="flex flex-col gap-gutter-lg">
        {EDITORIAL_GUIDE_STEPS.map((step) => (
          <section
            key={step.title}
            className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-gutter-xl"
          >
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface mb-4">
              {step.title}
            </h2>
            <ul className="flex flex-col gap-2.5 list-disc pr-5">
              {step.points.map((pt) => (
                <li
                  key={pt}
                  className="font-body text-body-lg text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed"
                >
                  {pt}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
