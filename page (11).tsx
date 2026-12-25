'use client';

import Card, { CardBody, CardHeader } from '@/components/ui/Card';
import BirthForm from '@/components/kundli/BirthForm';
import KundliViewer from '@/components/kundli/KundliViewer';
import { useKundli } from '@/hooks/useKundli';
import { useLanguage } from '@/components/providers/LanguageProvider';

export default function KundliPage() {
  const { t } = useLanguage();
  const {
    chartData,
    setChartData,
    loading,
    saving,
    error,
    generateKundli,
    saveChart,
  } = useKundli();

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-midnight py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {!chartData ? (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="inline-block text-xs uppercase tracking-widest text-gold font-semibold">
                {t.kundliPage.eyebrow}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-text-primary">
                {t.kundliPage.title}
              </h1>
              <p className="text-sm text-text-secondary max-w-xl mx-auto">
                {t.kundliPage.subtitle}
              </p>
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300 text-center">
                {error}
              </div>
            )}

            <Card glow hover={false}>
              <CardHeader>
                <h2 className="text-base font-semibold text-gold">
                  {t.birthForm.title}
                </h2>
              </CardHeader>
              <CardBody>
                <BirthForm
                  onSubmit={async (details) => {
                    await generateKundli(details);
                  }}
                  loading={loading}
                />
              </CardBody>
            </Card>
          </div>
        ) : (
          <KundliViewer
            data={chartData}
            onSave={() => saveChart(chartData)}
            saving={saving}
            onReset={() => setChartData(null)}
          />
        )}
      </div>
    </div>
  );
}
