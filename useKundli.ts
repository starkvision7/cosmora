'use client';

import { useState, useCallback } from 'react';
import {
  BirthChart,
  BirthDetails,
  DashaPeriod,
  DivisionalChart,
  YogaResult,
} from '@/types/astro';

export interface KundliFullData {
  id?: string;
  birthChart: BirthChart;
  dasha: DashaPeriod[];
  currentDasha?: {
    mahadasha?: DashaPeriod;
    antardasha?: DashaPeriod;
    pratyantardasha?: DashaPeriod;
  };
  yogas: YogaResult[];
  divisionalCharts: DivisionalChart[];
  nakshatraDetails?: {
    index: number;
    name: string;
    pada: number;
    lord: string;
    deity: string;
    animal: string;
    guna: string;
    gender: string;
    syllables: string[];
    compatibleNakshatras?: string[];
    characteristics?: string;
  };
}

const SAVED_CHARTS_KEY = 'cosmora_saved_charts';

export function useKundli() {
  const [chartData, setChartData] = useState<KundliFullData | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateKundli = useCallback(
    async (birthDetails: BirthDetails): Promise<KundliFullData | null> => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch('/api/kundli/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(birthDetails),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to generate Kundli');
        }

        setChartData(data);

        // Store as active chart for AI chat context
        try {
          localStorage.setItem('cosmora_active_chart', JSON.stringify(data));
        } catch {
          // ignore
        }

        return data;
      } catch (err: unknown) {
        setError(
          err instanceof Error
            ? err.message
            : 'An error occurred generating your Kundli.'
        );
        return null;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const loadChart = useCallback(async (id: string): Promise<KundliFullData | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/kundli/${id}`);
      if (res.ok) {
        const data = await res.json();
        setChartData(data);
        try {
          localStorage.setItem('cosmora_active_chart', JSON.stringify(data));
        } catch {
          // ignore
        }
        return data;
      }

      // Fallback: check localStorage saved charts
      const raw = localStorage.getItem(SAVED_CHARTS_KEY);
      if (raw) {
        const list: KundliFullData[] = JSON.parse(raw);
        const found = list.find((c) => c.id === id);
        if (found) {
          setChartData(found);
          return found;
        }
      }

      throw new Error('Kundli chart not found');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load Kundli');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const saveChart = useCallback(
    async (dataToSave?: KundliFullData): Promise<string | null> => {
      const target = dataToSave || chartData;
      if (!target) return null;

      setSaving(true);
      try {
        const id = target.id || `kundli-${Date.now()}`;
        const withId: KundliFullData = { ...target, id };

        // Save locally for immediate access
        const raw = localStorage.getItem(SAVED_CHARTS_KEY);
        const existing: KundliFullData[] = raw ? JSON.parse(raw) : [];
        const updated = [withId, ...existing.filter((c) => c.id !== id)];
        localStorage.setItem(SAVED_CHARTS_KEY, JSON.stringify(updated));
        localStorage.setItem('cosmora_active_chart', JSON.stringify(withId));
        setChartData(withId);
        return id;
      } catch {
        setError('Could not save chart');
        return null;
      } finally {
        setSaving(false);
      }
    },
    [chartData]
  );

  return {
    chartData,
    setChartData,
    loading,
    saving,
    error,
    generateKundli,
    loadChart,
    saveChart,
  };
}
