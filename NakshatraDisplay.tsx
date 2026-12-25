'use client';

import Card, { CardBody, CardHeader } from '@/components/ui/Card';

interface NakshatraDisplayProps {
  nakshatra: {
    index?: number;
    name: string;
    pada: number;
    lord: string;
    deity: string;
    animal?: string;
    guna?: string;
    gender?: string;
    syllables?: string[];
    characteristics?: string;
    compatibleNakshatras?: string[];
  };
}

export default function NakshatraDisplay({ nakshatra }: NakshatraDisplayProps) {
  return (
    <Card glow hover={false}>
      <CardHeader className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold-dim">
            Janma Nakshatra (Moon Star)
          </p>
          <h3 className="text-xl font-bold text-gold mt-0.5">
            {nakshatra.name} — Pada {nakshatra.pada}
          </h3>
        </div>
        <span className="text-2xl text-gold">🕉</span>
      </CardHeader>

      <CardBody className="space-y-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-lg bg-surface border border-border p-3">
            <p className="text-[11px] text-text-muted uppercase">Ruling Lord</p>
            <p className="text-sm font-semibold text-text-primary mt-0.5">
              {nakshatra.lord}
            </p>
          </div>
          <div className="rounded-lg bg-surface border border-border p-3">
            <p className="text-[11px] text-text-muted uppercase">Deity</p>
            <p className="text-sm font-semibold text-text-primary mt-0.5">
              {nakshatra.deity}
            </p>
          </div>
          {nakshatra.guna && (
            <div className="rounded-lg bg-surface border border-border p-3">
              <p className="text-[11px] text-text-muted uppercase">Guna</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5">
                {nakshatra.guna}
              </p>
            </div>
          )}
          {nakshatra.animal && (
            <div className="rounded-lg bg-surface border border-border p-3">
              <p className="text-[11px] text-text-muted uppercase">Yoni Symbol</p>
              <p className="text-sm font-semibold text-text-primary mt-0.5">
                {nakshatra.animal}
              </p>
            </div>
          )}
        </div>

        {nakshatra.characteristics && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dim mb-1.5">
              Nakshatra Characteristics
            </h4>
            <p className="text-sm text-text-secondary leading-relaxed">
              {nakshatra.characteristics}
            </p>
          </div>
        )}

        {nakshatra.syllables && nakshatra.syllables.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dim mb-2">
              Auspicious Naming Syllables
            </h4>
            <div className="flex flex-wrap gap-2">
              {nakshatra.syllables.map((s, i) => (
                <span
                  key={i}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    i + 1 === nakshatra.pada
                      ? 'border-gold bg-gold/15 text-gold-bright'
                      : 'border-border bg-surface text-text-secondary'
                  }`}
                >
                  Pada {i + 1}: {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {nakshatra.compatibleNakshatras &&
          nakshatra.compatibleNakshatras.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-dim mb-2">
                Favorable Vocations & Resonance
              </h4>
              <div className="flex flex-wrap gap-2">
                {nakshatra.compatibleNakshatras.map((item, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-surface border border-border text-xs text-text-secondary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
      </CardBody>
    </Card>
  );
}
