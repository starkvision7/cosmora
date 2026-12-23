'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, Clock } from 'lucide-react';
import { DashaPeriod, Planet } from '@/types/astro';

interface DashaTimelineProps {
  dasha: DashaPeriod[];
  currentDasha?: {
    mahadasha?: DashaPeriod;
    antardasha?: DashaPeriod;
  };
}

const PLANET_COLORS: Record<Planet, string> = {
  [Planet.Sun]: 'text-amber border-amber/40 bg-amber/10',
  [Planet.Moon]: 'text-sky-300 border-sky-400/40 bg-sky-400/10',
  [Planet.Mars]: 'text-rose-400 border-rose-400/40 bg-rose-400/10',
  [Planet.Mercury]: 'text-emerald-400 border-emerald-400/40 bg-emerald-400/10',
  [Planet.Jupiter]: 'text-gold-bright border-gold/40 bg-gold/10',
  [Planet.Venus]: 'text-pink-300 border-pink-400/40 bg-pink-400/10',
  [Planet.Saturn]: 'text-indigo-300 border-indigo-400/40 bg-indigo-400/10',
  [Planet.Rahu]: 'text-purple-300 border-purple-400/40 bg-purple-400/10',
  [Planet.Ketu]: 'text-orange-300 border-orange-400/40 bg-orange-400/10',
};

function fmtDate(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d;
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function isCurrentPeriod(start: Date | string, end: Date | string): boolean {
  const now = Date.now();
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  return s <= now && e >= now;
}

export default function DashaTimeline({ dasha }: DashaTimelineProps) {
  const currentIdx = dasha.findIndex((m) =>
    isCurrentPeriod(m.startDate, m.endDate)
  );
  const [expandedIdx, setExpandedIdx] = useState<number | null>(
    currentIdx >= 0 ? currentIdx : 0
  );

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-gold uppercase tracking-wider flex items-center gap-2">
          <Clock className="h-4 w-4" />
          Vimshottari Mahadasha & Antardasha Timeline
        </h3>
        <span className="text-xs text-text-muted">Click a period to expand</span>
      </div>

      <div className="space-y-2.5">
        {dasha.map((maha, idx) => {
          const isCurrentMaha = isCurrentPeriod(maha.startDate, maha.endDate);
          const isExpanded = expandedIdx === idx;
          const badgeClass =
            PLANET_COLORS[maha.planet] ||
            'text-gold border-border-gold bg-gold/10';

          return (
            <div
              key={`${maha.planet}-${idx}`}
              className={`rounded-xl border transition-colors ${
                isCurrentMaha
                  ? 'border-gold bg-gold/[0.06]'
                  : 'border-border bg-card'
              }`}
            >
              <button
                type="button"
                onClick={() => setExpandedIdx(isExpanded ? null : idx)}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4 text-gold shrink-0" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-text-muted shrink-0" />
                  )}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badgeClass}`}
                  >
                    {maha.planet}
                  </span>
                  <span className="text-sm font-medium text-text-primary">
                    {maha.planet} Mahadasha
                  </span>
                  {isCurrentMaha && (
                    <span className="rounded-full bg-gold text-deep-black px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">
                      Active Now
                    </span>
                  )}
                </div>

                <span className="text-xs text-text-secondary font-mono">
                  {fmtDate(maha.startDate)} – {fmtDate(maha.endDate)}
                </span>
              </button>

              {isExpanded && maha.subPeriods && maha.subPeriods.length > 0 && (
                <div className="px-4 pb-4 pt-1 border-t border-border/60">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-2">
                    {maha.subPeriods.map((antar, aIdx) => {
                      const isCurrentAntar = isCurrentPeriod(
                        antar.startDate,
                        antar.endDate
                      );
                      return (
                        <div
                          key={`${antar.planet}-${aIdx}`}
                          className={`rounded-lg border px-3 py-2 text-xs flex items-center justify-between ${
                            isCurrentAntar
                              ? 'border-gold bg-gold/15 text-text-primary'
                              : 'border-border/70 bg-surface/60 text-text-secondary'
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="font-semibold text-gold-bright">
                              {maha.planet.slice(0, 2)}/{antar.planet.slice(0, 2)}
                            </span>
                            <span>{antar.planet}</span>
                            {isCurrentAntar && (
                              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                            )}
                          </div>
                          <span className="font-mono text-[11px] text-text-muted">
                            {fmtDate(antar.startDate)} – {fmtDate(antar.endDate)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
