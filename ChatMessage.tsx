'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy, Check, ChevronDown } from 'lucide-react';
import { ChatMessage as ChatMessageType } from '@/types/chat';

interface ChatMessageProps {
  message: ChatMessageType;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const formattedTime = (() => {
    try {
      return new Date(message.createdAt).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  })();

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] sm:max-w-[75%] space-y-1">
          <div className="rounded-2xl rounded-tr-sm bg-gold/15 border border-border-gold px-4 py-3 text-sm text-text-primary leading-relaxed whitespace-pre-wrap">
            {message.content}
          </div>
          <div className="flex items-center justify-end gap-2 px-1">
            {message.metadata?.analysisMode &&
              message.metadata.analysisMode !== 'general' && (
                <span className="text-[10px] uppercase tracking-wider text-gold-dim">
                  {message.metadata.analysisMode}
                </span>
              )}
            <span className="text-[10px] text-text-muted">{formattedTime}</span>
          </div>
        </div>
      </div>
    );
  }

  // Split long AI responses if they contain detailed sections to optionally wrap extra details
  const hasDetailedHeading =
    message.content.includes('### Chart Evidence') &&
    message.content.length > 900;

  return (
    <div className="flex items-start gap-3 max-w-3xl">
      <div className="h-8 w-8 rounded-full bg-gold/15 border border-border-gold flex items-center justify-center text-gold text-sm shrink-0 mt-0.5">
        ✧
      </div>

      <div className="flex-1 min-w-0 space-y-1.5">
        <div className="rounded-2xl rounded-tl-sm bg-card border border-border px-4 py-3.5 text-sm text-text-primary leading-relaxed">
          <div className="prose prose-invert prose-sm max-w-none prose-headings:text-gold prose-headings:font-semibold prose-headings:mt-3 prose-headings:mb-1.5 prose-strong:text-gold-bright prose-li:text-text-secondary prose-p:text-text-primary prose-table:border-border prose-th:text-gold prose-td:text-text-secondary">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </div>

          {hasDetailedHeading && (
            <details className="mt-3 pt-2.5 border-t border-border/60 text-xs text-text-secondary group">
              <summary className="cursor-pointer select-none text-gold hover:text-gold-bright flex items-center gap-1.5 font-medium">
                <ChevronDown className="h-3.5 w-3.5 transition-transform group-open:rotate-180" />
                Jyotish Methodology Note
              </summary>
              <p className="mt-2 text-text-muted leading-relaxed">
                This interpretation follows Brihat Parashara Hora Shastra
                principles using Lahiri Ayanamsha, house lordships, planetary
                dignities, and Vimshottari Dasha timing.
              </p>
            </details>
          )}
        </div>

        <div className="flex items-center gap-3 px-1">
          <span className="text-[10px] text-text-muted">{formattedTime}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-[11px] text-text-muted hover:text-gold transition-colors cursor-pointer"
            title="Copy response"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
