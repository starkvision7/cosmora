'use client';

import { useState, useRef, useEffect, FormEvent, KeyboardEvent } from 'react';
import Link from 'next/link';
import {
  Send,
  PanelLeft,
  Sparkles,
  Plus,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { useChat, AnalysisMode } from '@/hooks/useChat';
import ChatSidebar from '@/components/chat/ChatSidebar';
import ChatMessage from '@/components/chat/ChatMessage';
import SuggestedQuestions from '@/components/chat/SuggestedQuestions';
import TypingIndicator from '@/components/chat/TypingIndicator';
import { BirthChart } from '@/types/astro';
import { RASHI_DATA } from '@/lib/astro/constants';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface ChatInterfaceProps {
  initialSessionId?: string;
  initialBirthChart?: BirthChart | null;
  initialBirthChartId?: string;
}

const ANALYSIS_MODES: Array<{ id: AnalysisMode; label: string }> = [
  { id: 'general', label: 'General' },
  { id: 'career', label: 'Career' },
  { id: 'wealth', label: 'Wealth' },
  { id: 'marriage', label: 'Marriage' },
  { id: 'business', label: 'Business' },
  { id: 'life', label: 'Life' },
];

export default function ChatInterface({
  initialSessionId,
  initialBirthChart,
  initialBirthChartId,
}: ChatInterfaceProps) {
  const { t } = useLanguage();
  const {
    sessions,
    activeSessionId,
    messages,
    isLoading,
    isStreaming,
    error,
    analysisMode,
    setAnalysisMode,
    birthChart,
    sendMessage,
    createNewSession,
    selectSession,
    deleteSession,
  } = useChat({
    initialSessionId,
    initialBirthChart,
    initialBirthChartId,
  });

  const [input, setInput] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isStreaming) return;
    const text = input;
    setInput('');
    await sendMessage(text);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !isLoading && !isStreaming) {
        const text = input;
        setInput('');
        sendMessage(text);
      }
    }
  };

  const ascName =
    birthChart && typeof birthChart.ascendant === 'number'
      ? RASHI_DATA[birthChart.ascendant]?.name
      : null;

  return (
    <div className="flex h-[calc(100vh-4rem)] bg-midnight overflow-hidden">
      <ChatSidebar
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelectSession={selectSession}
        onNewChat={createNewSession}
        onDeleteSession={deleteSession}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="border-b border-border bg-card/60 backdrop-blur-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-border text-text-secondary hover:text-gold"
              aria-label="Open chat history"
            >
              <PanelLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              <span className="text-gold">✧</span>
              <h1 className="text-sm font-semibold text-text-primary">
                COSMORA Jyotish AI
              </h1>
            </div>

            {/* Birth Chart Context Badge */}
            {birthChart ? (
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Chart Loaded{ascName ? ` (${ascName} Lagna)` : ''}
              </span>
            ) : (
              <Link
                href="/kundli"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gold/10 border border-border-gold px-2.5 py-0.5 text-[11px] font-medium text-gold hover:bg-gold/20 transition-colors"
              >
                <Sparkles className="h-3 w-3" />
                Load Birth Chart
              </Link>
            )}
          </div>

          {/* Analysis Mode Selector + New Chat */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-0.5 overflow-x-auto max-w-full">
              {ANALYSIS_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setAnalysisMode(mode.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    analysisMode === mode.id
                      ? 'bg-gold text-deep-black font-semibold'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={createNewSession}
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1.5 text-xs text-text-secondary hover:text-gold hover:border-gold/40 transition-colors cursor-pointer"
              title={t.chatPage.newChat}
            >
              <Plus className="h-3.5 w-3.5" />
              {t.chatPage.newChat}
            </button>
          </div>
        </header>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-8 py-6">
              <div className="text-center max-w-xl space-y-3">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 border border-border-gold text-gold text-2xl mx-auto">
                  ॐ
                </div>
                <h2 className="text-2xl font-bold text-text-primary">
                  Namaste. Welcome to COSMORA Jyotish
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed whitespace-pre-line">
                  {birthChart
                    ? `${t.chatPage.chartLoaded} (${ascName || ''}) — ${t.chatPage.welcome}`
                    : t.chatPage.welcome}
                </p>
                {!birthChart && (
                  <div className="pt-1">
                    <Link
                      href="/kundli"
                      className="inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-gold/10 px-4 py-2 text-xs font-semibold text-gold hover:bg-gold/20 transition-colors"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {t.chatPage.loadKundli}
                    </Link>
                  </div>
                )}
              </div>

              <SuggestedQuestions
                onSelect={(q) => sendMessage(q)}
                disabled={isLoading || isStreaming}
              />
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && <TypingIndicator />}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mx-4 sm:mx-6 mb-2 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        {/* Input Box */}
        <div className="border-t border-border bg-card/80 px-4 sm:px-6 py-3">
          <form
            onSubmit={handleSubmit}
            className="max-w-4xl mx-auto flex items-end gap-3"
          >
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.chatPage.placeholder}
              className="flex-1 resize-none rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 max-h-36"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading || isStreaming}
              className="h-11 px-4 rounded-xl bg-gold text-deep-black font-semibold hover:bg-gold-bright transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline text-sm">{t.chatPage.send}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
