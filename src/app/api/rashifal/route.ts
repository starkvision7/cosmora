import { NextRequest, NextResponse } from 'next/server';
import { getDailyRashifal } from '@/lib/astro/rashifal';
import { RASHI_DATA } from '@/lib/astro/constants';
import { Rashi } from '@/types/astro';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const rashiParam = searchParams.get('rashi');
    const dateParam = searchParams.get('date');
    const date = dateParam ? new Date(dateParam) : new Date();

    if (rashiParam !== null) {
      // Allow numeric index 0-11 or rashi name (e.g. mesha, aries)
      let rashiIdx = Number(rashiParam);
      if (Number.isNaN(rashiIdx)) {
        const lower = rashiParam.toLowerCase();
        rashiIdx = RASHI_DATA.findIndex(
          (r) =>
            r.name.toLowerCase() === lower || r.nameEn.toLowerCase() === lower
        );
      }

      if (rashiIdx < 0 || rashiIdx > 11 || Number.isNaN(rashiIdx)) {
        return NextResponse.json(
          { error: 'Invalid rashi parameter. Use 0-11 or rashi name.' },
          { status: 400 }
        );
      }

      const rashifal = getDailyRashifal(rashiIdx as Rashi, date);
      return NextResponse.json({ rashifal });
    }

    // Return all 12 rashis
    const all = RASHI_DATA.map((_, idx) =>
      getDailyRashifal(idx as Rashi, date)
    );
    return NextResponse.json({ date: all[0]?.date, rashifals: all });
  } catch (error: unknown) {
    const msg =
      error instanceof Error ? error.message : 'Failed to generate Rashifal.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
