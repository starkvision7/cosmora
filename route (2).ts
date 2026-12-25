import { NextRequest, NextResponse } from 'next/server';
import { generateBirthChart } from '@/lib/astro/engine';
import { identifyYogas } from '@/lib/astro/yogas';
import { calculateDivisionalChart } from '@/lib/astro/divisional';
import {
  getNakshatraDetails,
  getNakshatraCharacteristics,
} from '@/lib/astro/nakshatra';
import { VIMSHOTTARI_DASHA } from '@/lib/astro/constants';
import { BirthDetails, DashaPeriod, Planet } from '@/types/astro';

function computeVimshottariDasha(
  moonLongitude: number,
  birthDateStr: string
): {
  timeline: DashaPeriod[];
  current: {
    mahadasha?: DashaPeriod;
    antardasha?: DashaPeriod;
  };
} {
  const nakSpan = 360 / 27; // 13.333333...
  const nakIndex = Math.floor(moonLongitude / nakSpan) % 27;
  const elapsedFraction = (moonLongitude % nakSpan) / nakSpan;

  // Ashwini (0) starts with Ketu (index 0 in VIMSHOTTARI_DASHA)
  const startDashaIdx = nakIndex % 9;
  const birthDate = new Date(birthDateStr + 'T00:00:00Z');
  const MS_PER_YEAR = 365.2425 * 24 * 60 * 60 * 1000;

  const timeline: DashaPeriod[] = [];
  let cursor = birthDate.getTime();

  for (let i = 0; i < 9; i++) {
    const entry = VIMSHOTTARI_DASHA[(startDashaIdx + i) % 9];
    const totalYears = entry.years;
    const remainingYears =
      i === 0 ? totalYears * (1 - elapsedFraction) : totalYears;
    const endMs = cursor + remainingYears * MS_PER_YEAR;

    // Antardashas within this Mahadasha
    const subPeriods: DashaPeriod[] = [];
    let subCursor = cursor;
    const mahaIdx = (startDashaIdx + i) % 9;

    for (let j = 0; j < 9; j++) {
      const subEntry = VIMSHOTTARI_DASHA[(mahaIdx + j) % 9];
      const fullSubYears = (totalYears * subEntry.years) / 120;
      const proportion = i === 0 ? 1 - elapsedFraction : 1;
      const subDurationMs = fullSubYears * proportion * MS_PER_YEAR;
      const subEndMs = subCursor + subDurationMs;

      subPeriods.push({
        planet: subEntry.planet,
        startDate: new Date(subCursor),
        endDate: new Date(subEndMs),
        level: 2,
      });
      subCursor = subEndMs;
    }

    timeline.push({
      planet: entry.planet,
      startDate: new Date(cursor),
      endDate: new Date(endMs),
      level: 1,
      subPeriods,
    });

    cursor = endMs;
  }

  const now = Date.now();
  const currentMaha = timeline.find(
    (m) =>
      new Date(m.startDate).getTime() <= now &&
      new Date(m.endDate).getTime() >= now
  );
  const currentAntar = currentMaha?.subPeriods?.find(
    (a) =>
      new Date(a.startDate).getTime() <= now &&
      new Date(a.endDate).getTime() >= now
  );

  return {
    timeline,
    current: {
      mahadasha: currentMaha,
      antardasha: currentAntar,
    },
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      name,
      dateOfBirth,
      timeOfBirth = '12:00',
      birthPlace = 'New Delhi, India',
      latitude = 28.6139,
      longitude = 77.209,
      timezone = 'Asia/Kolkata',
      timezoneOffset = 5.5,
      timeAccuracy = 'exact',
    } = body ?? {};

    if (!dateOfBirth) {
      return NextResponse.json(
        { error: 'Date of birth is required (YYYY-MM-DD).' },
        { status: 400 }
      );
    }

    const birthDetails: BirthDetails = {
      name: name || undefined,
      dateOfBirth,
      timeOfBirth,
      birthPlace,
      latitude: Number(latitude),
      longitude: Number(longitude),
      timezone,
      timezoneOffset: Number(timezoneOffset),
      timeAccuracy,
    };

    const birthChart = generateBirthChart(birthDetails);
    const yogas = identifyYogas(birthChart);

    // Key divisional charts: D1 (via D2 Hora), D9 Navamsha, D10 Dashamsha, D7 Saptamsha
    const divisionalCharts = [
      calculateDivisionalChart(birthChart, 2),
      calculateDivisionalChart(birthChart, 9),
      calculateDivisionalChart(birthChart, 10),
      calculateDivisionalChart(birthChart, 7),
    ];

    const moonPos = birthChart.planets.find((p) => p.planet === Planet.Moon);
    const moonLon = moonPos?.longitude ?? 0;

    const { timeline: dasha, current: currentDasha } = computeVimshottariDasha(
      moonLon,
      dateOfBirth
    );

    const moonNakIndex = moonPos?.nakshatra ?? 0;
    const nakInfo = getNakshatraDetails(moonNakIndex);
    const nakChars = getNakshatraCharacteristics(moonNakIndex);

    const result = {
      birthChart,
      dasha,
      currentDasha,
      yogas,
      divisionalCharts,
      nakshatraDetails: {
        index: moonNakIndex,
        name: nakInfo.name,
        pada: moonPos?.nakshatraPada ?? 1,
        lord: nakInfo.lord,
        deity: nakInfo.deity,
        animal: nakInfo.animal,
        guna: nakInfo.guna,
        gender: nakInfo.gender,
        syllables: nakInfo.syllables,
        characteristics: nakChars.personality,
        compatibleNakshatras: nakChars.strengths,
      },
    };

    // Optionally save to Supabase if user is authenticated
    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      try {
        const { createClient } = await import('@/lib/supabase/server');
        const supabase = await createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const { data: inserted } = await supabase
            .from('birth_charts')
            .insert({
              user_id: user.id,
              name: birthDetails.name || 'My Birth Chart',
              birth_details: birthDetails,
              chart_data: result,
            })
            .select('id')
            .single();

          if (inserted?.id) {
            return NextResponse.json({ id: inserted.id, ...result });
          }
        }
      } catch {
        // Proceed without DB save if table not present
      }
    }

    return NextResponse.json(result);
  } catch (error: unknown) {
    const msg =
      error instanceof Error
        ? error.message
        : 'Failed to generate Kundli chart.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
