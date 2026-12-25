'use client';

import { PlanetPosition } from '@/types/astro';
import { RASHI_DATA, NAKSHATRA_DATA } from '@/lib/astro/constants';

interface PlanetaryTableProps {
  planets: PlanetPosition[];
}

function formatDegree(deg: number): string {
  const d = Math.floor(deg);
  const m = Math.floor((deg - d) * 60);
  const s = Math.round(((deg - d) * 60 - m) * 60);
  return `${d}° ${String(m).padStart(2, '0')}' ${String(s).padStart(2, '0')}"`;
}

export default function PlanetaryTable({ planets }: PlanetaryTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border-gold bg-card">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="border-b border-border-gold bg-surface/80 text-gold text-xs uppercase tracking-wider">
            <th className="py-3.5 px-4 font-semibold">Planet</th>
            <th className="py-3.5 px-4 font-semibold">Rashi (Sign)</th>
            <th className="py-3.5 px-4 font-semibold">Degree</th>
            <th className="py-3.5 px-4 font-semibold">Nakshatra</th>
            <th className="py-3.5 px-4 font-semibold">Pada</th>
            <th className="py-3.5 px-4 font-semibold">Nak. Lord</th>
            <th className="py-3.5 px-4 font-semibold">Retrograde</th>
            <th className="py-3.5 px-4 font-semibold text-right">House</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {planets.map((p) => {
            const rashiInfo = RASHI_DATA[p.rashi];
            const nakInfo = NAKSHATRA_DATA[p.nakshatra];

            return (
              <tr
                key={p.planet}
                className="hover:bg-white/[0.02] transition-colors"
              >
                <td className="py-3 px-4 font-semibold text-text-primary">
                  {p.planet}
                </td>
                <td className="py-3 px-4 text-text-secondary">
                  {rashiInfo ? (
                    <span>
                      {rashiInfo.symbol} {rashiInfo.name}{' '}
                      <span className="text-text-muted text-xs">
                        ({rashiInfo.nameEn})
                      </span>
                    </span>
                  ) : (
                    p.rashi
                  )}
                </td>
                <td className="py-3 px-4 font-mono text-xs text-gold-bright">
                  {formatDegree(p.rashiDegree)}
                </td>
                <td className="py-3 px-4 text-text-secondary">
                  {nakInfo?.name ?? p.nakshatra}
                </td>
                <td className="py-3 px-4 text-text-secondary">
                  {p.nakshatraPada}
                </td>
                <td className="py-3 px-4 text-text-secondary">
                  {p.nakshatraLord}
                </td>
                <td className="py-3 px-4">
                  {p.isRetrograde ? (
                    <span className="inline-flex items-center rounded-full bg-amber/15 border border-amber/30 px-2 py-0.5 text-[11px] font-medium text-amber">
                      Retrograde (R)
                    </span>
                  ) : (
                    <span className="text-xs text-text-muted">Direct</span>
                  )}
                </td>
                <td className="py-3 px-4 text-right font-semibold text-gold">
                  {p.house}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
