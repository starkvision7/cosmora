'use client';

import { BirthChart, Planet, PlanetPosition, Rashi } from '@/types/astro';
import { RASHI_DATA } from '@/lib/astro/constants';

const PLANET_ABBR: Record<Planet, string> = {
  [Planet.Sun]: 'Su',
  [Planet.Moon]: 'Mo',
  [Planet.Mars]: 'Ma',
  [Planet.Mercury]: 'Me',
  [Planet.Jupiter]: 'Ju',
  [Planet.Venus]: 'Ve',
  [Planet.Saturn]: 'Sa',
  [Planet.Rahu]: 'Ra',
  [Planet.Ketu]: 'Ke',
};

interface SouthChartProps {
  chart: BirthChart;
  planetsOverride?: PlanetPosition[];
  title?: string;
}

// South Indian 4x4 grid mapping: [row, col] -> Rashi index
// Row 0: Pisces(11), Aries(0), Taurus(1), Gemini(2)
// Row 1: Aquarius(10), center, center, Cancer(3)
// Row 2: Capricorn(9), center, center, Leo(4)
// Row 3: Sagittarius(8), Scorpio(7), Libra(6), Virgo(5)
const GRID_CELLS: Array<{ rashi: Rashi | null; label?: string }> = [
  { rashi: Rashi.Meena },
  { rashi: Rashi.Mesha },
  { rashi: Rashi.Vrishabha },
  { rashi: Rashi.Mithuna },
  { rashi: Rashi.Kumbha },
  { rashi: null, label: 'center' },
  { rashi: null, label: 'skip' },
  { rashi: Rashi.Karka },
  { rashi: Rashi.Makara },
  { rashi: null, label: 'skip' },
  { rashi: null, label: 'skip' },
  { rashi: Rashi.Simha },
  { rashi: Rashi.Dhanu },
  { rashi: Rashi.Vrishchika },
  { rashi: Rashi.Tula },
  { rashi: Rashi.Kanya },
];

export default function SouthChart({
  chart,
  planetsOverride,
  title = 'Rashi Chakra (South Indian)',
}: SouthChartProps) {
  const planets = planetsOverride || chart.planets;
  const ascRashi = chart.ascendant;

  const getPlanetsInRashi = (rashi: Rashi) =>
    planets.filter((p) => p.rashi === rashi);

  return (
    <div className="flex flex-col items-center">
      {title && (
        <p className="text-xs uppercase tracking-widest text-gold-dim mb-3 font-medium">
          {title}
        </p>
      )}
      <div className="w-full max-w-[420px] aspect-square rounded-xl border border-border-gold bg-card p-3 shadow-lg shadow-gold/5">
        <div className="grid grid-cols-4 grid-rows-4 w-full h-full border border-gold/60 bg-midnight">
          {GRID_CELLS.map((cell, idx) => {
            if (cell.label === 'skip') return null;

            if (cell.label === 'center') {
              return (
                <div
                  key="center"
                  className="col-span-2 row-span-2 border border-gold/40 flex flex-col items-center justify-center p-3 text-center bg-deep-black/60"
                >
                  <span className="text-gold text-lg mb-1">✧</span>
                  <span className="text-xs font-semibold tracking-wider text-gold uppercase">
                    COSMORA
                  </span>
                  <span className="text-[11px] text-text-secondary mt-1">
                    Lagna: {RASHI_DATA[ascRashi]?.name}
                  </span>
                  <span className="text-[10px] text-text-muted">
                    ({RASHI_DATA[ascRashi]?.nameEn})
                  </span>
                </div>
              );
            }

            const rashi = cell.rashi!;
            const isAsc = rashi === ascRashi;
            const rashiInfo = RASHI_DATA[rashi];
            const cellPlanets = getPlanetsInRashi(rashi);

            return (
              <div
                key={idx}
                className={`border border-gold/40 p-1.5 flex flex-col justify-between relative ${
                  isAsc ? 'bg-gold/10 ring-1 ring-inset ring-gold/60' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-gold-dim font-medium truncate">
                    {rashiInfo?.name}
                  </span>
                  {isAsc && (
                    <span className="text-[9px] font-bold text-gold underline">
                      Asc
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1 items-center justify-center my-auto">
                  {cellPlanets.map((p) => (
                    <span
                      key={p.planet}
                      className="text-xs font-semibold text-text-primary bg-surface/80 px-1 rounded"
                    >
                      {PLANET_ABBR[p.planet]}
                      {p.isRetrograde ? '(R)' : ''}
                    </span>
                  ))}
                </div>

                <span className="text-[9px] text-text-muted text-right">
                  {rashiInfo?.symbol}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-[11px] text-text-muted mt-2">
        Fixed Rashi grid starting from Mesha (top row, 2nd cell).
      </p>
    </div>
  );
}
