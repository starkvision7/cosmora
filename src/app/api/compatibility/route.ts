import { NextRequest, NextResponse } from 'next/server';
import { generateBirthChart } from '@/lib/astro/engine';
import { calculateCompatibility } from '@/lib/astro/compatibility';
import { BirthDetails } from '@/types/astro';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { person1, person2 } = body ?? {};

    if (!person1?.dateOfBirth || !person2?.dateOfBirth) {
      return NextResponse.json(
        { error: 'Birth details for both persons are required.' },
        { status: 400 }
      );
    }

    const normalizeDetails = (p: Record<string, unknown>): BirthDetails => ({
      name: typeof p.name === 'string' ? p.name : undefined,
      dateOfBirth: String(p.dateOfBirth),
      timeOfBirth: typeof p.timeOfBirth === 'string' ? p.timeOfBirth : '12:00',
      birthPlace:
        typeof p.birthPlace === 'string' ? p.birthPlace : 'New Delhi, India',
      latitude: Number(p.latitude ?? 28.6139),
      longitude: Number(p.longitude ?? 77.209),
      timezone: typeof p.timezone === 'string' ? p.timezone : 'Asia/Kolkata',
      timezoneOffset: Number(p.timezoneOffset ?? 5.5),
      timeAccuracy:
        p.timeAccuracy === 'exact' ||
        p.timeAccuracy === 'approximate' ||
        p.timeAccuracy === 'unknown'
          ? p.timeAccuracy
          : 'exact',
    });

    const chart1 = generateBirthChart(normalizeDetails(person1));
    const chart2 = generateBirthChart(normalizeDetails(person2));
    const compatibility = calculateCompatibility(chart1, chart2);

    return NextResponse.json({
      compatibility,
      chart1,
      chart2,
    });
  } catch (error: unknown) {
    const msg =
      error instanceof Error
        ? error.message
        : 'Failed to calculate compatibility.';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
