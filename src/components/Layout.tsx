import React, { useState } from 'react';
import { STITCH_ASSETS } from '../data/assets';
import { useApp } from '../context/AppContext';
import { toPersianDigits } from '../utils/persian';

interface NavLinkItem {
  label: string;
  route: string;
  matchPrefix?: string[];
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'خانه', route: '/', matchPrefix: ['/'] },
  { label: 'هنر ایران', route: '/iran-art/achaemenid', matchPrefix: ['/iran-art'] },
  { label: 'هنر جهان', route: '/world-art', matchPrefix: ['/world-art'] },
  { label: 'هنرمندان و آثار', route: '/artworks/apadana-staircase-relief', matchPrefix: ['/artworks'] },
  { label: 'مقالات', route: '/articles/herat-school', matchPrefix: ['/articles'] },
  { label: 'تقویم رویدادها', route: '/events', matchPrefix: ['/events'] },
  { label: 'درباره ما', route: '/about', matchPrefix: ['/about'] },
  { label: 'تماس با ما', route: '/contact', matchPrefix: ['/contact'] },
];

export function AppLink({
  to,
  children,
  className = '',
  ariaLabel,
  ariaCurrent,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  ariaCurrent?: 'page' | undefined;
  onClick?: () => void;
}) {
  const { navigate } = useApp();
  return (
    <a
      href={to}
      aria-label={ariaLabel}
      aria-current={ariaCurrent}
      onClick={(e) => {
        e.preventDefault();
        navigate(to);
        if (onClick) onClick();
      }}
      className={className}
    >
      {children}
    </a>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const {
    route,
    navigate,
    isDark,
    toggleTheme,
    favorites,
    user,
    logout,
    authModalOpen,
    setAuthModalOpen,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cookieAccepted, setCookieAccepted] = useState<boolean>(() => {
    try {
      return localStorage.getItem('mahshid-cookie-consent') === 'accepted';
    } catch {
      return false;
    }
  });

  const cleanPath = route.split('?')[0];

  const isNavActive = (item: NavLinkItem) => {
    if (item.route === '/') return cleanPath === '/';
    return (item.matchPrefix || [item.route]).some((prefix) => cleanPath.startsWith(prefix));
  };

  const acceptCookies = () => {
    setCookieAccepted(true);
    try {
      localStorage.setItem('mahshid-cookie-consent', 'accepted');
    } catch {}
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body">
      {/* Shared Header */}
      <header className="sticky top-0 z-40 border-b border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-3 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="گشودن منوی اصلی"
              className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                menu
              </span>
            </button>
            <AppLink
              to="/"
              className="flex items-center gap-gutter-md shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <img
                src={STITCH_ASSETS?.logo?.url || ''}
                alt={STITCH_ASSETS?.logo?.alt || 'تاریخ هنر مهشید'}
                referrerPolicy="no-referrer"
                className="h-11 sm:h-12 w-auto object-contain rounded-sm"
              />
            </AppLink>
          </div>

          <nav aria-label="منوی اصلی" className="hidden xl:flex items-center gap-gutter-lg">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item);
              return (
                <AppLink
                  key={item.route}
                  to={item.route}
                  ariaCurrent={active ? 'page' : undefined}
                  className={
                    active
                      ? 'font-label text-label-lg text-indian-red dark:text-dark-accent border-b-2 border-indian-red dark:border-dark-accent pb-1 whitespace-nowrap shrink-0'
                      : 'font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors whitespace-nowrap shrink-0'
                  }
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <AppLink
              to="/search"
              ariaLabel="جستجوی پیشرفته"
              className={
                cleanPath === '/search'
                  ? 'inline-flex items-center justify-center w-10 h-10 rounded-full border border-indian-red bg-indian-red text-zinc-white transition-colors'
                  : 'inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors'
              }
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                search
              </span>
            </AppLink>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="تغییر حالت روشن و تاریک"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            <AppLink
              to="/favorites"
              ariaLabel="علاقه‌مندی‌ها"
              className={
                cleanPath === '/favorites'
                  ? 'inline-flex items-center justify-center w-10 h-10 rounded-full border border-indian-red bg-indian-red text-zinc-white transition-colors relative'
                  : 'inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors relative'
              }
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                bookmark
              </span>
              <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-indian-red text-zinc-white text-label-sm font-label flex items-center justify-center tabular-nums">
                {toPersianDigits(favorites.length)}
              </span>
            </AppLink>

            {user ? (
              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={() => navigate('/favorites')}
                  className="hidden sm:inline-flex items-center gap-gutter-xs px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg font-label hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    person
                  </span>
                  <span>{user.name}</span>
                </button>
                <button
                  type="button"
                  onClick={logout}
                  aria-label="خروج از حساب"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card hover:bg-light-primary-container text-light-on-surface dark:text-dark-on-surface"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    logout
                  </span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="inline-flex items-center gap-gutter-xs px-3 sm:px-4 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-label-lg font-label hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  person
                </span>
                <span className="hidden sm:inline">ورود / عضویت</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile RTL Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden flex" role="dialog" aria-modal="true" aria-label="منوی موبایل">
          <div
            className="fixed inset-0 bg-ivory-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-80 max-w-[85vw] bg-light-surface dark:bg-dark-surface border-l border-light-outline dark:border-dark-outline h-full flex flex-col p-6 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-light-outline dark:border-dark-outline">
              <img
                src={STITCH_ASSETS?.logo?.url || ''}
                alt={STITCH_ASSETS?.logo?.alt || 'تاریخ هنر مهشید'}
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain rounded-sm"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="بستن منو"
                className="w-10 h-10 rounded-full border border-light-outline dark:border-dark-outline flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <nav className="flex flex-col gap-1 py-4">
              {NAV_LINKS.map((item) => {
                const active = isNavActive(item);
                return (
                  <AppLink
                    key={item.route}
                    to={item.route}
                    onClick={() => setMobileMenuOpen(false)}
                    className={
                      active
                        ? 'px-3 py-3 rounded font-label text-label-lg bg-light-primary-container dark:bg-dark-primary-container text-indian-red dark:text-dark-accent'
                        : 'px-3 py-3 rounded font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-low dark:hover:bg-dark-surface-low'
                    }
                  >
                    {item.label}
                  </AppLink>
                );
              })}
              <div className="my-3 border-t border-light-outline dark:border-dark-outline" />
              <AppLink
                to="/glossary"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-primary"
              >
                واژه‌نامهٔ استاندارد تاریخ هنر
              </AppLink>
              <AppLink
                to="/sources"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-primary"
              >
                منابع و مآخذ مرکزی
              </AppLink>
              <AppLink
                to="/sitemap"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-primary"
              >
                نقشهٔ کامل سایت
              </AppLink>
              <AppLink
                to="/legal"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-primary"
              >
                قوانین و شفافیت
              </AppLink>
            </nav>

            <div className="mt-auto pt-4 border-t border-light-outline dark:border-dark-outline">
              {!user && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="w-full py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
                >
                  ورود / عضویت
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Page Body */}
      <main className="flex-1">{children}</main>

      {/* Shared Footer (Preserving Stitch 3-column layout) */}
      <footer className="border-t border-light-outline dark:border-dark-outline bg-light-surface-low dark:bg-dark-surface-low py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <AppLink to="/" className="self-start">
              <img
                src={STITCH_ASSETS?.logo?.url || ''}
                alt="تاریخ هنر مهشید"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain rounded-sm"
              />
            </AppLink>
            <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted text-pretty">
              پایگاه آموزشی و پژوهشی تاریخ هنر ایران و جهان، زیر نظر کارشناس ارشد نقاشی؛ برای دانشجویان، پژوهشگران و دوستداران هنر.
            </p>
          </div>
          <div className="md:col-span-4">
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-3">
              بخش‌های دانشنامه
            </h3>
            <ul className="grid grid-cols-2 gap-gutter-sm font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <li>
                <AppLink to="/iran-art/achaemenid" className="hover:text-light-primary dark:hover:text-dark-primary">
                  هنر ایران
                </AppLink>
              </li>
              <li>
                <AppLink to="/world-art" className="hover:text-light-primary dark:hover:text-dark-primary">
                  هنر جهان
                </AppLink>
              </li>
              <li>
                <AppLink to="/artworks" className="hover:text-light-primary dark:hover:text-dark-primary">
                  آثار شاخص
                </AppLink>
              </li>
              <li>
                <AppLink to="/events" className="hover:text-light-primary dark:hover:text-dark-primary">
                  تقویم رویدادها
                </AppLink>
              </li>
              <li>
                <AppLink to="/search" className="hover:text-light-primary dark:hover:text-dark-primary">
                  جستجوی پیشرفته
                </AppLink>
              </li>
              <li>
                <AppLink to="/glossary" className="hover:text-light-primary dark:hover:text-dark-primary">
                  واژه‌نامه
                </AppLink>
              </li>
              <li>
                <AppLink to="/sources" className="hover:text-light-primary dark:hover:text-dark-primary">
                  منابع و مآخذ
                </AppLink>
              </li>
              <li>
                <AppLink to="/sitemap" className="hover:text-light-primary dark:hover:text-dark-primary">
                  نقشهٔ سایت
                </AppLink>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface mb-3">
              قوانین و شفافیت
            </h3>
            <ul className="grid grid-cols-2 gap-gutter-sm font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <li>
                <AppLink to="/legal#terms" className="hover:text-light-primary dark:hover:text-dark-primary">
                  شرایط استفاده
                </AppLink>
              </li>
              <li>
                <AppLink to="/legal#privacy" className="hover:text-light-primary dark:hover:text-dark-primary">
                  حریم خصوصی و کوکی‌ها
                </AppLink>
              </li>
              <li>
                <AppLink to="/legal#images-license" className="hover:text-light-primary dark:hover:text-dark-primary">
                  قوانین استفاده از تصاویر
                </AppLink>
              </li>
              <li>
                <AppLink to="/legal#copyright" className="hover:text-light-primary dark:hover:text-dark-primary">
                  گزارش نقض حق مؤلف
                </AppLink>
              </li>
              <li>
                <AppLink to="/legal#accessibility" className="hover:text-light-primary dark:hover:text-dark-primary">
                  بیانیهٔ دسترس‌پذیری
                </AppLink>
              </li>
              <li>
                <AppLink to="/faq" className="hover:text-light-primary dark:hover:text-dark-primary">
                  پرسش‌های متداول
                </AppLink>
              </li>
              <li>
                <AppLink to="/editorial-guide" className="hover:text-light-primary dark:hover:text-dark-primary">
                  راهنمای تحریریه
                </AppLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin mt-8 pt-6 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-gutter-md font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
          <span>© ۱۴۰۵ تاریخ هنر مهشید — تمامی حقوق محفوظ است.</span>
          <span>بازبینی حقوقی پیش از انتشار عمومی توصیه می‌شود.</span>
        </div>
      </footer>

      {/* Cookie Consent Banner (from 10_5fa96c81.md) */}
      {!cookieAccepted && (
        <div
          role="region"
          aria-label="اطلاعیه کوکی‌ها"
          className="fixed bottom-4 left-4 right-4 z-40 max-w-[1256px] mx-auto rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 no-print"
        >
          <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
            «تاریخ هنر مهشید» برای بهبود تجربهٔ مطالعه، نگهداری تنظیمات حالت روشن/تاریک و فهرست علاقه‌مندی‌های شما از کوکی‌های ضروری و حافظهٔ مرورگر استفاده می‌کند. با ادامهٔ استفاده از سایت، شرایط حریم خصوصی را می‌پذیرید.
          </p>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <AppLink
              to="/legal#privacy"
              className="px-4 py-2 rounded border border-light-outline dark:border-dark-outline font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary-container dark:hover:bg-dark-primary-container whitespace-nowrap"
            >
              تنظیمات کوکی‌ها
            </AppLink>
            <button
              type="button"
              onClick={acceptCookies}
              className="px-5 py-2 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 whitespace-nowrap"
            >
              می‌پذیرم
            </button>
          </div>
        </div>
      )}

      {/* Auth Modal (ورود / عضویت) */}
      {authModalOpen && <AuthModal />}
    </div>
  );
}

function AuthModal() {
  const { login, setAuthModalOpen } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('لطفاً نشانی ایمیل معتبر و گذرواژهٔ حداقل چهار نویسه‌ای وارد کنید.');
      return;
    }
    const displayName = mode === 'register' && name.trim() ? name.trim() : email.split('@')[0];
    login({
      name: displayName,
      email: email.trim(),
      role: 'پژوهشگر مهمان',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="ورود یا عضویت">
      <div className="fixed inset-0 bg-ivory-black/60" onClick={() => setAuthModalOpen(false)} />
      <div className="relative z-10 w-full max-w-md rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-6 sm:p-8">
        <div className="flex items-center justify-between pb-4 border-b border-light-outline dark:border-dark-outline">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {mode === 'login' ? 'ورود به حساب پژوهشی' : 'عضویت در تاریخ هنر مهشید'}
          </h2>
          <button
            type="button"
            onClick={() => setAuthModalOpen(false)}
            aria-label="بستن پنجره"
            className="w-9 h-9 rounded-full border border-light-outline dark:border-dark-outline flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <div className="flex gap-2 mt-4 p-1 rounded bg-light-surface-low dark:bg-dark-surface-low border border-light-outline dark:border-dark-outline">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 py-1.5 rounded font-label text-label-lg ${mode === 'login' ? 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface' : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'}`}
          >
            ورود
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 py-1.5 rounded font-label text-label-lg ${mode === 'register' ? 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface' : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'}`}
          >
            ثبت‌نام
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          {mode === 'register' && (
            <div>
              <label htmlFor="auth-name" className="font-label text-label-lg block mb-1.5">
                نام و نام خانوادگی
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="برای نمونه: سارا رضایی"
                className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface px-3.5 py-2.5 text-body-md"
              />
            </div>
          )}
          <div>
            <label htmlFor="auth-email" className="font-label text-label-lg block mb-1.5">
              نشانی ایمیل
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              dir="ltr"
              className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface px-3.5 py-2.5 text-body-md text-left"
            />
          </div>
          <div>
            <label htmlFor="auth-password" className="font-label text-label-lg block mb-1.5">
              گذرواژه
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••"
              dir="ltr"
              className="w-full rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface px-3.5 py-2.5 text-body-md text-left"
            />
          </div>
          {error && (
            <p className="font-label text-label-sm text-indian-red dark:text-dark-accent">{error}</p>
          )}
          <button
            type="submit"
            className="w-full py-2.5 rounded bg-indian-red text-zinc-white hover:bg-indian-red-dark font-label text-label-lg transition-colors"
          >
            {mode === 'login' ? 'ورود به حساب' : 'ساخت حساب کاربری'}
          </button>
        </form>
      </div>
    </div>
  );
}
