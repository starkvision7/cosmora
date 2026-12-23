'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/providers/LanguageProvider';

const STARS = [
  { top: '12%', left: '8%', size: 2, delay: '0s', duration: '3.2s' },
  { top: '18%', left: '24%', size: 3, delay: '0.7s', duration: '4.1s' },
  { top: '8%', left: '48%', size: 2, delay: '1.2s', duration: '3.6s' },
  { top: '22%', left: '72%', size: 2, delay: '0.4s', duration: '2.9s' },
  { top: '14%', left: '89%', size: 3, delay: '1.5s', duration: '3.8s' },
  { top: '38%', left: '14%', size: 2, delay: '0.9s', duration: '4.4s' },
  { top: '44%', left: '34%', size: 1.5, delay: '1.8s', duration: '3.1s' },
  { top: '35%', left: '62%', size: 2, delay: '0.2s', duration: '3.7s' },
  { top: '48%', left: '84%', size: 2.5, delay: '1.1s', duration: '4.0s' },
  { top: '65%', left: '10%', size: 3, delay: '0.5s', duration: '3.5s' },
  { top: '72%', left: '28%', size: 2, delay: '1.4s', duration: '4.3s' },
  { top: '68%', left: '54%', size: 1.5, delay: '0.3s', duration: '2.8s' },
  { top: '78%', left: '76%', size: 2, delay: '1.7s', duration: '3.9s' },
  { top: '84%', left: '92%', size: 2.5, delay: '0.8s', duration: '3.3s' },
  { top: '55%', left: '46%', size: 2, delay: '2.0s', duration: '4.2s' },
  { top: '28%', left: '94%', size: 1.5, delay: '1.3s', duration: '3.0s' },
];

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden border-b border-border bg-midnight">
      {/* Cosmic radial gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(45, 27, 78, 0.55) 0%, rgba(26, 39, 68, 0.25) 45%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(201, 168, 76, 0.35) 0%, transparent 70%)',
        }}
      />

      {/* CSS-only animated starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-gold-bright animate-twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Subtle sacred geometry ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[540px] rounded-full border border-gold/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[740px] w-[740px] rounded-full border border-purple-deep/40"
      />

      {/* Content */}
      <div className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-purple-dark/60 px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-gold mb-8 animate-fade-in">
          <span>ॐ</span>
          <span>{t.hero.badge}</span>
        </div>

        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl leading-[1.1] animate-slide-up">
          <span className="text-gradient-gold">
            {t.hero.titleLine1} {t.hero.titleLine2}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-xl text-text-secondary leading-relaxed animate-fade-in">
          {t.hero.subtitle}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
          <Link
            href="/kundli"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-7 py-3.5 text-base font-semibold text-deep-black hover:bg-gold-bright transition-all duration-200 shadow-lg shadow-gold/20"
          >
            <span>{t.hero.ctaPrimary}</span>
            <span>→</span>
          </Link>
          <Link
            href="/chat"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-gold/50 bg-midnight/60 px-7 py-3.5 text-base font-medium text-gold hover:bg-gold/10 transition-all duration-200"
          >
            <span>✧</span>
            <span>{t.hero.ctaSecondary}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
