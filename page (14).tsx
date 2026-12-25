'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Card, { CardBody } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Loading';
import { RASHI_LIST } from '@/components/home/DailyRashifal';
import { getDailyRashifal } from '@/lib/astro/rashifal';
import { Rashi } from '@/types/astro';
import { APP_CONFIG } from '@/lib/config';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function RashifalPage() {
  const { language, t } = useLanguage();
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    queueMicrotask(() => setToday(new Date()));
  }, []);

  const dailyReadings = useMemo(() => {
    if (!today) return null;
    return RASHI_LIST.map((rashi, idx) => ({
      ...rashi,
      localizedName: APP_CONFIG.rashiNames[language]?.[idx] ?? rashi.sanskrit,
      reading: getDailyRashifal(idx as Rashi, today, language),
    }));
  }, [today, language]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-2">
          {t.rashifalPage.eyebrow}
          {dailyReadings ? ` · ${dailyReadings[0]?.reading.date}` : ''}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gradient-gold">
          {t.rashifalPage.title}
        </h1>
        <p className="mt-3 text-text-secondary">{t.rashifalPage.subtitle}</p>
      </div>

      {!dailyReadings ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {RASHI_LIST.map((item) => (
            <Skeleton key={item.slug} className="h-52 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {dailyReadings.map((item) => (
            <Link key={item.slug} href={`/rashifal/${item.slug}`} className="group block">
              <Card className="h-full">
                <CardBody className="p-6 flex flex-col justify-between gap-4 h-full">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-gold group-hover:text-gold-bright transition-colors">
                        {item.localizedName}
                      </h2>
                      <p className="text-xs uppercase tracking-wider text-text-muted">
                        {item.english} · {'★'.repeat(item.reading.rating)}
                        {'☆'.repeat(5 - item.reading.rating)}
                      </p>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-purple-dark/50 text-2xl text-gold">
                      {item.symbol}
                    </span>
                  </div>

                  <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                    {item.reading.overall.replace(/^[^:]+:\s*/, '')}
                  </p>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-border">
                    <span className="text-text-muted">
                      {t.rashifalPage.luckyNumber}{' '}
                      <span className="text-gold">{item.reading.luckyNumber}</span> ·{' '}
                      {item.reading.luckyColor}
                    </span>
                    <span className="font-medium text-gold group-hover:translate-x-1 transition-transform">
                      {t.rashifalPage.viewDetails}
                    </span>
                  </div>
                </CardBody>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
