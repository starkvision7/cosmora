'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/providers/LanguageProvider';

const FOOTER_LINKS = [
  { href: '/#features', label: 'About' },
  { href: '/predictions', label: 'Predictions' },
  { href: '/rashifal', label: 'Rashifal' },
  { href: '/compatibility', label: 'Compatibility' },
];

const LEGAL_LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#privacy', label: 'Privacy' },
  { href: '/#terms', label: 'Terms' },
  { href: '/#contact', label: 'Contact' },
];

export default function Footer() {
  const year = 2026;
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border-gold bg-deep-black">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand & Badge */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 bg-purple-dark/60 text-gold text-sm">
                ॐ
              </span>
              <span className="text-lg font-bold tracking-[0.18em] text-gradient-gold">
                COSMORA
              </span>
            </Link>
            <p className="text-sm text-text-secondary max-w-xs leading-relaxed">
              {t.footer.tagline}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-surface px-3 py-1 text-xs font-medium text-gold">
              {t.footer.madeInIndia}
            </span>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                Explore
              </h3>
              <ul className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                Company
              </h3>
              <ul className="space-y-2">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold">
              Disclaimer
            </h3>
            <p className="text-xs leading-relaxed text-text-muted">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {year} COSMORA. All rights reserved.</p>
          <p className="text-text-muted">
            Sidereal Lahiri Ayanamsha · Parashari System
          </p>
        </div>
      </div>
    </footer>
  );
}
