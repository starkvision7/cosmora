'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  MessageSquare,
  FileText,
  Sun,
  Plus,
  Crown,
  ArrowRight,
  Compass,
} from 'lucide-react';
import Card, { CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { ChatSession } from '@/types/chat';
import { KundliFullData } from '@/hooks/useKundli';
import { RASHI_DATA } from '@/lib/astro/constants';

export default function DashboardPage() {
  const [userName, setUserName] = useState('Seeker');
  const isPremium = false;
  const [savedCharts, setSavedCharts] = useState<KundliFullData[]>([]);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [reportsCount, setReportsCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const rawCharts = localStorage.getItem('cosmora_saved_charts');
        if (rawCharts) setSavedCharts(JSON.parse(rawCharts));

        const rawSessions = localStorage.getItem('cosmora_chat_sessions');
        if (rawSessions) setChatSessions(JSON.parse(rawSessions));

        const rawReports = localStorage.getItem('cosmora_saved_reports');
        if (rawReports) {
          const parsed = JSON.parse(rawReports);
          setReportsCount(Array.isArray(parsed) ? parsed.length : 0);
        }

        const rawSettings = localStorage.getItem('cosmora_user_settings');
        if (rawSettings) {
          const s = JSON.parse(rawSettings);
          if (s.fullName) setUserName(s.fullName);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-midnight py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-gold font-semibold">
              ✧ Personal Jyotish Sanctuary
            </p>
            <h1 className="text-3xl font-bold text-text-primary mt-1">
              Namaste, {userName}
            </h1>
            <p className="text-sm text-text-secondary mt-1">
              Manage your birth charts, AI consultations, and saved reports.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link href="/kundli">
              <Button variant="primary" size="sm">
                <Plus className="h-4 w-4" />
                New Kundli
              </Button>
            </Link>
            <Link href="/chat">
              <Button variant="secondary" size="sm">
                <MessageSquare className="h-4 w-4" />
                New Chat
              </Button>
            </Link>
            <Link href="/rashifal">
              <Button variant="ghost" size="sm">
                <Sun className="h-4 w-4" />
                View Rashifal
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card glow={false}>
            <CardBody className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-xl bg-gold/15 border border-border-gold flex items-center justify-center text-gold">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-text-muted uppercase">Saved Charts</p>
                <p className="text-2xl font-bold text-text-primary">
                  {savedCharts.length}
                </p>
              </div>
            </CardBody>
          </Card>

          <Card glow={false}>
            <CardBody className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-xl bg-purple-deep/50 border border-border-gold flex items-center justify-center text-gold">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-text-muted uppercase">
                  Chat Sessions
                </p>
                <p className="text-2xl font-bold text-text-primary">
                  {chatSessions.length}
                </p>
              </div>
            </CardBody>
          </Card>

          <Card glow={false}>
            <CardBody className="flex items-center gap-4">
              <div className="h-11 w-11 rounded-xl bg-cosmic-blue/60 border border-border-gold flex items-center justify-center text-gold">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-text-muted uppercase">
                  Saved Reports
                </p>
                <p className="text-2xl font-bold text-text-primary">
                  {reportsCount}
                </p>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Recent Charts & Recent Chats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Charts */}
          <Card hover={false}>
            <CardHeader className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gold flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Recent Kundli Charts
              </h2>
              <Link
                href="/kundli"
                className="text-xs text-text-secondary hover:text-gold"
              >
                + Generate
              </Link>
            </CardHeader>
            <CardBody>
              {savedCharts.length === 0 ? (
                <div className="text-center py-8 space-y-3">
                  <p className="text-sm text-text-secondary">
                    No saved Kundlis yet.
                  </p>
                  <Link href="/kundli">
                    <Button variant="secondary" size="sm">
                      Generate Your First Kundli
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {savedCharts.slice(0, 4).map((chart, idx) => {
                    const asc = RASHI_DATA[chart.birthChart.ascendant];
                    return (
                      <Link
                        key={chart.id || idx}
                        href={chart.id ? `/kundli/${chart.id}` : '/kundli'}
                        className="flex items-center justify-between rounded-lg border border-border bg-surface/60 px-4 py-3 hover:border-gold/50 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-semibold text-text-primary">
                            {chart.birthChart.birthDetails.name ||
                              'Birth Chart'}
                          </p>
                          <p className="text-xs text-text-muted">
                            {asc?.name} Lagna •{' '}
                            {chart.birthChart.birthDetails.dateOfBirth}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gold" />
                      </Link>
                    );
                  })}
                </div>
              )}
            </CardBody>
          </Card>

          {/* Recent Chats */}
          <Card hover={false}>
            <CardHeader className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-gold flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Recent AI Consultations
              </h2>
              <Link
                href="/chat"
                className="text-xs text-text-secondary hover:text-gold"
              >
                Open Chat
              </Link>
            </CardHeader>
            <CardBody>
              {chatSessions.length === 0 ? (
                <div className="text-center py-8 space-y-3">
                  <p className="text-sm text-text-secondary">
                    No consultation sessions yet.
                  </p>
                  <Link href="/chat">
                    <Button variant="secondary" size="sm">
                      Start AI Consultation
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {chatSessions.slice(0, 4).map((s) => (
                    <Link
                      key={s.id}
                      href={`/chat/${s.id}`}
                      className="flex items-center justify-between rounded-lg border border-border bg-surface/60 px-4 py-3 hover:border-gold/50 transition-colors"
                    >
                      <div className="min-w-0 pr-3">
                        <p className="text-sm font-semibold text-text-primary truncate">
                          {s.title}
                        </p>
                        <p className="text-xs text-text-muted">
                          {s.messageCount} messages
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gold shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* Premium CTA */}
        {!isPremium && (
          <Card glow hover={false}>
            <CardBody className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gold/15 border border-border-gold flex items-center justify-center text-gold shrink-0">
                  <Crown className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gold">
                    Unlock COSMORA Jyotish Pro
                  </h3>
                  <p className="text-sm text-text-secondary max-w-xl">
                    Get unlimited AI Vedic consultations, full D1–D60 divisional
                    charts, yearly Varshaphala forecasts, and PDF report exports.
                  </p>
                </div>
              </div>
              <Link href="/predictions">
                <Button variant="primary" size="md" className="shrink-0">
                  Explore Premium
                </Button>
              </Link>
            </CardBody>
          </Card>
        )}
      </div>
    </div>
  );
}
