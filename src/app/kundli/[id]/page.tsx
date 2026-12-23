'use client';

import { Suspense, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import KundliViewer from '@/components/kundli/KundliViewer';
import { useKundli } from '@/hooks/useKundli';
import Button from '@/components/ui/Button';

function SavedKundliContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { chartData, loading, error, loadChart, saveChart, saving } =
    useKundli();

  useEffect(() => {
    if (params?.id) {
      loadChart(params.id);
    }
  }, [params?.id, loadChart]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-midnight flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="h-10 w-10 rounded-full border-2 border-gold border-t-transparent animate-spin mx-auto" />
          <p className="text-sm text-text-secondary">Loading saved Kundli...</p>
        </div>
      </div>
    );
  }

  if (error || !chartData) {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-midnight flex items-center justify-center px-4">
        <div className="text-center space-y-4 max-w-md">
          <p className="text-gold text-2xl">✧</p>
          <h1 className="text-xl font-bold text-text-primary">
            Kundli Not Found
          </h1>
          <p className="text-sm text-text-secondary">
            {error || 'We could not find this birth chart.'}
          </p>
          <Button variant="primary" onClick={() => router.push('/kundli')}>
            Generate New Kundli
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-midnight py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <KundliViewer
          data={chartData}
          onSave={() => saveChart(chartData)}
          saving={saving}
          onReset={() => router.push('/kundli')}
        />
      </div>
    </div>
  );
}

export default function SavedKundliPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-4rem)] bg-midnight flex items-center justify-center">
          <div className="h-10 w-10 rounded-full border-2 border-gold border-t-transparent animate-spin" />
        </div>
      }
    >
      <SavedKundliContent />
    </Suspense>
  );
}
