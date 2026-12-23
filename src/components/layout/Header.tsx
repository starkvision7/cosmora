'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, LayoutDashboard, Globe } from 'lucide-react';
import { APP_CONFIG, type Language } from '@/lib/config';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/kundli', label: t.nav.kundli },
    { href: '/chat', label: t.nav.chat },
    { href: '/rashifal', label: t.nav.rashifal },
    { href: '/compatibility', label: t.nav.compatibility },
    { href: '/predictions', label: t.nav.predictions },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-midnight/80 backdrop-blur-md border-b border-border-gold">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-2">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-purple-dark/60 text-gold text-base transition-transform duration-300 group-hover:scale-105">
            ✧
          </span>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-[0.18em] text-gradient-gold">
              {APP_CONFIG.name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-text-muted -mt-1">
              Vedic Jyotish AI
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-gold bg-gold/10'
                    : 'text-text-secondary hover:text-gold hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Language Switcher & Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div
            className="flex items-center rounded-lg border border-border bg-surface p-0.5"
            title="Select Language"
          >
            <Globe className="h-3.5 w-3.5 text-gold ml-2 mr-1" />
            {APP_CONFIG.supportedLanguages.map((lang: Language) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`px-2 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  language === lang
                    ? 'bg-gold text-deep-black font-semibold'
                    : 'text-text-secondary hover:text-gold'
                }`}
                title={APP_CONFIG.languageLabels[lang].native}
              >
                {APP_CONFIG.languageLabels[lang].code}
              </button>
            ))}
          </div>

          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 rounded-lg border border-gold/40 bg-surface px-3 py-2 text-sm font-medium text-text-primary hover:border-gold hover:text-gold transition-colors whitespace-nowrap"
          >
            <LayoutDashboard className="h-4 w-4 text-gold" />
            <span>{t.nav.dashboard}</span>
          </Link>
          <Link
            href="/kundli"
            className="rounded-lg bg-gold px-3.5 py-2 text-sm font-semibold text-deep-black hover:bg-gold-bright transition-colors shadow-md shadow-gold/10 whitespace-nowrap"
          >
            {t.nav.generateKundli}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-text-secondary hover:text-gold hover:bg-white/5 transition-colors cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-deep-black/95 backdrop-blur-lg px-4 py-4 space-y-3 animate-fade-in">
          {/* Mobile Language Switcher */}
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-border">
            <span className="text-xs text-text-muted flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-gold" />
              Language
            </span>
            <div className="flex items-center gap-1">
              {APP_CONFIG.supportedLanguages.map((lang: Language) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                    language === lang
                      ? 'bg-gold text-deep-black font-semibold'
                      : 'border border-border text-text-secondary hover:text-gold'
                  }`}
                >
                  {APP_CONFIG.languageLabels[lang].native}
                </button>
              ))}
            </div>
          </div>

          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-gold bg-gold/10'
                      : 'text-text-secondary hover:text-gold hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-border grid grid-cols-2 gap-2">
            <Link
              href="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg border border-gold/40 px-4 py-2 text-sm font-medium text-gold hover:bg-gold/10"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>{t.nav.dashboard}</span>
            </Link>
            <Link
              href="/kundli"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-gold px-4 py-2 text-center text-sm font-semibold text-deep-black hover:bg-gold-bright"
            >
              {t.nav.generateKundli}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
