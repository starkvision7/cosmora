'use client';

import { Suspense, use, useMemo } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Card, { CardBody, CardHeader } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Loading';
import { RASHI_LIST } from '@/components/home/DailyRashifal';
import { getDailyRashifal } from '@/lib/astro/rashifal';
import { RASHI_DATA } from '@/lib/astro/constants';
import { Rashi } from '@/types/astro';
import { APP_CONFIG } from '@/lib/config';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface RashifalDetailPageProps {
  params: Promise<{ rashi: string }>;
}

function RashifalDetailContent({ params }: RashifalDetailPageProps) {
  const { language, t } = useLanguage();
  const { rashi: slug } = use(params);
  const rashiIndex = RASHI_LIST.findIndex((r) => r.slug === slug.toLowerCase());

  if (rashiIndex === -1) {
    notFound();
  }

  const rashiItem = RASHI_LIST[rashiIndex];
  const localizedName =
    APP_CONFIG.rashiNames[language]?.[rashiIndex] ?? rashiItem.sanskrit;
  const rashiEnum = rashiIndex as Rashi;
  const rashiInfo = RASHI_DATA[rashiEnum];

  const reading = useMemo(
    () => getDailyRashifal(rashiEnum, new Date(), language),
    [rashiEnum, language]
  );

  return (
    <Card glow hover={false}>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-purple-dark/60 text-3xl text-gold">
            {rashiItem.symbol}
          </span>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gradient-gold">
              {localizedName} · {rashiItem.english}
            </h1>
            <p className="text-sm text-text-muted">
              {reading.date} · {'★'.repeat(reading.rating)}
              {'☆'.repeat(5 - reading.rating)}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center rounded-full border border-gold/30 bg-surface px-3 py-1 text-xs font-medium text-gold">
          Lord: {rashiInfo.lord}
        </span>
      </CardHeader>

      <CardBody className="space-y-6 py-6">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold mb-2">
            {t.rashifalPage.overall}
          </h2>
          <p className="text-text-primary leading-relaxed text-base">
            {reading.overall}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border bg-surface p-4 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {t.rashifalPage.career}
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              {reading.career}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {t.rashifalPage.love}
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              {reading.love}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              {t.rashifalPage.health}
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              {reading.health}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4 space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold">
              Finance &amp; Wealth
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              {reading.finance}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="text-xs text-text-muted uppercase tracking-wider">
              Element &amp; Quality
            </p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {rashiInfo.element} · {rashiInfo.quality}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="text-xs text-text-muted uppercase tracking-wider">
              Lucky Color
            </p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {reading.luckyColor}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="text-xs text-text-muted uppercase tracking-wider">
              Lucky Number
            </p>
            <p className="mt-1 text-sm font-medium text-text-primary">
              {reading.luckyNumber}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            Want a personalized reading based on your exact Lagna and Dasha?
          </p>
          <Link
            href="/chat"
            className="rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-deep-black hover:bg-gold-bright transition-colors"
          >
            Ask AI Astrologer
          </Link>
        </div>
      </CardBody>
    </Card>
  );
}

export default function RashifalDetailPage({ params }: RashifalDetailPageProps) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Link
        href="/rashifal"
        className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-gold transition-colors"
      >
        ← All Rashis
      </Link>

      <Suspense
        fallback={
          <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        }
      >
        <RashifalDetailContent params={params} />
      </Suspense>
    </div>
  );
}
