'use client';

import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ChatMessage, ChatSession } from '@/types/chat';
import { BirthChart } from '@/types/astro';
import { useLanguage } from '@/components/providers/LanguageProvider';

export type AnalysisMode =
  | 'general'
  | 'career'
  | 'wealth'
  | 'marriage'
  | 'business'
  | 'life';

interface UseChatOptions {
  initialSessionId?: string;
  initialBirthChart?: BirthChart | null;
  initialBirthChartId?: string;
}

const STORAGE_SESSIONS_KEY = 'cosmora_chat_sessions';
const STORAGE_MESSAGES_PREFIX = 'cosmora_chat_messages_';

export function useChat(options: UseChatOptions = {}) {
  const { language } = useLanguage();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string>(
    options.initialSessionId || ''
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>('general');
  const [birthChart, setBirthChart] = useState<BirthChart | null>(
    options.initialBirthChart || null
  );
  const [birthChartId, setBirthChartId] = useState<string | undefined>(
    options.initialBirthChartId
  );

  // Load sessions from localStorage on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_SESSIONS_KEY);
        if (raw) {
          const parsed: ChatSession[] = JSON.parse(raw);
          setSessions(parsed);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [options.initialSessionId]);

  // Load messages when activeSessionId changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!activeSessionId) {
        setMessages([]);
        return;
      }
      try {
        const raw = localStorage.getItem(
          STORAGE_MESSAGES_PREFIX + activeSessionId
        );
        if (raw) {
          setMessages(JSON.parse(raw));
        } else {
          setMessages([]);
        }
      } catch {
        setMessages([]);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [activeSessionId]);

  // Load saved birth chart from localStorage if none provided
  useEffect(() => {
    if (birthChart) return;
    const timer = setTimeout(() => {
      try {
        const savedChart = localStorage.getItem('cosmora_active_chart');
        if (savedChart) {
          const parsed = JSON.parse(savedChart);
          if (parsed?.birthChart) {
            setBirthChart(parsed.birthChart);
            if (parsed.id) setBirthChartId(parsed.id);
          } else if (parsed?.ascendant !== undefined) {
            setBirthChart(parsed);
          }
        }
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(timer);
  }, [birthChart]);

  const persistSessions = useCallback((updated: ChatSession[]) => {
    setSessions(updated);
    try {
      localStorage.setItem(STORAGE_SESSIONS_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  }, []);

  const persistMessages = useCallback(
    (sessionId: string, updated: ChatMessage[]) => {
      setMessages(updated);
      try {
        localStorage.setItem(
          STORAGE_MESSAGES_PREFIX + sessionId,
          JSON.stringify(updated)
        );
      } catch {
        // ignore
      }
    },
    []
  );

  const createNewSession = useCallback(() => {
    const newId = uuidv4();
    const now = new Date().toISOString();
    const newSession: ChatSession = {
      id: newId,
      userId: 'local',
      title: 'New Vedic Consultation',
      birthChartId,
      messageCount: 0,
      lastMessageAt: now,
      createdAt: now,
    };
    persistSessions([newSession, ...sessions]);
    setActiveSessionId(newId);
    setMessages([]);
    setError(null);
    return newId;
  }, [birthChartId, persistSessions, sessions]);

  const selectSession = useCallback((sessionId: string) => {
    setActiveSessionId(sessionId);
    setError(null);
  }, []);

  const deleteSession = useCallback(
    (sessionId: string) => {
      const filtered = sessions.filter((s) => s.id !== sessionId);
      persistSessions(filtered);
      try {
        localStorage.removeItem(STORAGE_MESSAGES_PREFIX + sessionId);
      } catch {
        // ignore
      }
      if (activeSessionId === sessionId) {
        setActiveSessionId(filtered[0]?.id || '');
      }
    },
    [activeSessionId, persistSessions, sessions]
  );

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed || isLoading || isStreaming) return;

      setError(null);
      let sessionId = activeSessionId;
      let currentSessions = sessions;

      if (!sessionId) {
        sessionId = uuidv4();
        const now = new Date().toISOString();
        const title =
          trimmed.length > 42 ? trimmed.slice(0, 42) + '...' : trimmed;
        const newSession: ChatSession = {
          id: sessionId,
          userId: 'local',
          title,
          birthChartId,
          messageCount: 0,
          lastMessageAt: now,
          createdAt: now,
        };
        currentSessions = [newSession, ...sessions];
        persistSessions(currentSessions);
        setActiveSessionId(sessionId);
      }

      const userMessage: ChatMessage = {
        id: uuidv4(),
        sessionId,
        role: 'user',
        content: trimmed,
        metadata: {
          analysisMode,
          chartDataUsed: !!birthChart,
        },
        createdAt: new Date().toISOString(),
      };

      const updatedMessages = [...messages, userMessage];
      persistMessages(sessionId, updatedMessages);

      // Update session title if first message
      if (messages.length === 0) {
        const title =
          trimmed.length > 42 ? trimmed.slice(0, 42) + '...' : trimmed;
        persistSessions(
          currentSessions.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  title,
                  messageCount: updatedMessages.length,
                  lastMessageAt: new Date().toISOString(),
                }
              : s
          )
        );
      }

      setIsLoading(true);
      const assistantMessageId = uuidv4();

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: updatedMessages.map((m) => ({
              role: m.role,
              content: m.content,
            })),
            sessionId,
            birthChartId,
            birthChart,
            analysisMode,
            language,
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(
            errData.error || `Failed to get response (${response.status})`
          );
        }

        if (!response.body) {
          throw new Error('No response stream received');
        }

        setIsLoading(false);
        setIsStreaming(true);

        const assistantMessage: ChatMessage = {
          id: assistantMessageId,
          sessionId,
          role: 'assistant',
          content: '',
          metadata: {
            analysisMode,
            chartDataUsed: !!birthChart,
          },
          createdAt: new Date().toISOString(),
        };

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          accumulated += decoder.decode(value, { stream: true });
          const nextMessages = [
            ...updatedMessages,
            { ...assistantMessage, content: accumulated },
          ];
          setMessages(nextMessages);
        }

        const finalMessages = [
          ...updatedMessages,
          { ...assistantMessage, content: accumulated },
        ];
        persistMessages(sessionId, finalMessages);

        persistSessions(
          currentSessions.map((s) =>
            s.id === sessionId
              ? {
                  ...s,
                  messageCount: finalMessages.length,
                  lastMessageAt: new Date().toISOString(),
                }
              : s
          )
        );
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to reach AI Astrologer. Please try again.'
        );
      } finally {
        setIsLoading(false);
        setIsStreaming(false);
      }
    },
    [
      activeSessionId,
      analysisMode,
      birthChart,
      birthChartId,
      isLoading,
      isStreaming,
      language,
      messages,
      persistMessages,
      persistSessions,
      sessions,
    ]
  );

  return {
    sessions,
    activeSessionId,
    messages,
    isLoading,
    isStreaming,
    error,
    analysisMode,
    setAnalysisMode,
    birthChart,
    setBirthChart,
    birthChartId,
    setBirthChartId,
    sendMessage,
    createNewSession,
    selectSession,
    deleteSession,
  };
}
