'use client';

import Link from 'next/link';
import Hero from '@/components/home/Hero';
import Features from '@/components/home/Features';
import DailyRashifal from '@/components/home/DailyRashifal';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* Features Grid */}
      <Features />

      {/* Daily Rashifal Carousel */}
      <DailyRashifal />

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-2">
            {t.howItWorks.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
            {t.howItWorks.title}
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.howItWorks.steps.map((step, idx) => (
            <div
              key={step.title}
              className="relative rounded-xl border border-border bg-card p-7 transition-colors hover:border-gold/40"
            >
              <span className="text-4xl font-bold text-gradient-gold opacity-80">
                0{idx + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden border-t border-border-gold bg-purple-dark/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(201, 168, 76, 0.14) 0%, transparent 65%)',
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 text-center">
          <span className="text-3xl text-gold">✧</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-text-primary">
            {t.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">
            {t.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/kundli"
              className="w-full sm:w-auto rounded-lg bg-gold px-8 py-3.5 text-base font-semibold text-deep-black hover:bg-gold-bright transition-colors shadow-lg shadow-gold/20"
            >
              {t.cta.primary}
            </Link>
            <Link
              href="/chat"
              className="w-full sm:w-auto rounded-lg border border-gold/40 px-8 py-3.5 text-base font-medium text-gold hover:bg-gold/10 transition-colors"
            >
              {t.cta.secondary}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
