'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Rashi } from '@/types/astro';
import { getDailyRashifal } from '@/lib/astro/rashifal';
import { APP_CONFIG } from '@/lib/config';
import { useLanguage } from '@/components/providers/LanguageProvider';

export interface RashiPreviewItem {
  rashi: Rashi;
  slug: string;
  sanskrit: string;
  english: string;
  symbol: string;
}

export const RASHI_LIST: RashiPreviewItem[] = [
  { rashi: Rashi.Mesha, slug: 'aries', sanskrit: 'मेष', english: 'Aries', symbol: '♈' },
  { rashi: Rashi.Vrishabha, slug: 'taurus', sanskrit: 'वृषभ', english: 'Taurus', symbol: '♉' },
  { rashi: Rashi.Mithuna, slug: 'gemini', sanskrit: 'मिथुन', english: 'Gemini', symbol: '♊' },
  { rashi: Rashi.Karka, slug: 'cancer', sanskrit: 'कर्क', english: 'Cancer', symbol: '♋' },
  { rashi: Rashi.Simha, slug: 'leo', sanskrit: 'सिंह', english: 'Leo', symbol: '♌' },
  { rashi: Rashi.Kanya, slug: 'virgo', sanskrit: 'कन्या', english: 'Virgo', symbol: '♍' },
  { rashi: Rashi.Tula, slug: 'libra', sanskrit: 'तुला', english: 'Libra', symbol: '♎' },
  { rashi: Rashi.Vrishchika, slug: 'scorpio', sanskrit: 'वृश्चिक', english: 'Scorpio', symbol: '♏' },
  { rashi: Rashi.Dhanu, slug: 'sagittarius', sanskrit: 'धनु', english: 'Sagittarius', symbol: '♐' },
  { rashi: Rashi.Makara, slug: 'capricorn', sanskrit: 'मकर', english: 'Capricorn', symbol: '♑' },
  { rashi: Rashi.Kumbha, slug: 'aquarius', sanskrit: 'कुम्भ', english: 'Aquarius', symbol: '♒' },
  { rashi: Rashi.Meena, slug: 'pisces', sanskrit: 'मीन', english: 'Pisces', symbol: '♓' },
];

export default function DailyRashifal() {
  const { language, t } = useLanguage();
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    queueMicrotask(() => setToday(new Date()));
  }, []);

  return (
    <section className="border-y border-border bg-deep-black/50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-2">
              {t.rashifalSection.eyebrow}
            </p>
            <h2 className="text-3xl font-bold text-text-primary">
              {t.rashifalSection.title}
            </h2>
          </div>
          <Link
            href="/rashifal"
            className="text-sm font-medium text-gold hover:text-gold-bright transition-colors inline-flex items-center gap-1"
          >
            <span>{t.rashifalSection.viewAll}</span>
          </Link>
        </div>

        {/* Horizontal scrollable row */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
          {RASHI_LIST.map((item, idx) => {
            const localizedName =
              APP_CONFIG.rashiNames[language]?.[idx] ?? item.sanskrit;
            const reading = today
              ? getDailyRashifal(item.rashi, today, language)
              : null;

            return (
              <Link
                key={item.slug}
                href={`/rashifal/${item.slug}`}
                className="snap-start shrink-0 w-64 rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-gold/50 hover:-translate-y-0.5 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-lg font-semibold text-gold block">
                      {localizedName}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-text-muted">
                      {item.english}
                    </span>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-purple-dark/50 text-xl text-gold group-hover:border-gold/60 transition-colors">
                    {item.symbol}
                  </span>
                </div>
                <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
                  {reading ? reading.overall.replace(/^[^:]+:\s*/, '') : '...'}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
