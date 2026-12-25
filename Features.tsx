'use client';

import Link from 'next/link';
import Card, { CardBody } from '@/components/ui/Card';
import { useLanguage } from '@/components/providers/LanguageProvider';

const FEATURE_META = [
  { icon: '✧', href: '/chat' },
  { icon: '📜', href: '/kundli' },
  { icon: '🕉', href: '/kundli' },
  { icon: '⏱', href: '/kundli' },
  { icon: '💍', href: '/compatibility' },
  { icon: '🔮', href: '/predictions' },
];

export default function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-2">
          {t.features.eyebrow}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-text-primary">
          {t.features.title}
        </h2>
        <p className="mt-3 text-text-secondary">
          {t.features.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.features.items.map((feature, idx) => {
          const meta = FEATURE_META[idx] ?? FEATURE_META[0];
          return (
            <Link key={feature.title} href={meta.href} className="group block">
              <Card className="h-full">
                <CardBody className="p-6 flex flex-col gap-4 h-full">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-purple-dark/50 text-2xl text-gold transition-transform duration-300 group-hover:scale-110">
                    {meta.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary group-hover:text-gold transition-colors">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {feature.description}
                    </p>
                  </div>
                </CardBody>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
