'use client';

import { useLanguage } from '@/components/providers/LanguageProvider';

export default function TypingIndicator() {
  const { t } = useLanguage();

  return (
    <div className="flex items-start gap-3 max-w-2xl">
      <div className="h-8 w-8 rounded-full bg-gold/15 border border-border-gold flex items-center justify-center text-gold text-sm shrink-0">
        ✧
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-card border border-border px-4 py-3 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-gold animate-bounce [animation-delay:-0.3s]" />
          <span className="h-2 w-2 rounded-full bg-gold animate-bounce [animation-delay:-0.15s]" />
          <span className="h-2 w-2 rounded-full bg-gold animate-bounce" />
        </div>
        <span className="text-xs text-text-secondary italic">
          {t.chatPage.analysing}
        </span>
      </div>
    </div>
  );
}
