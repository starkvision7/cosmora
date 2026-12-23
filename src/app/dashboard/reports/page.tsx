'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Trash2, Eye, Plus } from 'lucide-react';
import Card, { CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { SavedReport } from '@/types/user';

const REPORTS_KEY = 'cosmora_saved_reports';

const TYPE_BADGES: Record<string, string> = {
  kundli: 'bg-gold/15 text-gold border-gold/30',
  career: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  wealth: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  marriage: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
  compatibility: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  yearly: 'bg-amber/15 text-amber border-amber/30',
  life: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
};

export default function ReportsPage() {
  const [reports, setReports] = useState<SavedReport[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const raw = localStorage.getItem(REPORTS_KEY);
        if (raw) setReports(JSON.parse(raw));
      } catch {
        // ignore
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id: string) => {
    const next = reports.filter((r) => r.id !== id);
    setReports(next);
    try {
      localStorage.setItem(REPORTS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-midnight py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">
              Saved Jyotish Reports
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              View or manage your generated Kundli, career, wealth, and
              compatibility reports.
            </p>
          </div>
          <Link href="/kundli">
            <Button variant="primary" size="sm">
              <Plus className="h-4 w-4" />
              New Kundli Report
            </Button>
          </Link>
        </div>

        {reports.length === 0 ? (
          <Card hover={false}>
            <CardBody className="py-14 text-center space-y-4">
              <FileText className="h-10 w-10 text-gold-dim mx-auto" />
              <div className="space-y-1">
                <h2 className="text-base font-semibold text-text-primary">
                  No saved reports yet
                </h2>
                <p className="text-sm text-text-secondary max-w-md mx-auto">
                  Generate a Kundli or run a compatibility analysis to save your
                  reports here.
                </p>
              </div>
              <Link href="/kundli">
                <Button variant="secondary" size="sm">
                  Go to Kundli Generator
                </Button>
              </Link>
            </CardBody>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reports.map((report) => (
              <Card key={report.id} hover={false}>
                <CardBody className="flex items-start justify-between gap-4">
                  <div className="space-y-2 min-w-0">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase border ${
                        TYPE_BADGES[report.type] || TYPE_BADGES.kundli
                      }`}
                    >
                      {report.type}
                    </span>
                    <h3 className="text-base font-semibold text-text-primary truncate">
                      {report.title}
                    </h3>
                    <p className="text-xs text-text-muted">
                      Created{' '}
                      {new Date(report.createdAt).toLocaleDateString('en-IN')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {report.birthChartId && (
                      <Link href={`/kundli/${report.birthChartId}`}>
                        <Button variant="secondary" size="sm">
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </Button>
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(report.id)}
                      className="p-2 rounded-lg border border-border text-text-muted hover:text-red-400 hover:border-red-500/40 transition-colors cursor-pointer"
                      title="Delete report"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
