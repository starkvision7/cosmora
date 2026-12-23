'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Card, { CardBody, CardHeader } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Loading';
import { generateBirthChart } from '@/lib/astro/engine';
import { RASHI_DATA } from '@/lib/astro/constants';
import { getDailyRashifal } from '@/lib/astro/rashifal';
import { Planet, Rashi } from '@/types/astro';
import { useLanguage } from '@/components/providers/LanguageProvider';

const SLOW_PLANET_THEMES: Record<string, { title: string; focus: string }> = {
  [Planet.Jupiter]: {
    title: 'Guru (Jupiter) Gochar',
    focus: 'Expansion, Dharma, Wisdom & Fortune',
  },
  [Planet.Saturn]: {
    title: 'Shani (Saturn) Gochar',
    focus: 'Karma, Discipline, Structure & Endurance',
  },
  [Planet.Rahu]: {
    title: 'Rahu Nodal Transit',
    focus: 'Ambition, Innovation & Uncharted Growth',
  },
  [Planet.Ketu]: {
    title: 'Ketu Nodal Transit',
    focus: 'Detachment, Intuition & Spiritual Insight',
  },
};

const HOUSE_THEME: Record<number, string> = {
  1: 'Self, vitality, and personal direction take center stage.',
  2: 'Wealth accumulation, family values, and speech are highlighted.',
  3: 'Courage, communication, and short journeys bring momentum.',
  4: 'Home, emotional peace, and property matters come into focus.',
  5: 'Creativity, learning, romance, and speculative wisdom flourish.',
  6: 'Daily discipline, service, and overcoming competition are favored.',
  7: 'Partnerships, marriage, and key alliances undergo growth.',
  8: 'Deep transformation, research, and hidden resources activate.',
  9: 'Higher dharma, mentors, and long-distance travel open doors.',
  10: 'Career authority, public recognition, and ambitions rise.',
  11: 'Gains, influential networks, and long-term aspirations manifest.',
  12: 'Rest, spiritual retreat, and letting go of old cycles bring clarity.',
};

export default function PredictionsPage() {
  const { language, t } = useLanguage();
  const [selectedRashi, setSelectedRashi] = useState<Rashi>(Rashi.Mesha);
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    queueMicrotask(() => setToday(new Date()));
  }, []);

  const transitData = useMemo(() => {
    if (!today) return null;
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;

    const transitChart = generateBirthChart({
      dateOfBirth: dateStr,
      timeOfBirth: '12:00',
      birthPlace: 'New Delhi, India',
      latitude: 28.6139,
      longitude: 77.209,
      timezone: 'Asia/Kolkata',
      timezoneOffset: 5.5,
      timeAccuracy: 'exact',
    });

    const slow = transitChart.planets.filter((p) =>
      [Planet.Jupiter, Planet.Saturn, Planet.Rahu, Planet.Ketu].includes(p.planet)
    );

    return {
      transitPlanets: slow,
      rashifal: getDailyRashifal(selectedRashi, today, language),
      dateLabel: dateStr,
    };
  }, [selectedRashi, today, language]);

  const selectedInfo = RASHI_DATA[selectedRashi];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-2">
          {t.predictionsPage.eyebrow}{transitData ? ` · ${transitData.dateLabel}` : ''}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gradient-gold">
          {t.predictionsPage.title}
        </h1>
        <p className="mt-3 text-text-secondary">
          {t.predictionsPage.subtitle}
        </p>
      </div>

      {/* Rashi Selector */}
      <Card hover={false}>
        <CardBody className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gold">
              {t.predictionsPage.selectRashi}
            </h2>
            <span className="text-xs text-text-muted">
              Selected: {selectedInfo.name} ({selectedInfo.nameEn}) · Lord:{' '}
              {selectedInfo.lord}
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {RASHI_DATA.map((rashi, idx) => {
              const active = idx === selectedRashi;
              return (
                <button
                  key={rashi.nameEn}
                  onClick={() => setSelectedRashi(idx as Rashi)}
                  className={`rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-gold bg-gold/15 text-gold'
                      : 'border-border bg-surface text-text-secondary hover:border-gold/40 hover:text-text-primary'
                  }`}
                >
                  <span className="block text-sm font-semibold">
                    {rashi.symbol} {rashi.name}
                  </span>
                  <span className="block text-[11px] text-text-muted">
                    {rashi.nameEn}
                  </span>
                </button>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {!transitData ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-44 w-full" />
          ))}
        </div>
      ) : (
        <>
          {/* Slow Transit Cards relative to Selected Rashi */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {transitData.transitPlanets.map((tp) => {
              const meta = SLOW_PLANET_THEMES[tp.planet];
              const transitSign = RASHI_DATA[tp.rashi];
              const houseFromMoon = ((tp.rashi - selectedRashi + 12) % 12) + 1;

              return (
                <Card key={tp.planet} hover={false}>
                  <CardHeader className="flex items-center justify-between">
                    <div>
                      <span className="inline-block rounded-full border border-gold/30 bg-purple-dark/50 px-3 py-0.5 text-xs font-medium text-gold mb-1">
                        {meta.focus}
                      </span>
                      <h2 className="text-xl font-semibold text-text-primary">
                        {meta.title}
                      </h2>
                    </div>
                    <span className="text-right">
                      <span className="block text-sm font-semibold text-gold">
                        House {houseFromMoon}
                      </span>
                      <span className="block text-xs text-text-muted">
                        in {transitSign.nameEn} {tp.rashiDegree.toFixed(1)}°
                        {tp.isRetrograde ? ' (R)' : ''}
                      </span>
                    </span>
                  </CardHeader>
                  <CardBody className="space-y-2">
                    <p className="text-sm text-text-secondary leading-relaxed">
                      Currently transiting{' '}
                      <strong className="text-text-primary">
                        {transitSign.name} ({transitSign.nameEn})
                      </strong>
                      , which is the{' '}
                      <strong className="text-gold">{houseFromMoon}th house</strong>{' '}
                      from your {selectedInfo.nameEn} Moon.
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {HOUSE_THEME[houseFromMoon]}
                    </p>
                  </CardBody>
                </Card>
              );
            })}
          </div>

          {/* Personalized Synthesis CTA */}
          <Card glow hover={false}>
            <CardBody className="p-8 text-center space-y-4">
              <h2 className="text-2xl font-bold text-text-primary">
                {selectedInfo.nameEn} Guidance Summary
              </h2>
              <p className="mx-auto max-w-2xl text-sm text-text-secondary leading-relaxed">
                {transitData.rashifal.overall} {transitData.rashifal.career}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                <Link
                  href="/kundli"
                  className="rounded-lg bg-gold px-6 py-2.5 text-sm font-semibold text-deep-black hover:bg-gold-bright transition-colors"
                >
                  Generate Full Kundli
                </Link>
                <Link
                  href="/chat"
                  className="rounded-lg border border-gold/40 px-6 py-2.5 text-sm font-medium text-gold hover:bg-gold/10 transition-colors"
                >
                  Ask AI Astrologer About {selectedInfo.nameEn}
                </Link>
              </div>
            </CardBody>
          </Card>
        </>
      )}
    </div>
  );
}
