// ============================================================
// COSMORA — Divisional Charts (Varga) Calculation
// ============================================================

import {
  BirthChart,
  DivisionalChart,
  PlanetPosition,
  Rashi,
} from '@/types/astro';
import { longitudeToNakshatra, getPlanetHouse } from './engine';

/**
 * Compute the divisional rashi (0–11) for a given sidereal longitude and division D.
 * Implements standard Parashari Varga rules for D1, D2, D3, D4, D7, D9, D10, D12,
 * D16, D20, D24, D27, D30, and generic cyclic mapping for any other D.
 */
function getDivisionalRashi(longitude: number, division: number): { rashi: Rashi; degree: number } {
  const norm = ((longitude % 360) + 360) % 360;
  const sign = Math.floor(norm / 30); // 0..11
  const degInSign = norm - sign * 30;  // 0..30
  const partSize = 30 / division;
  const part = Math.min(Math.floor(degInSign / partSize), division - 1); // 0..division-1
  const degInVarga = ((degInSign - part * partSize) / partSize) * 30;

  const isOddSign = sign % 2 === 0; // Mesha=0 is odd sign (1st)
  let targetSign = 0;

  switch (division) {
    case 1:
      targetSign = sign;
      break;

    case 2: // Hora (D2): Odd signs: 0-15 Sun(Simha=4), 15-30 Moon(Karka=3); Even: reverse
      if (isOddSign) {
        targetSign = part === 0 ? Rashi.Simha : Rashi.Karka;
      } else {
        targetSign = part === 0 ? Rashi.Karka : Rashi.Simha;
      }
      break;

    case 3: // Drekkana (D3): 1st/5th/9th from sign
      targetSign = (sign + part * 4) % 12;
      break;

    case 4: // Chaturthamsha (D4): 1st/4th/7th/10th from sign
      targetSign = (sign + part * 3) % 12;
      break;

    case 7: // Saptamsha (D7): Odd starts from same sign; Even starts from 7th
      targetSign = isOddSign ? (sign + part) % 12 : (sign + 6 + part) % 12;
      break;

    case 9: { // Navamsa (D9): Fire->Aries(0), Earth->Capricorn(9), Air->Libra(6), Water->Cancer(3)
      const element = sign % 4; // 0=Fire, 1=Earth, 2=Air, 3=Water
      const startMap = [Rashi.Mesha, Rashi.Makara, Rashi.Tula, Rashi.Karka];
      targetSign = (startMap[element] + part) % 12;
      break;
    }

    case 10: // Dashamsa (D10): Odd starts from same sign; Even starts from 9th
      targetSign = isOddSign ? (sign + part) % 12 : (sign + 8 + part) % 12;
      break;

    case 12: // Dwadashamsha (D12): Starts from same sign
      targetSign = (sign + part) % 12;
      break;

    case 16: { // Shodashamsha (D16): Movable->Aries(0), Fixed->Leo(4), Dual->Sagittarius(8)
      const quality = sign % 3; // 0=Cardinal, 1=Fixed, 2=Mutable
      const startMap = [Rashi.Mesha, Rashi.Simha, Rashi.Dhanu];
      targetSign = (startMap[quality] + part) % 12;
      break;
    }

    case 20: { // Vimshamsha (D20): Movable->Aries(0), Fixed->Sagittarius(8), Dual->Leo(4)
      const quality = sign % 3;
      const startMap = [Rashi.Mesha, Rashi.Dhanu, Rashi.Simha];
      targetSign = (startMap[quality] + part) % 12;
      break;
    }

    case 24: // Chaturvimshamsha (D24): Odd->Leo(4), Even->Cancer(3)
      targetSign = isOddSign ? (Rashi.Simha + part) % 12 : (Rashi.Karka + part) % 12;
      break;

    case 27: { // Nakshamsha / Bhamsa (D27): Fire->Aries(0), Earth->Cancer(3), Air->Libra(6), Water->Capricorn(9)
      const element = sign % 4;
      const startMap = [Rashi.Mesha, Rashi.Karka, Rashi.Tula, Rashi.Makara];
      targetSign = (startMap[element] + part) % 12;
      break;
    }

    case 30: { // Trimshamsha (D30): Parashari unequal planetary divisions
      if (isOddSign) {
        if (degInSign < 5) targetSign = Rashi.Mesha;       // Mars
        else if (degInSign < 10) targetSign = Rashi.Kumbha; // Saturn
        else if (degInSign < 18) targetSign = Rashi.Dhanu;  // Jupiter
        else if (degInSign < 25) targetSign = Rashi.Mithuna; // Mercury
        else targetSign = Rashi.Tula;                       // Venus
      } else {
        if (degInSign < 5) targetSign = Rashi.Vrishabha;    // Venus
        else if (degInSign < 12) targetSign = Rashi.Kanya;  // Mercury
        else if (degInSign < 20) targetSign = Rashi.Meena;  // Jupiter
        else if (degInSign < 25) targetSign = Rashi.Makara; // Saturn
        else targetSign = Rashi.Vrishchika;                 // Mars
      }
      break;
    }

    default:
      // Generic cyclic formula
      targetSign = (sign * division + part) % 12;
      break;
  }

  return {
    rashi: targetSign as Rashi,
    degree: degInVarga,
  };
}

/**
 * Calculate a divisional chart (D2, D3, D4, D7, D9, D10, D12, D16, D20, D24, D27, D30, etc.)
 * from a BirthChart.
 */
export function calculateDivisionalChart(
  chart: BirthChart,
  division: number,
): DivisionalChart {
  const ascDiv = getDivisionalRashi(chart.ascendantDegree, division);

  const planets: PlanetPosition[] = chart.planets.map((p) => {
    const divPos = getDivisionalRashi(p.longitude, division);
    const newLong = divPos.rashi * 30 + divPos.degree;
    const nak = longitudeToNakshatra(newLong);
    const house = getPlanetHouse(divPos.rashi, ascDiv.rashi);

    return {
      ...p,
      longitude: newLong,
      rashi: divPos.rashi,
      rashiDegree: divPos.degree,
      nakshatra: nak.nakshatra,
      nakshatraPada: nak.pada,
      nakshatraLord: nak.lord,
      house,
    };
  });

  return {
    type: `D${division}`,
    planets,
  };
}
