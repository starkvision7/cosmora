import type { BirthChart, DashaPeriod } from './astro';

export interface CurrentDashaContext {
  mahadasha?: DashaPeriod | { planet: string | number; startDate?: Date | string; endDate?: Date | string };
  antardasha?: DashaPeriod | { planet: string | number; startDate?: Date | string; endDate?: Date | string };
  pratyantardasha?: DashaPeriod | { planet: string | number; startDate?: Date | string; endDate?: Date | string };
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  metadata?: {
    analysisMode?: 'career' | 'wealth' | 'marriage' | 'business' | 'life' | 'general';
    chartDataUsed?: boolean;
    tokensUsed?: number;
  };
  createdAt: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  birthChartId?: string;
  messageCount: number;
  lastMessageAt: string;
  createdAt: string;
}

export interface ChatContextData {
  birthChart?: BirthChart;
  currentDasha?: CurrentDashaContext;
  conversationHistory: ChatMessage[];
  analysisMode?: string;
}
