export interface UserProfile {
  id: string;
  email: string;
  fullName?: string;
  language: 'en' | 'hi' | 'mr' | 'gu';
  chartStyle: 'north-indian' | 'south-indian';
  defaultBirthChartId?: string;
  isPremium: boolean;
  freeMessagesUsed: number;
  freeMessagesLimit: number;
  createdAt: string;
  updatedAt: string;
}

export interface SavedReport {
  id: string;
  userId: string;
  type: 'kundli' | 'career' | 'wealth' | 'marriage' | 'compatibility' | 'yearly' | 'life';
  title: string;
  data: Record<string, unknown>;
  birthChartId: string;
  createdAt: string;
}
