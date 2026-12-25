'use client';

import { BirthChart, Planet, PlanetPosition } from '@/types/astro';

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

interface NorthChartProps {
  chart: BirthChart;
  planetsOverride?: PlanetPosition[];
  title?: string;
}

// Traditional North Indian house centers in a 400x400 SVG coordinate space
const HOUSE_COORDS: Record<
  number,
  { x: number; y: number; rashiX: number; rashiY: number }
> = {
  1: { x: 200, y: 102, rashiX: 200, rashiY: 42 },
  2: { x: 100, y: 46, rashiX: 100, rashiY: 22 },
  3: { x: 46, y: 102, rashiX: 20, rashiY: 102 },
  4: { x: 100, y: 200, rashiX: 44, rashiY: 200 },
  5: { x: 46, y: 298, rashiX: 20, rashiY: 298 },
  6: { x: 100, y: 354, rashiX: 100, rashiY: 382 },
  7: { x: 200, y: 298, rashiX: 200, rashiY: 360 },
  8: { x: 300, y: 354, rashiX: 300, rashiY: 382 },
  9: { x: 354, y: 298, rashiX: 380, rashiY: 298 },
  10: { x: 300, y: 200, rashiX: 356, rashiY: 200 },
  11: { x: 354, y: 102, rashiX: 380, rashiY: 102 },
  12: { x: 300, y: 46, rashiX: 300, rashiY: 22 },
};

export default function NorthChart({
  chart,
  planetsOverride,
  title = 'Lagna Kundli (North Indian)',
}: NorthChartProps) {
  const planets = planetsOverride || chart.planets;
  const ascRashi = chart.ascendant;

  const getHouseRashiNumber = (houseNum: number): number => {
    return ((ascRashi + houseNum - 1) % 12) + 1;
  };

  const getPlanetsInHouse = (houseNum: number) => {
    return planets.filter((p) => p.house === houseNum);
  };

  return (
    <div className="flex flex-col items-center">
      {title && (
        <p className="text-xs uppercase tracking-widest text-gold-dim mb-3 font-medium">
          {title}
        </p>
      )}
      <div className="w-full max-w-[420px] aspect-square rounded-xl border border-border-gold bg-card p-3 shadow-lg shadow-gold/5">
        <svg
          viewBox="0 0 400 400"
          className="w-full h-full"
          role="img"
          aria-label={title}
        >
          {/* Background fill */}
          <rect
            x="2"
            y="2"
            width="396"
            height="396"
            fill="#0a0e1a"
            stroke="#c9a84c"
            strokeWidth="2"
            rx="4"
          />

          {/* Main Diagonals */}
          <line
            x1="2"
            y1="2"
            x2="398"
            y2="398"
            stroke="#c9a84c"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />
          <line
            x1="398"
            y1="2"
            x2="2"
            y2="398"
            stroke="#c9a84c"
            strokeWidth="1.5"
            strokeOpacity="0.85"
          />

          {/* Inner Diamond */}
          <polygon
            points="200,2 398,200 200,398 2,200"
            fill="none"
            stroke="#d4af37"
            strokeWidth="1.75"
          />

          {/* Subtle highlight on House 1 (Lagna) */}
          <polygon
            points="200,2 300,101 200,200 100,101"
            fill="rgba(201, 168, 76, 0.06)"
          />

          {/* Render each of the 12 houses */}
          {Array.from({ length: 12 }, (_, idx) => {
            const houseNum = idx + 1;
            const coords = HOUSE_COORDS[houseNum];
            const rashiNum = getHouseRashiNumber(houseNum);
            const housePlanets = getPlanetsInHouse(houseNum);

            const planetLabels = housePlanets.map(
              (p) => `${PLANET_ABBR[p.planet]}${p.isRetrograde ? '(R)' : ''}`
            );

            // Split into lines of max 2 planets per line so it fits cleanly
            const lines: string[] = [];
            for (let i = 0; i < planetLabels.length; i += 2) {
              lines.push(planetLabels.slice(i, i + 2).join(' '));
            }

            return (
              <g key={houseNum}>
                {/* Rashi number */}
                <text
                  x={coords.rashiX}
                  y={coords.rashiY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#a08535"
                  fontSize="11"
                  fontWeight="600"
                >
                  {rashiNum}
                </text>

                {/* Ascendant label in House 1 */}
                {houseNum === 1 && (
                  <text
                    x={coords.x}
                    y={coords.y - 24}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#d4af37"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Asc
                  </text>
                )}

                {/* Planets in house */}
                {lines.map((line, lIdx) => (
                  <text
                    key={lIdx}
                    x={coords.x}
                    y={
                      coords.y +
                      (houseNum === 1 ? 6 : -((lines.length - 1) * 7)) +
                      lIdx * 16
                    }
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#ffffff"
                    fontSize="13"
                    fontWeight="600"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="text-[11px] text-text-muted mt-2">
        Numbers indicate Rashi (1 = Mesha … 12 = Meena). (R) = Retrograde.
      </p>
    </div>
  );
}
