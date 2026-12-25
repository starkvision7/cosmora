'use client';

import { useState, FormEvent } from 'react';
import Card, { CardBody, CardHeader } from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { CompatibilityResult } from '@/types/astro';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface PersonDetails {
  name: string;
  dateOfBirth: string;
  timeOfBirth: string;
  birthPlace: string;
}

const EMPTY_PERSON: PersonDetails = {
  name: '',
  dateOfBirth: '',
  timeOfBirth: '12:00',
  birthPlace: '',
};

export default function CompatibilityPage() {
  const { t } = useLanguage();
  const [partner1, setPartner1] = useState<PersonDetails>(EMPTY_PERSON);
  const [partner2, setPartner2] = useState<PersonDetails>(EMPTY_PERSON);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CompatibilityResult | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/compatibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          person1: partner1,
          person2: partner2,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to calculate compatibility.');
      }

      setResult(data.compatibility);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to calculate compatibility right now.'
      );
    } finally {
      setLoading(false);
    }
  };

  const scorePercent = result
    ? Math.round((result.totalScore / result.maxScore) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold mb-2">
          {t.compatibilityPage.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-gradient-gold">
          {t.compatibilityPage.title}
        </h1>
        <p className="mt-3 text-text-secondary">
          {t.compatibilityPage.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Partner 1 */}
          <Card hover={false}>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gold">
                Partner 1 · Birth Details
              </h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input
                label="Full Name"
                placeholder="e.g. Aarav Sharma"
                value={partner1.name}
                onChange={(e) =>
                  setPartner1((p) => ({ ...p, name: e.target.value }))
                }
                required
              />
              <Input
                label="Date of Birth"
                type="date"
                value={partner1.dateOfBirth}
                onChange={(e) =>
                  setPartner1((p) => ({ ...p, dateOfBirth: e.target.value }))
                }
                required
              />
              <Input
                label="Time of Birth"
                type="time"
                value={partner1.timeOfBirth}
                onChange={(e) =>
                  setPartner1((p) => ({ ...p, timeOfBirth: e.target.value }))
                }
                required
              />
              <Input
                label="Birth Place"
                placeholder="e.g. Jaipur, India"
                value={partner1.birthPlace}
                onChange={(e) =>
                  setPartner1((p) => ({ ...p, birthPlace: e.target.value }))
                }
                required
              />
            </CardBody>
          </Card>

          {/* Partner 2 */}
          <Card hover={false}>
            <CardHeader>
              <h2 className="text-lg font-semibold text-gold">
                Partner 2 · Birth Details
              </h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input
                label="Full Name"
                placeholder="e.g. Diya Verma"
                value={partner2.name}
                onChange={(e) =>
                  setPartner2((p) => ({ ...p, name: e.target.value }))
                }
                required
              />
              <Input
                label="Date of Birth"
                type="date"
                value={partner2.dateOfBirth}
                onChange={(e) =>
                  setPartner2((p) => ({ ...p, dateOfBirth: e.target.value }))
                }
                required
              />
              <Input
                label="Time of Birth"
                type="time"
                value={partner2.timeOfBirth}
                onChange={(e) =>
                  setPartner2((p) => ({ ...p, timeOfBirth: e.target.value }))
                }
                required
              />
              <Input
                label="Birth Place"
                placeholder="e.g. Mumbai, India"
                value={partner2.birthPlace}
                onChange={(e) =>
                  setPartner2((p) => ({ ...p, birthPlace: e.target.value }))
                }
                required
              />
            </CardBody>
          </Card>
        </div>

        <div className="flex justify-center">
          <Button type="submit" size="lg" loading={loading}>
            Calculate Ashtakoota Match
          </Button>
        </div>
      </form>

      {error && (
        <Card hover={false} className="border-red-500/40">
          <CardBody className="p-4 text-center text-sm text-red-400">
            {error}
          </CardBody>
        </Card>
      )}

      {result && (
        <div className="space-y-6 animate-fade-in">
          {/* Summary Score Card */}
          <Card glow hover={false}>
            <CardBody className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-gold font-semibold">
                    Guna Milan Result
                  </p>
                  <h2 className="text-2xl font-bold text-text-primary mt-1">
                    {partner1.name || 'Partner 1'} &amp;{' '}
                    {partner2.name || 'Partner 2'}
                  </h2>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-4xl font-bold text-gradient-gold">
                    {result.totalScore}
                  </span>
                  <span className="text-lg text-text-muted">
                    {' '}
                    / {result.maxScore}
                  </span>
                  <p className="text-xs text-text-secondary mt-0.5">
                    {scorePercent}% Compatibility
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2.5 w-full rounded-full bg-surface overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-dim via-gold to-gold-bright transition-all duration-500"
                  style={{ width: `${scorePercent}%` }}
                />
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                {result.recommendation}
              </p>

              {/* Mangal Dosha Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-lg border border-border bg-surface px-4 py-3 flex items-center justify-between">
                  <span className="text-sm text-text-secondary">
                    {partner1.name || 'Partner 1'} Mangal Dosha
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      result.mangalDosha.person1
                        ? 'bg-amber/20 text-amber border border-amber/40'
                        : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    {result.mangalDosha.person1 ? 'Present' : 'Absent'}
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-surface px-4 py-3 flex items-center justify-between">
                  <span className="text-sm text-text-secondary">
                    {partner2.name || 'Partner 2'} Mangal Dosha
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      result.mangalDosha.person2
                        ? 'bg-amber/20 text-amber border border-amber/40'
                        : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    }`}
                  >
                    {result.mangalDosha.person2 ? 'Present' : 'Absent'}
                  </span>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* 8 Koota Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {result.kootaScores.map((koota) => (
              <Card key={koota.koota} hover={false}>
                <CardBody className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-gold">
                      {koota.koota}
                    </h3>
                    <span className="text-sm font-semibold text-text-primary">
                      {koota.obtained} / {koota.maxPoints}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {koota.description}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
