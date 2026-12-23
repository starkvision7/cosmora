'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  MessageSquare,
  BookmarkCheck,
  Bookmark,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Card, { CardBody } from '@/components/ui/Card';
import NorthChart from '@/components/kundli/NorthChart';
import SouthChart from '@/components/kundli/SouthChart';
import PlanetaryTable from '@/components/kundli/PlanetaryTable';
import DashaTimeline from '@/components/kundli/DashaTimeline';
import NakshatraDisplay from '@/components/kundli/NakshatraDisplay';
import { KundliFullData } from '@/hooks/useKundli';
import { RASHI_DATA } from '@/lib/astro/constants';

type KundliTab =
  | 'chart'
  | 'planets'
  | 'dasha'
  | 'nakshatras'
  | 'yogas'
  | 'divisional';

interface KundliViewerProps {
  data: KundliFullData;
  onSave?: () => Promise<string | null>;
  saving?: boolean;
  onReset?: () => void;
}

export default function KundliViewer({
  data,
  onSave,
  saving = false,
  onReset,
}: KundliViewerProps) {
  const router = useRouter();
  const [chartStyle, setChartStyle] = useState<'north-indian' | 'south-indian'>(
    'north-indian'
  );
  const [activeTab, setActiveTab] = useState<KundliTab>('chart');
  const [savedId, setSavedId] = useState<string | null>(data.id || null);

  const { birthChart, dasha, currentDasha, yogas, divisionalCharts, nakshatraDetails } =
    data;
  const ascInfo = RASHI_DATA[birthChart.ascendant];

  const handleChatWithChart = () => {
    try {
      localStorage.setItem('cosmora_active_chart', JSON.stringify(data));
    } catch {
      // ignore
    }
    router.push('/chat');
  };

  const handleSave = async () => {
    if (!onSave) return;
    const id = await onSave();
    if (id) setSavedId(id);
  };

  const tabs: Array<{ id: KundliTab; label: string }> = [
    { id: 'chart', label: 'Birth Chart' },
    { id: 'planets', label: 'Planetary Positions' },
    { id: 'dasha', label: 'Dasha' },
    { id: 'nakshatras', label: 'Nakshatras' },
    { id: 'yogas', label: `Yogas (${yogas.length})` },
    { id: 'divisional', label: 'Divisional Charts' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Summary Bar */}
      <Card glow hover={false}>
        <CardBody className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-gold" />
              <h2 className="text-xl font-bold text-text-primary">
                {birthChart.birthDetails.name
                  ? `${birthChart.birthDetails.name}'s Janma Kundli`
                  : 'Janma Kundli Analysis'}
              </h2>
            </div>
            <p className="text-xs text-text-secondary">
              {birthChart.birthDetails.dateOfBirth} •{' '}
              {birthChart.birthDetails.timeOfBirth} •{' '}
              {birthChart.birthDetails.birthPlace}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <span className="text-gold">
                Lagna: {ascInfo?.name} ({ascInfo?.nameEn})
              </span>
              {nakshatraDetails && (
                <span className="text-text-secondary">
                  • Nakshatra: {nakshatraDetails.name} (Pada{' '}
                  {nakshatraDetails.pada})
                </span>
              )}
              {currentDasha?.mahadasha && (
                <span className="text-text-secondary">
                  • Current Dasha: {currentDasha.mahadasha.planet}
                  {currentDasha.antardasha
                    ? ` / ${currentDasha.antardasha.planet}`
                    : ''}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onReset && (
              <Button variant="ghost" size="sm" onClick={onReset}>
                <RotateCcw className="h-4 w-4" />
                New Chart
              </Button>
            )}
            {onSave && (
              <Button
                variant="secondary"
                size="sm"
                onClick={handleSave}
                loading={saving}
              >
                {savedId ? (
                  <>
                    <BookmarkCheck className="h-4 w-4" />
                    Saved
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    Save to Dashboard
                  </>
                )}
              </Button>
            )}
            <Button variant="primary" size="sm" onClick={handleChatWithChart}>
              <MessageSquare className="h-4 w-4" />
              Chat About This Chart
            </Button>
          </div>
        </CardBody>
      </Card>

      {/* Tabs + Style Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gold text-deep-black'
                  : 'bg-surface text-text-secondary hover:text-gold hover:bg-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {(activeTab === 'chart' || activeTab === 'divisional') && (
          <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 self-start">
            <button
              type="button"
              onClick={() => setChartStyle('north-indian')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                chartStyle === 'north-indian'
                  ? 'bg-gold/20 text-gold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              North Indian
            </button>
            <button
              type="button"
              onClick={() => setChartStyle('south-indian')}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                chartStyle === 'south-indian'
                  ? 'bg-gold/20 text-gold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              South Indian
            </button>
          </div>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === 'chart' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 flex justify-center">
            {chartStyle === 'north-indian' ? (
              <NorthChart chart={birthChart} />
            ) : (
              <SouthChart chart={birthChart} />
            )}
          </div>
          <div className="lg:col-span-7 space-y-6">
            <PlanetaryTable planets={birthChart.planets} />
          </div>
        </div>
      )}

      {activeTab === 'planets' && <PlanetaryTable planets={birthChart.planets} />}

      {activeTab === 'dasha' && (
        <DashaTimeline dasha={dasha} currentDasha={currentDasha} />
      )}

      {activeTab === 'nakshatras' && nakshatraDetails && (
        <NakshatraDisplay nakshatra={nakshatraDetails} />
      )}

      {activeTab === 'yogas' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {yogas.length === 0 ? (
            <Card hover={false} className="md:col-span-2">
              <CardBody className="text-center py-8 text-text-secondary text-sm">
                No major classical yogas detected in the primary Rashi chart. Ask
                the AI Astrologer for deeper Bhava and Divisional yoga analysis.
              </CardBody>
            </Card>
          ) : (
            yogas.map((yoga, idx) => (
              <Card key={`${yoga.name}-${idx}`} hover={false}>
                <CardBody className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base font-semibold text-gold">
                        {yoga.name}
                      </h4>
                      <p className="text-xs text-text-muted">
                        {yoga.nameEnglish}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase border ${
                        yoga.strength === 'strong'
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                          : yoga.strength === 'moderate'
                          ? 'border-gold/40 bg-gold/10 text-gold'
                          : 'border-border bg-surface text-text-muted'
                      }`}
                    >
                      {yoga.strength}
                    </span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {yoga.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {yoga.planets.map((p) => (
                      <span
                        key={p}
                        className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] text-text-primary"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      )}

      {activeTab === 'divisional' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {divisionalCharts.map((div) => (
            <div key={div.type} className="flex flex-col items-center">
              {chartStyle === 'north-indian' ? (
                <NorthChart
                  chart={birthChart}
                  planetsOverride={div.planets}
                  title={`${div.type} Divisional Chart`}
                />
              ) : (
                <SouthChart
                  chart={birthChart}
                  planetsOverride={div.planets}
                  title={`${div.type} Divisional Chart`}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
