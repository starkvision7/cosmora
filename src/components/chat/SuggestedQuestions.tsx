'use client';

import { Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface SuggestedQuestionsProps {
  onSelect: (question: string) => void;
  disabled?: boolean;
}

export default function SuggestedQuestions({
  onSelect,
  disabled = false,
}: SuggestedQuestionsProps) {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-3xl mx-auto">
      <p className="text-xs uppercase tracking-widest text-gold-dim mb-3 flex items-center justify-center gap-1.5 font-medium">
        <Sparkles className="h-3.5 w-3.5" />
        {t.chatPage.suggestedTitle}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {t.chatPage.suggestedQuestions.map((question) => (
          <button
            key={question}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(question)}
            className="text-left rounded-xl border border-border bg-card/80 hover:border-gold/50 hover:bg-gold/[0.06] px-4 py-3 text-sm text-text-secondary hover:text-text-primary transition-all duration-200 cursor-pointer disabled:opacity-50"
          >
            <span className="text-gold mr-2">✧</span>
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
