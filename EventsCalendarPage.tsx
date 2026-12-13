import React, { useMemo, useState } from 'react';
import { EVENTS } from '../data/encyclopedia';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';
import { toPersianDigits } from '../utils/persian';

export function EventsCalendarPage() {
  const [viewMode, setViewMode] = useState<'list' | 'month'>('list');
  const [cityFilter, setCityFilter] = useState('همهٔ شهرها');
  const [selectedMonth, setSelectedMonth] = useState<'آذر ۱۴۰۵' | 'دی ۱۴۰۵'>('آذر ۱۴۰۵');

  const filteredEvents = useMemo(() => {
    if (cityFilter === 'همهٔ شهرها') return EVENTS;
    return EVENTS.filter((ev) => ev.city === cityFilter);
  }, [cityFilter]);

  const monthEvents = useMemo(
    () => filteredEvents.filter((ev) => ev.jalaliMonth === selectedMonth),
    [filteredEvents, selectedMonth]
  );

  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);
  const weekDays = ['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'];

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-page-margin py-10 sm:py-12 w-full">
      <div className="flex flex-wrap items-end justify-between gap-gutter-md mb-8 border-b border-light-outline dark:border-dark-outline pb-6">
        <div>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            تقویم رویدادهای هنری
          </h1>
          <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-1">
            نمایشگاه‌ها، همایش‌های پژوهشی، کارگاه‌های تخصصی و وبینارهای تاریخ هنر (گاه‌شماری خورشیدی با معادل میلادی).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div
            role="tablist"
            aria-label="نمای تقویم"
            className="inline-flex items-center gap-gutter-xs rounded bg-light-surface-low dark:bg-dark-surface-low p-1 border border-light-outline dark:border-dark-outline"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'list'}
              onClick={() => setViewMode('list')}
              className={
                viewMode === 'list'
                  ? 'inline-flex items-center gap-gutter-xs px-4 py-1.5 rounded bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap'
                  : 'inline-flex items-center gap-gutter-xs px-4 py-1.5 rounded text-light-on-surface-muted dark:text-dark-on-surface-muted font-label text-label-lg whitespace-nowrap'
              }
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                view_list
              </span>
              <span>نمای فهرستی</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'month'}
              onClick={() => setViewMode('month')}
              className={
                viewMode === 'month'
                  ? 'inline-flex items-center gap-gutter-xs px-4 py-1.5 rounded bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap'
                  : 'inline-flex items-center gap-gutter-xs px-4 py-1.5 rounded text-light-on-surface-muted dark:text-dark-on-surface-muted font-label text-label-lg whitespace-nowrap'
              }
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                calendar_month
              </span>
              <span>نمای ماهانه</span>
            </button>
          </div>

          <select
            aria-label="فیلتر شهر"
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
            className="rounded border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card text-label-lg px-3 py-2"
          >
            <option>همهٔ شهرها</option>
            <option>تهران</option>
            <option>اصفهان</option>
            <option>شیراز</option>
            <option>برخط (آنلاین)</option>
          </select>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {filteredEvents.map((ev) => (
            <article
              key={ev.id}
              className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-6 sm:p-gutter-xl flex flex-col justify-between gap-gutter-md"
            >
              <div>
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary block mb-2">
                  {ev.type} • {ev.city}
                </span>
                <h2 className="font-body text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                  {ev.title}
                </h2>
                <p className="font-label text-label-sm text-indian-red dark:text-dark-accent mt-2 tabular-nums">
                  {ev.dateLabel}
                </p>
                <p className="font-body text-body-md text-light-on-surface-muted dark:text-dark-on-surface-muted mt-3">
                  {ev.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-gutter-xs pt-4 border-t border-light-outline dark:border-dark-outline">
                <a
                  href={buildGoogleCalendarUrl(ev)}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-outline dark:border-dark-outline font-label text-label-sm hover:opacity-90 whitespace-nowrap"
                >
                  افزودن به تقویم گوگل
                </a>
                <button
                  type="button"
                  onClick={() => downloadIcsFile(ev)}
                  className="px-3.5 py-2 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm hover:bg-light-surface-low dark:hover:bg-dark-surface-low whitespace-nowrap"
                >
                  خروجی ICS
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-md border border-light-outline dark:border-dark-outline bg-light-surface-card dark:bg-dark-surface-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {selectedMonth}
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedMonth('آذر ۱۴۰۵')}
                className={
                  selectedMonth === 'آذر ۱۴۰۵'
                    ? 'px-4 py-1.5 rounded bg-indian-red text-zinc-white font-label text-label-sm'
                    : 'px-4 py-1.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm'
                }
              >
                آذر ۱۴۰۵
              </button>
              <button
                type="button"
                onClick={() => setSelectedMonth('دی ۱۴۰۵')}
                className={
                  selectedMonth === 'دی ۱۴۰۵'
                    ? 'px-4 py-1.5 rounded bg-indian-red text-zinc-white font-label text-label-sm'
                    : 'px-4 py-1.5 rounded border border-light-outline dark:border-dark-outline font-label text-label-sm'
                }
              >
                دی ۱۴۰۵
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center font-label text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted mb-2">
            {weekDays.map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
            {daysInMonth.map((day) => {
              const dayEvents = monthEvents.filter((ev) => ev.jalaliDay === day);
              return (
                <div
                  key={day}
                  className={
                    dayEvents.length > 0
                      ? 'min-h-24 rounded border border-indian-red dark:border-dark-accent bg-light-primary-container dark:bg-dark-primary-container p-2 flex flex-col justify-between'
                      : 'min-h-24 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface p-2 flex flex-col justify-between'
                  }
                >
                  <span className="font-label text-label-sm tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {toPersianDigits(day)}
                  </span>
                  {dayEvents.map((ev) => (
                    <div key={ev.id} className="mt-1">
                      <p className="font-label text-label-sm text-indian-red dark:text-dark-accent line-clamp-2">
                        {ev.title}
                      </p>
                      <button
                        type="button"
                        onClick={() => downloadIcsFile(ev)}
                        className="mt-1 text-[11px] font-label underline text-light-primary dark:text-dark-primary"
                      >
                        خروجی ICS
                      </button>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
